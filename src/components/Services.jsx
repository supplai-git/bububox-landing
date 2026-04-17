import { useReveal } from '../hooks/useReveal';
import ArrowIcon from './ArrowIcon';

const services = [
  {
    icon: '/assets/ci/icons/physische-Archivierung.svg',
    title: 'Physisches Archivieren',
    desc: 'Fachgerechte Archivierung Ihrer Dokumente in klimatisierten, einbruchsicheren Archivräumen. Von der Registratur bis zur langfristigen Lagerung — alles aus einer Hand.',
  },
  {
    icon: '/assets/ci/icons/Digitalisierung-Scanning-Archivgut.svg',
    title: 'Digitalisieren von Archivgut',
    desc: 'Grossvolumen-Digitalisierung und Scanning on Demand. Ihre physischen Dokumente werden professionell digitalisiert und über unser Kundenportal jederzeit abrufbar.',
  },
  {
    icon: '/assets/ci/icons/Beratung-durch-Mitarbeitende.svg',
    title: 'Beratung & Konzeption',
    desc: 'Individuelle Analyse Ihrer Bedürfnisse, Entwicklung von Ordnungskonzepten und Registraturplänen. Wir beziehen die spezifischen Anforderungen Ihrer Branche ein.',
  },
];

export default function Services() {
  const ref = useReveal();

  return (
    <section id="services" className="bg-grey py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal-stagger">
        <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
          Unser Angebot
        </p>
        <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-12 md:mb-16 max-w-[700px]">
          Drei Säulen für Ihre Archivierung
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-black/10">
          {services.map((s) => (
            <div key={s.title} className="bg-grey p-6 md:p-10 flex flex-col">
              <img src={s.icon} alt="" className="w-10 h-10 md:w-14 md:h-14 mb-6" aria-hidden="true" />
              <h3 className="font-[MaaxBold] text-[20px] md:text-[28px] leading-[1.1] mb-4">
                {s.title}
              </h3>
              <p className="font-[MaaxMedium] text-[14px] md:text-[17px] leading-[1.5] text-black/70 mb-8 flex-1">
                {s.desc}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 font-[MaaxMedium] text-[14px] text-black hover:text-brand transition-colors duration-150 min-h-[44px]">
                Mehr erfahren
                <ArrowIcon className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
