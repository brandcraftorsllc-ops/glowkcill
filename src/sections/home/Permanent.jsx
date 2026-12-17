import { useEffect, useRef } from 'react';
import Accordion from '../../components/Accordion';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Reveal, { fromState } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { ColorsBlock, InfoBlock } from '../../components/PermanentBlocks';
import { prefersReducedMotion } from '../../hooks/useInView';
import { permanent } from '../../data/site';

/** Moves the glow blob from +60px to -60px as the section scrolls through the viewport. */
function useParallax(sectionRef, blobRef) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const s = sectionRef.current;
      const b = blobRef.current;
      if (!s || !b) return;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      b.style.transform = `translateY(${60 - p * 120}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [sectionRef, blobRef]);
}

export default function Permanent() {
  const sectionRef = useRef(null);
  const blobRef = useRef(null);
  useParallax(sectionRef, blobRef);

  return (
    <section id="permanent" ref={sectionRef} className="relative overflow-hidden bg-[#0D0D12] py-16 md:py-24 lg:py-32">
      <div aria-hidden="true" className="neon-strip absolute inset-x-0 top-0 h-[2px]" />
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-[520px] w-[70%] rounded-full bg-gradient-to-r from-neon-purple/8 to-neon-blue/8 blur-[140px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-gold/5 blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeading eyebrow={permanent.eyebrow} title={permanent.title} lead={permanent.lead} />
            <div className="mt-8">
              <Button to="/permanent-lighting" size="lg" className="w-full sm:w-auto">
                {permanent.cta}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {permanent.blocks.map((b, i) =>
              b.id === 'colors' ? (
                <ColorsBlock key={b.id} block={b} />
              ) : (
                <Reveal key={b.id} initial={fromState({ y: 32 })} duration={0.6} delay={Math.min(i, 5) * 0.09}>
                  <InfoBlock block={b} />
                </Reveal>
              ),
            )}
          </div>
          <div className="mt-10">
            <h3 className="mb-3 font-heading text-[19px] font-bold">Permanent lighting questions</h3>
            <Accordion items={permanent.miniFaq} />
          </div>
          <div className="mt-8">
            <Button to="/permanent-lighting" variant="outline" size="md">
              Ask about permanent lighting
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
