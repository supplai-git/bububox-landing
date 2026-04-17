import { useReveal } from '../hooks/useReveal';
import ArrowIcon from './ArrowIcon';

const cases = [
  {
    tag: 'Öffentliche Verwaltung',
    title: 'Zentrale Archivlösung für 25 Standorte',
    client: 'Amt für Jugend und Berufsberatung des Kantons Zürich',
    metrics: ['25 Standorte', '2000+ Laufmeter', '24h Lieferung', 'Seit 2016'],
    desc: 'Bububox ermöglicht dem AJB mit 25 verschiedenen Standorten eine zentrale Archivlösung. Das zentral geführte Verzeichnis ist an jedem Standort online zugänglich.',
    image: '/assets/ci/images/Archivierungsprozesse-und-zentrale-Archivloesungen.jpeg',
  },
  {
    tag: 'Finanzdienstleister / FINMA',
    title: 'FINMA-konforme Neuorganisation der Archivierung',
    client: 'Viseca',
    metrics: ['FINMA-konform', 'ISO/GoodPriv@cy', 'Zentralisiert', 'Seit 2016'],
    desc: 'Viseca definierte in Zusammenarbeit mit Bububox die Archivierungsprozesse neu und zentralisierte die Archivierung bei Bububox mit zertifizierter Prozesssicherheit.',
    image: '/assets/ci/images/zentrale-Archivloesungen.jpeg',
  },
];

const clients = [
  { name: 'AFRY Schweiz AG', industry: 'Consulting & Engineering' },
  { name: 'Schulthess Klinik', industry: 'Orthopädische Klinik' },
  { name: 'AJB Kanton Zürich', industry: 'Öffentliche Verwaltung' },
  { name: 'Viseca', industry: 'Finanzdienstleister' },
  { name: 'MME Legal Tax Compliance', industry: 'Anwaltskanzlei' },
];

export default function CaseStudies() {
  const ref = useReveal();

  return (
    <section id="references" className="bg-grey py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal-stagger">
        <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
          Unsere Referenzen
        </p>
        <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-12 md:mb-16 max-w-[700px]">
          Vertrauen regulierter Branchen — seit Jahren
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-black/10">
          {cases.map(c => (
            <div key={c.client} className="bg-grey">
              <img
                src={c.image}
                alt={c.title}
                className="w-full aspect-[3/2] object-cover"
                loading="lazy"
              />
              <div className="p-6 md:p-10">
                <span className="inline-block font-[MaaxMedium] text-[11px] md:text-[13px] tracking-[0.05em] uppercase text-brand mb-3">
                  {c.tag}
                </span>
                <h3 className="font-[MaaxBold] text-[20px] md:text-[28px] leading-[1.1] mb-3">
                  {c.title}
                </h3>
                <p className="font-[MaaxMedium] text-[14px] md:text-[16px] text-black/70 leading-[1.5] mb-5">
                  {c.desc}
                </p>
                <div className="flex flex-wrap gap-3 mb-2">
                  {c.metrics.map(m => (
                    <span key={m} className="font-[MaaxMedium] text-[12px] md:text-[13px] bg-black/5 px-3 py-1.5">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16">
          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] text-black/50 mb-6">
            Weitere Referenzkunden
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4 items-baseline">
            {clients.map(c => (
              <div key={c.name} className="flex items-baseline gap-2">
                <span className="font-[MaaxBold] text-[16px] md:text-[20px]">{c.name}</span>
                <span className="font-[MaaxMedium] text-[12px] md:text-[14px] text-black/40">{c.industry}</span>
              </div>
            ))}
          </div>
        </div>

        <a href="#contact" className="btn-primary inline-flex mt-8 md:mt-10">
          Werden Sie Teil unserer Referenzkunden
          <ArrowIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
