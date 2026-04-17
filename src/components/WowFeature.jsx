import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import ArrowIcon from './ArrowIcon';

const industries = {
  banken: {
    label: 'Banken',
    title: 'Archivierung für Banken',
    pairs: [
      ['FINMA 2018/3 konform', 'Extern geprüft durch BDO AG'],
      ['Art. 47 Bankgeheimnis', 'Alle Mitarbeitenden haben unterzeichnet'],
      ['Kundendaten-Schutz', 'Pseudonymisierung, SSL/VPN, ISO 27001 Server'],
      ['Sichere Räume', 'RC3, Code+Fingerprint, Videoüberwachung'],
    ],
    reference: 'Viseca — FINMA-konforme Zentralisierung der Archivierung',
    cta: 'Beratung für Banken anfordern',
  },
  anwalt: {
    label: 'Anwaltskanzleien',
    title: 'Archivierung für Anwaltskanzleien',
    pairs: [
      ['Anwaltsgeheimnis', 'Vertraulichkeitserklärungen aller Mitarbeitenden'],
      ['Langzeitaufbewahrung', 'Aufbewahrungsfristen bis 100 Jahre'],
      ['Dokumentenabruf', '24h Lieferung an Ihren Standort'],
      ['Datenschutz', 'GoodPriv@cy-zertifiziertes Managementsystem'],
    ],
    reference: 'MME Legal Tax Compliance — Partner für Archivdienstleistungen',
    cta: 'Beratung für Kanzleien anfordern',
  },
  gesundheit: {
    label: 'Gesundheitswesen',
    title: 'Archivierung für das Gesundheitswesen',
    pairs: [
      ['Patientendaten-Schutz', 'Pseudonymisierung bei Patientendossiers'],
      ['Langzeitaufbewahrung', 'Klimatisierte Räume (7-24°C, 40-60% Luftfeuchtigkeit)'],
      ['Datenschutzkonform', 'GoodPriv@cy:2018 zertifiziert'],
      ['Sichere Infrastruktur', 'Stahlbeton, keine Fenster, Brandmeldeanlagen'],
    ],
    reference: 'Schulthess Klinik — Europas führende orthopädische Klinik',
    cta: 'Beratung für Kliniken anfordern',
  },
  oeffentlich: {
    label: 'Öffentliche Institutionen',
    title: 'Archivierung für öffentliche Institutionen',
    pairs: [
      ['Dezentrale Standorte', 'Zentral geführtes Verzeichnis, online zugänglich'],
      ['Aufbewahrungsfristen', 'Automatische Fristenüberwachung bis 100 Jahre'],
      ['Ablieferung Staatsarchiv', 'Jährliche Liste abgelaufener Fristen'],
      ['24h Dokumentenabruf', 'Verschlüsseltes Kundenportal pro Standort'],
    ],
    reference: 'AJB Kanton Zürich — 25 Standorte, 2000+ Laufmeter',
    cta: 'Beratung für Institutionen anfordern',
  },
  weitere: {
    label: 'Weitere Branchen',
    title: 'Archivierung für Ihr Unternehmen',
    pairs: [
      ['Massgeschneiderte Lösung', 'Individuelle Analyse Ihrer Anforderungen'],
      ['ISO 9001 zertifiziert', 'Jährlich extern geprüftes Qualitätsmanagement'],
      ['Flexible Verträge', 'Verschiedene Sicherheitsstufen und Dienstleistungen'],
      ['Schweizer Standorte', '8 Archivräume an 3 Standorten im Zürcher Oberland'],
    ],
    reference: 'AFRY Schweiz AG — Internationales Consulting und Engineering',
    cta: 'Beratung anfordern',
  },
};

export default function WowFeature() {
  const [active, setActive] = useState('banken');
  const ref = useReveal();
  const data = industries[active];

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-[25px]" ref={ref} data-wow-feature="industry-solution-finder">
      <div className="reveal">
        <p className="font-[MaaxMedium] text-[13px] md:text-[15px] tracking-[0.05em] uppercase text-black/50 mb-3">
          Ihre Branche, Ihre Lösung
        </p>
        <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-8 md:mb-12 max-w-[700px]">
          Wählen Sie Ihre Branche
        </h2>

        <div className="flex flex-wrap gap-2 mb-8 md:mb-12">
          {Object.entries(industries).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`font-[MaaxBold] text-[13px] md:text-[16px] px-4 py-3 md:px-6 md:py-3 min-h-[44px] transition-colors duration-150 ${
                active === key
                  ? 'bg-black text-white'
                  : 'bg-grey text-black hover:bg-black/10'
              }`}
            >
              {val.label}
            </button>
          ))}
        </div>

        <div
          className="bg-grey p-6 md:p-10 lg:p-14 transition-opacity duration-300"
          key={active}
          style={{ animation: 'fadeSlide 0.3s ease-out' }}
        >
          <h3 className="font-[MaaxBold] text-[22px] md:text-[32px] mb-8">
            {data.title}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
            {data.pairs.map(([req, sol]) => (
              <div key={req} className="flex gap-4 items-start">
                <div className="shrink-0 w-2 h-2 bg-brand mt-2" />
                <div>
                  <p className="font-[MaaxBold] text-[14px] md:text-[17px] mb-1">{req}</p>
                  <p className="font-[MaaxMedium] text-[13px] md:text-[15px] text-black/60">{sol}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="font-[MaaxMedium] text-[13px] md:text-[15px] text-black/50 mb-6">
            Referenz: {data.reference}
          </p>

          <a href="#contact" className="btn-primary inline-flex">
            {data.cta}
            <ArrowIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
