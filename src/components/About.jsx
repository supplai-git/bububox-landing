import { useReveal } from '../hooks/useReveal';

const timeline = [
  { year: '1941', title: 'Gründung Bubu AG', desc: 'Albert Burkhardt gründet die Buchbinderei an der Forchstrasse in Zürich.', image: '/assets/ci/images/Anfaenge-der-Bubu-AG.jpeg' },
  { year: '2010', title: 'Gründung archivzürich', desc: 'Bubu AG übernimmt die Lizenz für Archivdienstleistungen im Grossraum Zürich.' },
  { year: '2016', title: 'Aus archivzürich wird archivsuisse', desc: 'Rebranding der Partnerschaft zu archivsuisse.' },
  { year: '2025', title: 'Namenswechsel zu Bububox', desc: 'Bubu löst sich vom Lizenzgeber. Neuer Brand: Bububox — alles aus einer Box.', image: '/assets/ci/images/Schritt-in-die-Selbststaendigkeit.jpeg' },
];

const team = [
  { name: 'Christian Burkhardt', role: 'CEO / Leiter Verkauf', phone: '+41 44 949 44 95', image: '/assets/ci/images/Christian-Burkhardt.jpg' },
  { name: 'Monika Knecht', role: 'CFO / Leiterin Innendienst', phone: '+41 44 949 44 49', image: '/assets/ci/images/Monika-Knecht.jpg' },
  { name: 'Tom Ballaman', role: 'CTO / Leiter Logistik', phone: '+41 44 949 44 78', image: '/images/team/Tom-Ballaman-final.jpg' },
];

export default function About() {
  const ref = useReveal();

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
        <div className="lg:col-span-3">
          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
            Über Bububox
          </p>
          <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-10 md:mb-14">
            Ein Familienunternehmen seit 1941
          </h2>

          <div className="border-l-2 border-black/10 pl-6 md:pl-10 flex flex-col gap-8 md:gap-10 mb-12">
            {timeline.map(t => (
              <div key={t.year} className="relative">
                <div className="absolute -left-[31px] md:-left-[47px] top-1 w-3 h-3 bg-brand" />
                <span className="font-[MaaxBold] text-[28px] md:text-[36px] text-black/15">{t.year}</span>
                <h3 className="font-[MaaxBold] text-[18px] md:text-[22px] mt-1 mb-2">{t.title}</h3>
                <p className="font-[MaaxMedium] text-[14px] md:text-[16px] text-black/60 leading-[1.4]">{t.desc}</p>
                {t.image && (
                  <img src={t.image} alt={t.title} className="mt-4 w-full max-w-[300px] aspect-[3/2] object-cover" loading="lazy" />
                )}
              </div>
            ))}
          </div>

          <blockquote className="border-l-2 border-brand pl-6 py-2">
            <p className="font-[MaaxMedium] text-[16px] md:text-[20px] text-black/80 leading-[1.5] italic">
              «Wir bewahren nicht nur Ihre Daten, sondern auch das, was diese für Sie bedeuten — sorgfältig, achtsam und zuverlässig.»
            </p>
          </blockquote>
        </div>

        <div className="lg:col-span-2">
          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] text-black/50 mb-6">Geschäftsleitung</p>
          <div className="flex flex-col gap-px bg-black/10">
            {team.map(t => (
              <div key={t.name} className="bg-white flex gap-4 p-4 md:p-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 md:w-20 md:h-20 object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-[MaaxBold] text-[15px] md:text-[18px]">{t.name}</h4>
                  <p className="font-[MaaxMedium] text-[12px] md:text-[14px] text-black/60">{t.role}</p>
                  <a href={`tel:${t.phone.replace(/\s/g, '')}`} className="font-[MaaxMedium] text-[12px] md:text-[14px] text-brand mt-1 block">
                    {t.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <img
              src="/assets/ci/images/Nachhaltigkeit.jpeg"
              alt="Nachhaltigkeit — Solaranlage auf dem Dach der Bubu AG"
              className="w-full aspect-[16/9] object-cover"
              loading="lazy"
            />
            <p className="font-[MaaxMedium] text-[13px] text-black/50 mt-3">
              Nachhaltigkeit: Solaranlage auf dem Gebäude der Bubu AG
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
