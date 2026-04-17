import { useCounter } from '../hooks/useCounter';

function Stat({ target, suffix, label }) {
  const { ref, display } = useCounter(target, { suffix, duration: 1800 });
  return (
    <div className="text-center px-4 py-6 md:py-8">
      <span ref={ref} className="block font-[MaaxBold] text-[48px] md:text-[80px] leading-none text-white">
        {display}
      </span>
      <span className="block font-[MaaxMedium] text-[13px] md:text-[18px] text-white/70 mt-2 md:mt-3">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-black">
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
        <Stat target={80} suffix="+" label="Jahre Erfahrung" />
        <Stat target={8} suffix="" label="Archivräume" />
        <Stat target={40} suffix="" label="Laufkilometer Akten" />
        <Stat target={3} suffix="." label="Generation Familienunternehmen" />
      </div>
    </section>
  );
}
