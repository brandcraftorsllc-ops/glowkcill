import { useRef, useState } from 'react';
import Button from './Button';
import Icon from './Icons';
import { contact, DEFAULT_PLACEHOLDER, DETAILS_PLACEHOLDERS, PHONE, PHONE_HREF } from '../data/site';

const EMPTY = { name: '', phone: '', email: '', location: '', propertyType: '', details: '', consent: false, website: '' };
const FOCUS = 'focus:border-gold focus:shadow-[0_0_0_3px_rgba(247,182,58,0.15)]';

export function validate(v, service, short = false) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number we can reach you at.';
  if (!service) e.service = "Pick the service you're interested in.";
  if (short) return e;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.location.trim()) e.location = 'City or address helps us quote faster.';
  if (!v.propertyType) e.propertyType = 'Select residential or commercial.';
  if (!v.consent) e.consent = 'Please agree so we can reply.';
  return e;
}

function FloatingField({ id, label, value, onChange, error, type = 'text', autoComplete }) {
  return (
    <div>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder=" "
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : undefined}
          aria-required="true"
          aria-describedby={error ? `${id}-error` : undefined}
          className={`peer w-full rounded-xl border bg-surface2 px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition-all placeholder:text-transparent ${FOCUS} ${
            error ? 'border-neon-red/60' : 'border-white/10'
          }`}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-[18px] text-[15px] text-white/45 transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:tracking-[0.08em] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.08em]"
        >
          {label}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[12px] text-neon-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The quote form. The full version is only on the Contact page.
 * `short` (home page) asks for name, phone and service, and posts to the same handler.
 */
export default function QuoteForm({ initialService = '', short = false }) {
  const [interest, setInterest] = useState(initialService);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const inFlight = useRef(false);
  const startedAt = useRef(Date.now());

  const set = (key) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [key]: v }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    if (values.website) return; // honeypot
    const errs = validate(values, interest, short);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      [...e.currentTarget.elements].find((el) => errs[el.name])?.focus();
      return;
    }
    inFlight.current = true;
    setStatus('submitting');
    setServerError('');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          property_type: values.propertyType,
          service_interest: interest,
          form: short ? 'short' : 'full',
          elapsed: Date.now() - startedAt.current,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch {
      setServerError("That didn't go through. Please try again, or call us.");
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className="card-night flex flex-col items-center gap-4 p-8 text-center sm:p-12" role="status">
        <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
          <circle
            className="draw"
            pathLength="1"
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="#F7B63A"
            strokeWidth="2"
            style={{ animationDuration: '0.5s' }}
          />
          <path
            className="draw"
            pathLength="1"
            d="M15 27 L23 35 L38 19"
            fill="none"
            stroke="#F7B63A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animationDuration: '0.4s', animationDelay: '0.4s' }}
          />
        </svg>
        <h3 className="font-heading text-[22px] font-extrabold">Thanks! We got your request.</h3>
        <p className="max-w-[38ch] text-[15px] leading-[1.7] text-white/65">
          {short ? 'We will call you soon.' : 'We will call or email you soon.'} If you need us faster, call{' '}
          <a href={PHONE_HREF} className="font-semibold text-gold">
            {PHONE}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card-night relative p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingField id="name" label="Full name" value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <FloatingField id="phone" label="Phone" type="tel" value={values.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
        {short ? null : (
          <>
            <FloatingField
              id="email"
              label="Email"
              type="email"
              value={values.email}
              onChange={set('email')}
              error={errors.email}
              autoComplete="email"
            />
            <FloatingField
              id="location"
              label="City or address"
              value={values.location}
              onChange={set('location')}
              error={errors.location}
              autoComplete="address-level2"
            />
          </>
        )}
      </div>

      <div className={`mt-4 grid gap-4 ${short ? '' : 'sm:grid-cols-2'}`}>
        {short ? null : (
          <div>
            <label htmlFor="propertyType" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
              Property type
            </label>
            <select
              id="propertyType"
              name="propertyType"
              value={values.propertyType}
              onChange={set('propertyType')}
              aria-invalid={errors.propertyType ? 'true' : undefined}
              style={{ colorScheme: 'dark' }}
              className={`w-full rounded-xl border bg-surface2 px-4 py-3.5 text-[15px] text-white outline-none transition-all ${FOCUS} ${
                errors.propertyType ? 'border-neon-red/60' : 'border-white/10'
              }`}
            >
              <option value="">Choose one</option>
              {contact.propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {errors.propertyType ? <p className="mt-1.5 text-[12px] text-neon-red">{errors.propertyType}</p> : null}
          </div>
        )}

        <div>
          <label htmlFor="service" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
            Service interest
          </label>
          <select
            id="service"
            name="service"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            aria-invalid={errors.service ? 'true' : undefined}
            style={{ colorScheme: 'dark' }}
            className={`w-full rounded-xl border bg-surface2 px-4 py-3.5 text-[15px] text-white outline-none transition-all ${FOCUS} ${
              errors.service ? 'border-neon-red/60' : 'border-white/10'
            }`}
          >
            <option value="">Choose one</option>
            {contact.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service ? <p className="mt-1.5 text-[12px] text-neon-red">{errors.service}</p> : null}
        </div>
      </div>

      {short ? null : (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="details" className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
              Project details (optional)
            </label>
            <span className="text-[11px] text-white/35">{values.details.length}/600</span>
          </div>
          <textarea
            id="details"
            name="details"
            rows={4}
            maxLength={600}
            value={values.details}
            onChange={set('details')}
            placeholder={DETAILS_PLACEHOLDERS[interest] || DEFAULT_PLACEHOLDER}
            className={`w-full resize-none rounded-xl border border-white/10 bg-surface2 px-4 py-3 text-[15px] text-white outline-none transition-all placeholder:text-white/40 ${FOCUS}`}
          />
        </div>
      )}

      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      {short ? null : (
        <div className="mt-4">
          <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-[1.6] text-white/60">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={set('consent')}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#F7B63A]"
            />
            I agree to be contacted about my quote request.
          </label>
          {errors.consent ? <p className="mt-1.5 text-[12px] text-neon-red">{errors.consent}</p> : null}
        </div>
      )}

      <div className="mt-6">
        {serverError ? (
          <p className="mb-3 rounded-xl border border-neon-red/40 bg-neon-red/10 px-4 py-3 text-[13px] leading-[1.6] text-white/80" role="alert">
            {serverError}{' '}
            <a href={PHONE_HREF} className="font-semibold text-gold">
              {PHONE}
            </a>
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full">
          {status === 'submitting' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-night/40 border-t-night" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Request my free quote
              <Icon name="arrowRight" className="h-4 w-4" />
            </>
          )}
        </Button>
        <p className="mt-3 text-center text-[12px] text-white/40">
          {short ? 'By sending this you agree to be contacted about your quote request.' : 'Free quote. No pressure, no obligation.'}
        </p>
      </div>
    </form>
  );
}
