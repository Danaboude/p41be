import { put } from '@vercel/blob';
import { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';

// Image upload for the admin (blog and course images). The admin compresses the image in the
// browser first (WebP, max 1600 px wide, see shared/components/image-upload), so files are small.
// The Blob store is private, so images are served from our own domain through /media/<pathname>
// (api/media.ts, CDN-cached). Only logged-in admins can upload.

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/avif': 'avif' };

async function buffer(readable: any) {
  const chunks = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

/** "My Photo (1).PNG" -> "my-photo-1" */
const safeName = (name: string) =>
  name.replace(/\.[a-z0-9]+$/i, '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'image';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  const secret = process.env['JWT_SECRET'];
  try {
    if (!secret || !req.headers.authorization?.startsWith('Bearer ')) throw new Error();
    jwt.verify(req.headers.authorization.slice(7), secret);
  } catch {
    return res.status(401).json({ message: 'Please log in again.' });
  }

  const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const ext = TYPES[contentType];
  if (!ext) return res.status(415).json({ message: 'Upload a WebP, JPEG, PNG or AVIF image.' });

  try {
    const body = await buffer(req);
    if (!body.length) return res.status(400).json({ message: 'The file is empty.' });
    if (body.length > MAX_BYTES) return res.status(413).json({ message: 'The image is larger than 4 MB.' });

    const folder = req.query['folder'] === 'courses' ? 'courses' : req.query['folder'] === 'blog' ? 'blog' : 'images';
    const filename = `${folder}/${safeName(String(req.headers['x-filename'] || 'image'))}.${ext}`;
    const blob = await put(filename, body, { access: 'private', contentType, addRandomSuffix: true });
    return res.status(200).json({ url: `/media/${blob.pathname}`, pathname: blob.pathname, bytes: body.length });
  } catch (error: any) {
    console.error('Upload Error:', error);
    return res.status(500).json({ message: 'Upload failed. Please try again.' });
  }
}

export const config = {
  api: {
    bodyParser: false, // raw binary body
  },
};
