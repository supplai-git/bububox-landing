import { useReveal } from '../hooks/useReveal';

const certs = [
  { name: 'ISO 9001:2015', desc: 'Jährlich extern geprüftes Qualitätsmanagementsystem' },
  { name: 'GoodPriv@cy:2018', desc: 'Zertifiziertes Datenschutzgütesiegel' },
  { name: 'FINMA-konform', desc: 'Konform mit FINMA-Rundschreiben 2018/3, geprüft durch BDO AG' },
  { name: 'IQNet', desc: 'International anerkannte Zertifizierung' },
];

const specs = [
  { label: 'Stahlbeton, keine Fenster', icon: '🏗' },
  { label: 'Widerstandsklasse RC3, Fingerprint + Code', icon: '🔐' },
  { label: 'Automatische Brandmeldeanlagen', icon: '🔥' },
  { label: 'ISO 27001 zertifizierte Rechenzentren', icon: '💾' },
];

export default function Security() {
  const ref = useReveal();

  return (
    <section id="security" className="bg-grey py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
        <div className="lg:col-span-3">
          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
            Sicherheit & Datenschutz
          </p>
          <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-10 md:mb-14">
            Höchste Sicherheitsstandards für Ihre sensiblen Daten
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10 mb-10">
            {certs.map(c => (
              <div key={c.name} className="bg-grey p-5 md:p-8">
                <img src="/assets/ci/icons/Zertifikate.svg" alt="" className="w-6 h-6 mb-3" aria-hidden="true" />
                <h3 className="font-[MaaxBold] text-[18px] md:text-[22px] mb-2">{c.name}</h3>
                <p className="font-[MaaxMedium] text-[13px] md:text-[15px] text-black/60 leading-[1.4]">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specs.map(s => (
              <div key={s.label} className="flex items-start gap-3 p-4 bg-white">
                <span className="text-[20px]" aria-hidden="true">{s.icon}</span>
                <span className="font-[MaaxMedium] text-[14px] md:text-[16px] text-black/80">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <img
            src="/assets/ci/images/Archivmagzin.jpeg"
            alt="Archivmagazin — massive Betontür mit Sicherheitskennzeichnung"
            className="w-full h-full object-cover aspect-[3/4]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
