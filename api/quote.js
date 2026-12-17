// Vercel serverless function: POST /api/quote
import { handleQuote } from '../server/quote.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const { status, body } = await handleQuote(req.body, ip);
  return res.status(status).json(body);
}
