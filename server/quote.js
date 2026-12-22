// Shared quote-request handler, used by the Express server (server/server.js)
// and by the Vercel serverless function (api/quote.js).
import nodemailer from 'nodemailer';

const SERVICES = [
  'Custom Christmas Lighting',
  'Permanent Exterior Lighting',
  'Commercial Lighting',
  'Landscape & Outdoor Living',
  'Not sure / multiple services',
];
const PROPERTY_TYPES = ['Residential', 'Commercial'];
const LIMITS = { name: 120, phone: 40, email: 200, location: 240, details: 600 };

// Basic in-memory rate limit: 5 requests per 10 minutes per IP (per server instance).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_HITS;
}

const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function validateQuote(body) {
  const data = {
    name: clean(body.name, LIMITS.name),
    phone: clean(body.phone, LIMITS.phone),
    email: clean(body.email, LIMITS.email),
    location: clean(body.location, LIMITS.location),
    propertyType: clean(body.property_type || body.propertyType, 40),
    details: clean(body.details, LIMITS.details),
    service: clean(body.service_interest, 60),
    consent: body.consent === true,
    short: body.form === 'short', // home page form: name, phone and service only
  };
  const errors = {};
  if (!data.name) errors.name = 'Please enter your name.';
  if (data.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number we can reach you at.';
  if (!SERVICES.includes(data.service)) errors.service = "Pick the service you're interested in.";
  if (data.short) return { data, errors };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address.';
  if (!data.location) errors.location = 'City or address helps us quote faster.';
  if (!PROPERTY_TYPES.includes(data.propertyType)) errors.propertyType = 'Select residential or commercial.';
  if (!data.consent) errors.consent = 'Please agree so we can reply.';
  return { data, errors };
}

function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) return null;
  const port = Number(SMTP_PORT || 587);
  return {
    transport: { host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } },
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO,
  };
}

/** Returns { status, body } so it can be used from any HTTP framework. */
export async function handleQuote(body, ip = 'unknown') {
  if (!body || typeof body !== 'object') return { status: 400, body: { error: 'Invalid request.' } };

  // Spam protection: honeypot field and too-fast submissions are silently accepted and dropped.
  if (body.website || (typeof body.elapsed === 'number' && body.elapsed < 2000)) {
    return { status: 200, body: { ok: true } };
  }
  if (rateLimited(ip)) return { status: 429, body: { error: 'Too many requests. Please try again later.' } };

  const { data, errors } = validateQuote(body);
  if (Object.keys(errors).length) return { status: 422, body: { error: 'Validation failed.', errors } };

  const cfg = smtpConfig();
  if (!cfg) {
    console.error('[quote] SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS, MAIL_TO). Request not delivered.');
    return { status: 503, body: { error: 'Email delivery is not configured.' } };
  }

  const rows = [
    ['Name', data.name],
    ['Phone', data.phone],
    ['Email', data.email],
    ['City or address', data.location],
    ['Property type', data.propertyType],
    ['Service interest', data.service],
    ['Project details', data.details],
    ['Form', data.short ? 'Home page (short)' : 'Contact page'],
  ].filter(([, v]) => v);
  try {
    const transporter = nodemailer.createTransport(cfg.transport);
    await transporter.sendMail({
      from: cfg.from,
      to: cfg.to,
      ...(data.short ? {} : { replyTo: data.email }),
      subject: `New quote request: ${data.name} (${data.service})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2>New quote request</h2><table>${rows
        .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
        .join('')}</table>`,
    });
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('[quote] sendMail failed:', err.message);
    return { status: 502, body: { error: 'Could not send your request.' } };
  }
}
