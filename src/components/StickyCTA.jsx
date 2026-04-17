import { useEffect, useState } from 'react';
import ArrowIcon from './ArrowIcon';

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.querySelector('.hero [data-cta]');
    if (!heroCta) return;
    const obs = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    }, { threshold: 0 });
    obs.observe(heroCta);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={`sticky-cta-bar ${visible ? 'visible' : ''}`} aria-label="Schnellaktion">
      <div className="flex items-center justify-between max-w-[1400px] mx-auto">
        <span className="hidden md:block font-[MaaxMedium] text-[13px] text-white/60">
          Kostenlose Erstberatung — persönlicher Ansprechpartner
        </span>
        <a href="#contact" className="btn-primary text-[13px] w-full md:w-auto text-center justify-center">
          Beratung anfordern
          <ArrowIcon className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
