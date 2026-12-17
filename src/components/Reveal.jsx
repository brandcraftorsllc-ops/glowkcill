import { useInView, useMounted } from '../hooks/useInView';

export const EASE = {
  out: 'cubic-bezier(0, 0, 0.58, 1)',
  inOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  expo: 'cubic-bezier(0.22, 1, 0.36, 1)',
  default: 'cubic-bezier(0.25, 0.1, 0.35, 1)',
};

/** Shorthand for an {opacity, x, y, scale} start state. */
export function fromState({ opacity = 0, x = 0, y = 0, scale = 1 } = {}) {
  return { opacity, transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})` };
}

/**
 * Animates from `initial` to `animate` (plain style objects) with a CSS transition,
 * either when scrolled into view (IntersectionObserver) or on mount (`onMount`).
 * Users with prefers-reduced-motion see the final state (see app.css).
 */
export default function Reveal({
  as: Tag = 'div',
  initial = fromState({ y: 24 }),
  animate = { opacity: 1, transform: 'none' },
  duration = 0.6,
  delay = 0,
  ease = EASE.default,
  margin = '-80px',
  onMount = false,
  className = '',
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView({ margin });
  const mounted = useMounted();
  const active = onMount ? mounted : inView;
  const props = Object.keys({ ...initial, ...animate });
  const transition = props
    .map((p) => `${p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())} ${duration}s ${ease} ${delay}s`)
    .join(', ');

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ ...(active ? animate : initial), transition, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
