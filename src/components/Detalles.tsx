/** Piezas chicas que se usan en varias secciones. */

/** Logo provisorio: huella de gato. Toma el color del texto (currentColor). */
export function Huella({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} style={style} fill="currentColor">
      <path d="M16 14.6c3.9 0 7.6 3.6 7.6 7.2 0 2.6-2 3.9-4.2 3.9-1.4 0-2.2-.6-3.4-.6s-2 .6-3.4.6c-2.2 0-4.2-1.3-4.2-3.9 0-3.6 3.7-7.2 7.6-7.2Z" />
      <ellipse cx="7.6" cy="13.2" rx="2.5" ry="3.2" transform="rotate(-22 7.6 13.2)" />
      <ellipse cx="12.6" cy="8.4" rx="2.6" ry="3.4" transform="rotate(-8 12.6 8.4)" />
      <ellipse cx="19.4" cy="8.4" rx="2.6" ry="3.4" transform="rotate(8 19.4 8.4)" />
      <ellipse cx="24.4" cy="13.2" rx="2.5" ry="3.2" transform="rotate(22 24.4 13.2)" />
    </svg>
  );
}

/** Flecha de los botones (se mueve al pasar el mouse, ver .boton en base.css) */
export function Flecha() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

/** Textura de grano sobre los fondos negros */
export function Ruido({ id }: { id: string }) {
  return (
    <div className="ruido" aria-hidden="true">
      <svg className="size-full">
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </div>
  );
}

/** Rombo: el signo de la marca (separadores, viñetas, la cinta de abajo). El color va en className (bg-…). */
export function Rombo({ className = "size-2.5 bg-acento-claro" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block shrink-0 rotate-45 ${className}`} />;
}
