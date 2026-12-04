import { VercelRequest, VercelResponse } from '@vercel/node';
import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { clientIp, hashKey, overLimit, recordHits } from '../lib/rate-limit';

const FAILED_LOGIN_LIMIT = 10;
const FAILED_LOGIN_WINDOW = 15 * 60 * 1000;

// No fallback secret: if JWT_SECRET is missing, jwt.verify/jwt.sign fail and admin routes stay closed.
const JWT_SECRET = process.env['JWT_SECRET'] || '';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  if (!JWT_SECRET) {
    console.error('JWT_SECRET is missing: admin login is disabled');
    return res.status(503).json({ message: 'Login is not configured' });
  }

  // Brute-force guard: too many failed logins from one IP locks that IP out for a while.
  const ipKey = hashKey('login-fail', clientIp(req));
  try {
    if (await overLimit([ipKey], FAILED_LOGIN_LIMIT, FAILED_LOGIN_WINDOW)) {
      return res.status(429).json({ message: 'Too many attempts. Try again in 15 minutes.' });
    }
  } catch (error) {
    console.error('Login rate limit check failed:', error);
  }

  try {
    let user = await prisma.user.findUnique({
      where: { email },
    });

    let isValid = false;
    let userId = '';

    if (user) {
      isValid = await bcrypt.compare(password, user.passwordHash);
      userId = user.id;
    } else {
      // Fallback to .env credentials
      const adminEmail = process.env['ADMIN_EMAIL'];
      const adminPassword = process.env['ADMIN_PASSWORD'];
      
      if (adminEmail && adminPassword && email === adminEmail && password === adminPassword) {
        isValid = true;
        userId = 'admin-env';
      }
    }

    if (!isValid) {
      await recordHits([ipKey]).catch(error => console.error('Could not record failed login:', error));
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId, email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      token,
      user: {
        id: userId,
        email: email,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}
