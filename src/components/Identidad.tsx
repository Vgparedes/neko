import { useId } from "react";
import { KANJI_PATH, KANJI_VIEWBOX } from "./Kanji";

/* ======================================================================
   Identidad de Neko: el sello japonés (hanko), que literalmente "estampa",
   con el kanji 猫 (neko, gato).
   ====================================================================== */

/** Sello cuadrado terracota con el kanji 猫 calado. Bordes apenas irregulares, como tinta. */
export function Sello({ className = "", titulo }: { className?: string; titulo?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} role={titulo ? "img" : undefined} aria-label={titulo} aria-hidden={titulo ? undefined : true}>
      <defs>
        <filter id={`tinta-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4" result="ruido" />
          <feDisplacementMap in="SourceGraphic" in2="ruido" scale="1.8" />
        </filter>
      </defs>
      <g filter={`url(#tinta-${id})`}>
        <rect x="1" y="1" width="62" height="62" rx="7" fill="var(--acento)" />
        <rect x="5.5" y="5.5" width="53" height="53" rx="4" fill="none" stroke="#f5f2ec" strokeWidth="2.2" />
        <svg x="12" y="12" width="40" height="40" viewBox={KANJI_VIEWBOX}>
          <path d={KANJI_PATH} fill="#f5f2ec" />
        </svg>
      </g>
    </svg>
  );
}

/** Kanji gigante en contorno, casi invisible, detrás de la remera */
export function FondoSello() {
  return (
    <svg viewBox={KANJI_VIEWBOX} aria-hidden="true" className="pointer-events-none absolute -z-10 h-auto w-[min(820px,62vw)] max-[1000px]:hidden min-[1001px]:top-[10%] min-[1001px]:right-[-4%]">
      <path d={KANJI_PATH} fill="none" stroke="#fff" strokeOpacity=".07" strokeWidth="4" />
    </svg>
  );
}

/** Texto vertical en el borde derecho, como las columnas de un cartel japonés */
export function ColumnaVertical() {
  return (
    <p
      aria-hidden="true"
      className="absolute top-(--arranque) right-[calc(var(--gutter)/2-10px)] font-mono text-etiqueta tracking-[.3em] text-white/45 uppercase [writing-mode:vertical-rl] max-[1279px]:hidden"
    >
      Neko — estampados a pedido — Buenos Aires
    </p>
  );
}
