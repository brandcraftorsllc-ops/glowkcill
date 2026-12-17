import { Link } from 'react-router-dom';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.04em] transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60';
const SIZES = {
  sm: 'px-5 py-2.5 text-[13px]',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-8 py-4 text-[15px]',
};
const VARIANTS = {
  gold: 'gold-btn text-night shadow-[0_10px_30px_-12px_rgba(247,182,58,0.7)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(247,182,58,0.45)]',
  ghost: 'border border-white/80 bg-transparent text-white hover:-translate-y-0.5 hover:border-gold hover:text-gold',
  outline: 'border border-white/20 text-white hover:-translate-y-0.5 hover:border-gold hover:text-gold',
};

export default function Button({ variant = 'gold', size = 'md', className = '', to, href, type, ...rest }) {
  const cls = [BASE, SIZES[size], VARIANTS[variant], className].filter(Boolean).join(' ');
  if (to) return <Link to={to} className={cls} {...rest} />;
  if (href) return <a href={href} className={cls} {...rest} />;
  return <button type={type || 'button'} className={cls} {...rest} />;
}
