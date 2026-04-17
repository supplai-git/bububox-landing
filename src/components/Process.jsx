import { useReveal } from '../hooks/useReveal';
import ArrowIcon from './ArrowIcon';

const steps = [
  {
    num: '01',
    title: 'Analyse',
    desc: 'Wir erfassen und analysieren Ihre individuellen Bedürfnisse, prüfen Ihren Bestand und entwickeln ein passendes Ordnungskonzept.',
  },
  {
    num: '02',
    title: 'Lösungen',
    desc: 'Von Registratur über fachgerechte Archivierung bis zu Digitalisierung und Scanning on Demand — alles abgestimmt auf Ihre Branche.',
  },
  {
    num: '03',
    title: 'Realisierung',
    desc: 'Flexible Umsetzung: Wir übernehmen komplett, arbeiten gemeinsam mit Ihnen oder beziehen Partner ein. Immer kundenorientiert.',
  },
];

export default function Process() {
  const ref = useReveal();

  return (
    <section className="bg-grey py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
        <div className="lg:col-span-2 order-2 lg:order-1">
          <img
            src="/assets/ci/images/passende-Ordungssysteme-Struktur-Registratur-Erschliessung.jpeg"
            alt="Ordnungssysteme — Archivboxen werden organisiert"
            className="w-full h-full object-cover aspect-[3/4]"
            loading="lazy"
          />
        </div>

        <div className="lg:col-span-3 order-1 lg:order-2">
          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
            So arbeiten wir
          </p>
          <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-10 md:mb-14 max-w-[600px]">
            In drei Schritten zu Ihrer Archivlösung
          </h2>

          <div className="flex flex-col gap-px bg-black/10">
            {steps.map(s => (
              <div key={s.num} className="bg-grey p-6 md:p-10 flex gap-6 md:gap-10">
                <span className="font-[MaaxBold] text-[32px] md:text-[48px] text-black/15 leading-none shrink-0">
                  {s.num}
                </span>
                <div>
                  <h3 className="font-[MaaxBold] text-[20px] md:text-[28px] leading-[1.1] mb-3">
                    {s.title}
                  </h3>
                  <p className="font-[MaaxMedium] text-[14px] md:text-[17px] leading-[1.5] text-black/70">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary mt-8 md:mt-10 inline-flex">
            Jetzt Beratung anfordern
            <ArrowIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
