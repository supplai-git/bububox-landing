import { useState, useEffect } from 'react';
import ArrowIcon from './ArrowIcon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 100 && y > lastY);
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  const links = [
    { label: 'Angebot', href: '#services' },
    { label: 'Sicherheit', href: '#security' },
    { label: 'Referenzen', href: '#references' },
    { label: 'Kontakt', href: '#contact' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] bg-black h-[55px] md:h-[110px] flex items-center justify-between px-4 md:px-[25px]"
      style={{
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.2s linear',
      }}
    >
      <a href="#" aria-label="Bububox Home" className="flex items-center min-h-[44px]">
        <img src="/assets/ci/logos/bububox-logo.svg" alt="Bububox" className="h-[30px] md:h-[60px] w-auto invert" />
      </a>

      <div className="flex items-center gap-4 md:gap-8">
        <nav className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-white font-[MaaxBold] text-[15px] md:text-[20px] hover:text-brand transition-colors duration-150"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-primary hidden md:inline-flex text-[13px] md:text-[15px]">
          Kontakt
          <ArrowIcon className="w-3 h-3" />
        </a>

        <button
          className="lg:hidden flex flex-col justify-center items-center gap-[5px] md:gap-[8px] min-w-[44px] min-h-[44px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span className={`block w-[22px] md:w-[28px] h-[2px] md:h-[3px] bg-white transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px] md:translate-y-[11px]' : ''}`} />
          <span className={`block w-[22px] md:w-[28px] h-[2px] md:h-[3px] bg-white transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-[22px] md:w-[28px] h-[2px] md:h-[3px] bg-white transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px] md:-translate-y-[11px]' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full right-0 w-full md:w-1/2 bg-brand p-[25px] lg:hidden">
          <nav className="flex flex-col gap-4 border-y border-white/30 py-4">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-white font-[MaaxBold] text-[28px] md:text-[40px]"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
