export default function Footer() {
  return (
    <footer className="bg-black text-white min-h-[100dvh] flex flex-col px-4 md:px-[25px] pt-[25px] pb-4">
      <div className="flex flex-col sm:flex-row gap-8 md:gap-12 py-8 md:py-12 font-[MaaxMedium] text-[14px] md:text-[18px]">
        <div className="sm:min-w-[26%]">
          <p>Bububox c/o Bubu AG</p>
          <p>Isenrietstrasse 21</p>
          <p>CH-8617 Mönchaltorf</p>
          <a href="tel:+41449403570" className="block mt-3 hover:text-brand transition-colors">
            +41 44 940 35 70
          </a>
          <a href="mailto:info@bububox.ch" className="block hover:text-brand transition-colors">
            info@bububox.ch
          </a>
        </div>

        <div className="sm:min-w-[25%]">
          <a href="https://www.bubu.ch/info/impressum/" className="block mb-2 hover:text-brand transition-colors" target="_blank" rel="noopener noreferrer">
            Impressum
          </a>
          <a href="https://bububox.ch/datenschutzerklaerung" className="block mb-2 hover:text-brand transition-colors" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung
          </a>
          <a href="https://www.bubu.ch/unternehmen/jobs/" className="block hover:text-brand transition-colors" target="_blank" rel="noopener noreferrer">
            Jobs
          </a>
        </div>

        <div className="sm:min-w-[20%]">
          <p className="text-white/50 mb-2">Zertifizierungen</p>
          <p>ISO 9001:2015</p>
          <p>GoodPriv@cy:2018</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-end gap-3 overflow-hidden opacity-10">
        {Array.from({ length: 3 }).map((_, i) => (
          <img
            key={i}
            src="/assets/ci/logos/bububox-logo.svg"
            alt=""
            className="w-[85%] max-w-[90%] invert"
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="font-[MaaxMedium] text-[11px] text-white/30 mt-4">
        &copy; {new Date().getFullYear()} Bububox c/o Bubu AG. Alle Rechte vorbehalten.
      </p>
    </footer>
  );
}
