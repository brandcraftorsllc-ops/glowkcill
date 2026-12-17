import { useId, useState } from 'react';
import Icon from './Icons';
import Collapse from './Collapse';

export default function Accordion({ items, bordered = false }) {
  const [open, setOpen] = useState(null);
  const uid = useId();
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${
                bordered ? `border-l-2 pl-4 ${isOpen ? 'border-gold' : 'border-transparent'}` : ''
              }`}
            >
              <span className="font-heading text-[16px] font-semibold leading-snug lg:text-[17px]">{item.q}</span>
              <Icon name="plus" className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
            </button>
            <Collapse open={isOpen} id={panelId}>
              <p className={`pb-5 text-[15px] leading-[1.7] text-white/65 ${bordered ? 'pl-4 pr-8' : 'pr-8'}`}>{item.a}</p>
            </Collapse>
          </div>
        );
      })}
    </div>
  );
}
