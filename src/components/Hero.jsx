import ArrowIcon from './ArrowIcon';

export default function Hero() {
  return (
    <section className="hero relative min-h-[100dvh] flex items-end overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/videos/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-loop-web.mp4" type="video/mp4" />
      </video>
      <img
        src="/assets/ci/images/organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg"
        alt="Bububox Archiv – Mitarbeiter transportiert Archivboxen"
        className="absolute inset-0 w-full h-full object-cover"
        fetchPriority="high"
        style={{ display: 'none' }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

      <div className="relative z-10 w-full px-4 md:px-[25px] pb-[40px] md:pb-[60px] pt-[120px]">
        <p className="eyebrow font-[MaaxMedium] text-[13px] md:text-[18px] tracking-[0.05em] uppercase mb-4 md:mb-6 opacity-80">
          Sichere Dokumentenarchivierung in der Schweiz
        </p>

        <h1 className="font-[MaaxBold] text-[40px] md:text-[72px] lg:text-[100px] leading-[0.95] tracking-[-0.03em] uppercase max-w-[900px]">
          <span className="block">Wir archivieren</span>
          <span className="block">lagern und</span>
          <span className="block">digitalisieren</span>
          <span className="block font-[MaaxMedium] opacity-80">Ihre Dokumente</span>
        </h1>

        <div className="flex flex-col sm:flex-row items-start gap-4 mt-8 md:mt-12">
          <a href="#contact" className="btn-primary" data-cta>
            Beratung anfordern
            <ArrowIcon className="w-3.5 h-3.5" />
          </a>
          <a href="#services" className="btn-secondary">
            Unser Angebot entdecken
            <ArrowIcon className="w-3 h-3" />
          </a>
        </div>

        <p className="lead text-[13px] md:text-[15px] mt-4">
          Kostenlose Erstberatung — persoenlicher Ansprechpartner
        </p>

        <div className="flex flex-wrap gap-4 md:gap-6 mt-8 md:mt-10">
          {[
            { icon: '/assets/ci/icons/Zertifikate.svg', text: 'ISO 9001 zertifiziert' },
            { icon: '/assets/ci/icons/Datensicherheit-und-Datschutz.svg', text: 'FINMA-konform' },
            { icon: '/assets/ci/icons/Schweizerkreuz.svg', text: '80+ Jahre Erfahrung' },
          ].map(b => (
            <div key={b.text} className="trust-badge flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 text-[12px] md:text-[14px]">
              <img src={b.icon} alt="" className="w-4 h-4 invert" aria-hidden="true" />
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
