import { useEffect, useRef, useState } from 'react';

/** Height + opacity expand/collapse (0.3s ease-in-out), like the reference accordions. */
export default function Collapse({ open, children, id }) {
  const ref = useRef(null);
  const first = useRef(true);
  const [height, setHeight] = useState(open ? 'auto' : 0);

  useEffect(() => {
    const el = ref.current;
    if (first.current) {
      first.current = false;
      setHeight(open ? 'auto' : 0);
      return;
    }
    if (open) {
      setHeight(el.scrollHeight);
      const t = setTimeout(() => setHeight('auto'), 300);
      return () => clearTimeout(t);
    }
    setHeight(el.scrollHeight);
    const id1 = requestAnimationFrame(() => requestAnimationFrame(() => setHeight(0)));
    return () => cancelAnimationFrame(id1);
  }, [open]);

  return (
    <div
      id={id}
      ref={ref}
      className="overflow-hidden"
      inert={!open ? true : undefined}
      style={{
        height,
        opacity: open ? 1 : 0,
        transition: 'height 0.3s cubic-bezier(0.42,0,0.58,1), opacity 0.3s cubic-bezier(0.42,0,0.58,1)',
      }}
    >
      {children}
    </div>
  );
}
