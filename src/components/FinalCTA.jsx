import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import ArrowIcon from './ArrowIcon';

export default function FinalCTA() {
  const ref = useReveal();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const subject = encodeURIComponent('Beratungsanfrage von ' + data.get('name'));
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nUnternehmen: ${data.get('company')}\nE-Mail: ${data.get('email')}\n\nNachricht:\n${data.get('message') || '–'}`
    );
    window.location.href = `mailto:info@bububox.ch?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative min-h-[70vh] md:min-h-[80vh] flex items-center overflow-hidden" ref={ref}>
      <img
        src="/images/hero/sichere-Archivierung-1920.webp"
        alt="Archivraum"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/75" />

      <div className="reveal relative z-10 w-full px-4 md:px-[25px] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 md:gap-16">
          <div className="lg:col-span-3">
            <h2 className="font-[MaaxBold] text-[28px] md:text-[48px] lg:text-[60px] leading-[1] tracking-[-0.02em] text-white mb-6">
              Ihre Dokumente verdienen den besten Schutz
            </h2>
            <p className="font-[MaaxMedium] text-[15px] md:text-[18px] text-white/80 leading-[1.5] mb-8">
              Lassen Sie uns gemeinsam die passende Archivloesung fuer Ihr Unternehmen finden. Persoenlich, massgeschneidert und mit Schweizer Qualitaetsgarantie.
            </p>

            <div className="flex items-center gap-4 mb-6">
              <img src="/assets/ci/images/Christian-Burkhardt.jpg" alt="Christian Burkhardt" className="w-10 h-10 md:w-12 md:h-12 object-cover grayscale" />
              <div>
                <p className="font-[MaaxBold] text-[14px] text-white">Christian Burkhardt</p>
                <p className="font-[MaaxMedium] text-[12px] text-white/60">CEO / Leiter Verkauf Bububox</p>
              </div>
            </div>

            <a href="tel:+41449403570" className="btn-secondary inline-flex mb-6">
              +41 44 940 35 70
            </a>

            <p className="font-[MaaxMedium] text-[12px] md:text-[14px] text-white/40">
              ISO 9001 | GoodPriv@cy | FINMA-konform | Seit 1941
            </p>
          </div>

          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 text-center">
                <p className="font-[MaaxBold] text-[22px] text-white mb-3">Vielen Dank!</p>
                <p className="font-[MaaxMedium] text-[15px] text-white/70">Ihr E-Mail-Programm sollte sich geoeffnet haben. Falls nicht, schreiben Sie uns direkt an info@bububox.ch</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm p-6 md:p-8 flex flex-col gap-4">
                <p className="font-[MaaxBold] text-[18px] md:text-[22px] text-white mb-2">
                  Beratung anfordern
                </p>
                <div>
                  <label className="block font-[MaaxMedium] text-[13px] text-white/60 mb-1">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 min-h-[44px] font-[MaaxMedium] text-[15px] focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block font-[MaaxMedium] text-[13px] text-white/60 mb-1">Unternehmen *</label>
                  <input
                    type="text"
                    name="company"
                    required
                    className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 min-h-[44px] font-[MaaxMedium] text-[15px] focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block font-[MaaxMedium] text-[13px] text-white/60 mb-1">E-Mail *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 min-h-[44px] font-[MaaxMedium] text-[15px] focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block font-[MaaxMedium] text-[13px] text-white/60 mb-1">Nachricht</label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 font-[MaaxMedium] text-[15px] focus:outline-none focus:border-brand resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center mt-2">
                  Beratung anfordern
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
                <p className="font-[MaaxMedium] text-[11px] text-white/40 text-center">
                  Kostenlos und unverbindlich
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
