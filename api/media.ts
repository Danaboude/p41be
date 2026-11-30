import { get } from '@vercel/blob';
import { VercelRequest, VercelResponse } from '@vercel/node';

// Serves admin-uploaded images from the private Blob store at https://www.p41.be/media/<pathname>
// (vercel.json routes /media/* here). Only the image folders are exposed: course materials and other
// private files in the same store stay private. File names carry a random suffix and never change,
// so responses are cached for a year by the browser and the Vercel CDN.
const ALLOWED = /^(blog|courses|images)\/[a-z0-9-]+\.(webp|jpg|png|avif)$/i;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const path = String(req.query['path'] || '');
  if (!ALLOWED.test(path)) return res.status(404).end();
  try {
    const result = await get(path, { access: 'private' });
    if (!result || result.statusCode !== 200) return res.status(404).end();
    res.setHeader('Content-Type', result.blob.contentType);
    res.setHeader('Content-Length', String(result.blob.size));
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method === 'HEAD') return res.status(200).end();
    const bytes = Buffer.from(await new Response(result.stream).arrayBuffer());
    return res.status(200).send(bytes);
  } catch {
    return res.status(404).end();
  }
}
