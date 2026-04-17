import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const questions = [
  {
    q: 'Welche Branchen betreuen Sie?',
    a: 'Wir arbeiten mit Banken, Anwaltskanzleien, Ingenieurbüros, dem Gesundheitswesen, Immobiliengesellschaften, Finanzdienstleistern, Vereinen und öffentlich-rechtlichen Institutionen. Unsere Prozesse sind speziell auf regulierte Branchen ausgerichtet.',
  },
  {
    q: 'Sind Ihre Prozesse FINMA-konform?',
    a: 'Ja. Wir arbeiten konform mit dem FINMA-Rundschreiben 2018/3. Alle Mitarbeitenden haben eine Vertraulichkeitserklärung gemäss Bankengesetz Art. 47 unterzeichnet. Die Konformität wird regelmässig durch BDO AG extern geprüft.',
  },
  {
    q: 'Wie schnell kann ich auf archivierte Dokumente zugreifen?',
    a: 'Über unser verschlüsseltes Kundenportal können Sie jederzeit Dokumente abrufen. Physische Dossiers liefern wir innerhalb von 24 Stunden an Ihren Standort. Scanning on Demand ist ebenfalls verfügbar.',
  },
  {
    q: 'Wie sicher sind Ihre Archivräume?',
    a: 'Unsere 8 Archivräume an 3 Standorten im Zürcher Oberland sind in Stahlbetonbauweise ohne Fenster errichtet. Widerstandsklasse RC3, Zutrittskontrolle mit Code und Fingerprint, Videoüberwachung, automatische Brandmeldeanlagen und klimatisierte Bedingungen.',
  },
  {
    q: 'Bieten Sie auch Digitalisierung an?',
    a: 'Ja. Wir digitalisieren Grossvolumen und bieten Scanning on Demand. Ihre Dokumente sind danach über unser sicheres Kundenportal jederzeit digital abrufbar.',
  },
  {
    q: 'Was kostet die Archivierung?',
    a: 'Die Kosten hängen von Ihrem individuellen Bedarf ab — Volumen, Sicherheitsanforderungen, Zugriffsfrequenz und gewünschte Dienstleistungen. Kontaktieren Sie uns für ein unverbindliches Erstgespräch.',
  },
  {
    q: 'Wie lange ist die Mindestvertragslaufzeit?',
    a: 'Die Mindestlaufzeit beträgt 18 Monate. Danach verlängert sich der Vertrag automatisch mit einer Kündigungsfrist von 6 Monaten zum Jahresende.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const ref = useReveal();

  return (
    <section className="bg-grey py-16 md:py-24 px-4 md:px-[25px]" ref={ref}>
      <div className="reveal max-w-[800px]">
        <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] mb-10 md:mb-14">
          Häufig gestellte Fragen
        </h2>

        <div className="flex flex-col">
          {questions.map((item, i) => (
            <div key={i} className="border-b border-black/10">
              <button
                className="w-full text-left py-5 md:py-6 flex justify-between items-start gap-4"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-[MaaxBold] text-[16px] md:text-[22px] leading-[1.2]">
                  {item.q}
                </span>
                <span className="font-[MaaxBold] text-[22px] md:text-[28px] leading-none shrink-0 transition-transform duration-200" style={{ transform: open === i ? 'rotate(45deg)' : 'none' }}>
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open === i ? '300px' : '0', opacity: open === i ? 1 : 0 }}
              >
                <p className="font-[MaaxMedium] text-[14px] md:text-[17px] text-black/70 leading-[1.5] pb-5 md:pb-6 pr-8">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
