import { useId } from "react";
import { Sello } from "./Identidad";

/* Maquetas dibujadas de remera y taza (mientras no haya fotos reales).
   Los diseños estampados toman el color de acento, así se ven con cualquier paleta. */

/** Color de lo "negro" de los diseños: en telas oscuras pasa a crema (lo define Estampado con --tinta-estampa) */
const TINTA = "var(--tinta-estampa, #161412)";

/** Recuadro para el diseño a medida (todavía no existe: lo diseña Neko). Mide `w x h`. */
export function DisenoAMedida({ w = 120, h = 130 }: { w?: number; h?: number }) {
  return (
    <g style={{ color: TINTA }}>
      <rect x="3" y="3" width={w - 6} height={h - 6} rx="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="7 6" />
      <g transform={`translate(${w / 2 - 12} ${h / 2 - 34})`} fill="none" stroke="var(--acento)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3l5 5L9 20H4v-5L16 3Z" /><path d="M13 6l5 5" />
      </g>
      <text x={w / 2} y={h / 2 + 8} textAnchor="middle" fill="currentColor" fontFamily="Chivo, Arial, sans-serif" fontWeight="600" fontSize="11" letterSpacing="2">TU DISEÑO</text>
      <text x={w / 2} y={h / 2 + 24} textAnchor="middle" fill="currentColor" fontFamily="Chivo, Arial, sans-serif" fontWeight="600" fontSize="11" letterSpacing="2">A MEDIDA</text>
    </g>
  );
}

/** Diseño de ejemplo para la remera: sol a rayas con un gato sentado adelante. Mide 120 x 130. */
export function DisenoGato() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <clipPath id={`sol-${id}`}><circle cx="60" cy="56" r="50" /></clipPath>
      </defs>
      <circle cx="60" cy="56" r="50" fill="var(--acento)" />
      {/* rayas del sol que se va */}
      <g clipPath={`url(#sol-${id})`} fill="#f5f2ec">
        <rect x="0" y="62" width="120" height="5" />
        <rect x="0" y="74" width="120" height="6" />
        <rect x="0" y="87" width="120" height="7" />
        <rect x="0" y="100" width="120" height="9" />
      </g>
      {/* gato sentado de espaldas */}
      <path
        style={{ fill: TINTA }}
        d="M60 40c-3 0-5 1-6.5 2.5L49 36l-.6 10.5C45 50 43.5 55 43.5 61c0 8 3 14 6 19-5 3-8 8-8 14 0 4 3 6 7 6h24c4 0 7-2 7-6 0-6-3-11-8-14 3-5 6-11 6-19 0-6-1.5-11-4.9-14.5L71 36l-4.5 6.5C65 41 63 40 60 40Z"
      />
      <path fill="none" style={{ stroke: TINTA }} strokeWidth="4" strokeLinecap="round" d="M78 98c10 0 14-6 12-13" />
      <text x="60" y="124" textAnchor="middle" style={{ fill: TINTA }} fontFamily="Chivo, Arial, sans-serif" fontWeight="500" fontSize="13" letterSpacing="5">NEKO</text>
    </g>
  );
}

/** Diseño de ejemplo para la taza: huella grande y "buen día". Mide 90 x 90. */
export function DisenoTaza() {
  return (
    <g>
      <g fill="var(--acento)" transform="translate(21 0) scale(1.5)">
        <path d="M16 14.6c3.9 0 7.6 3.6 7.6 7.2 0 2.6-2 3.9-4.2 3.9-1.4 0-2.2-.6-3.4-.6s-2 .6-3.4.6c-2.2 0-4.2-1.3-4.2-3.9 0-3.6 3.7-7.2 7.6-7.2Z" />
        <ellipse cx="7.6" cy="13.2" rx="2.5" ry="3.2" transform="rotate(-22 7.6 13.2)" />
        <ellipse cx="12.6" cy="8.4" rx="2.6" ry="3.4" transform="rotate(-8 12.6 8.4)" />
        <ellipse cx="19.4" cy="8.4" rx="2.6" ry="3.4" transform="rotate(8 19.4 8.4)" />
        <ellipse cx="24.4" cy="13.2" rx="2.5" ry="3.2" transform="rotate(22 24.4 13.2)" />
      </g>
      <text x="45" y="76" textAnchor="middle" style={{ fill: TINTA }} fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="22">buen día</text>
    </g>
  );
}

/* ---------- Colores: aclarar u oscurecer un color de tela o cerámica ---------- */
const aRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mezcla un color con otro (t = 0 queda igual, t = 1 queda el otro) */
export const mezclar = (a: string, b: string, t: number) =>
  "#" + aRgb(a).map((v, i) => Math.round(v + (aRgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
/** true si el color es claro (para elegir cómo se "mete" el estampado) */
export const esClaro = (h: string) => {
  const [r, g, b] = aRgb(h);
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
};

/** Cómo va el estampado: imagen (si no hay, se usa el diseño de ejemplo), tamaño (1 = ocupa el área),
 *  corrimiento vertical (alto) y horizontal (x) en px. */
export type Estampa = { src?: string; escala: number; alto: number; x?: number; vuelta?: boolean };

/** Dibuja en un área de estampado la imagen (o el diseño de ejemplo, que mide `ejemploMedida`),
 *  con el tamaño y la posición de `estampa`. */
function Estampado({ x, y, w, h, estampa, ejemplo, ejemploMedida = [120, 130], claro = true }: {
  x: number; y: number; w: number; h: number;
  estampa?: Estampa; ejemplo: React.ReactNode; ejemploMedida?: [number, number]; claro?: boolean;
}) {
  // En telas claras el estampado se "mete" con multiply; en oscuras va normal (si no, desaparece)
  const mezcla = { mixBlendMode: claro ? "multiply" : "normal", ...(claro ? {} : { "--tinta-estampa": "#f5f2ec" }) } as React.CSSProperties;
  const e = estampa ?? { escala: 1, alto: 0 };
  const ew = w * e.escala;
  const eh = h * e.escala;
  const ex = x + (w - ew) / 2 + (e.x ?? 0);
  const ey = y + e.alto;
  const una = (dx: number) =>
    e.src ? (
      <image key={dx} href={e.src} x={ex + dx} y={ey} width={ew} height={eh} preserveAspectRatio="xMidYMin meet" style={mezcla} />
    ) : (
      <svg key={dx} x={ex + dx} y={ey} width={ew} height={eh} viewBox={`0 0 ${ejemploMedida[0]} ${ejemploMedida[1]}`} overflow="visible" style={mezcla}>
        {ejemplo}
      </svg>
    );
  // "Toda la vuelta": el diseño se repite a los costados y el borde de la taza lo corta, como si siguiera por detrás
  if (e.vuelta) {
    const paso = ew * 1.08;
    return <g>{[-paso, 0, paso].map(una)}</g>;
  }
  return una(0);
}

/** Remera de frente o de espalda, en cualquier color. Mide 400 x 430. */
export function Remera({ color = "#f4f2ec", lado = "frente", estampa, ejemplo = <DisenoGato /> }: {
  color?: string; lado?: "frente" | "espalda"; estampa?: Estampa; ejemplo?: React.ReactNode;
}) {
  const id = useId().replace(/:/g, "");
  const claro = esClaro(color);
  // De espalda el escote casi no baja
  const escote = lado === "frente" ? "Q200 76 248 28" : "Q200 44 248 28";
  const cuerpo = `M152 28${escote}L300 46C322 54 340 70 352 88L386 140Q370 158 338 170L310 128C306 200 308 330 312 404Q200 420 88 404C92 330 94 200 90 128L62 170Q30 158 14 140L48 88C60 70 78 54 100 46Z`;
  const linea = claro ? "#000" : "#fff";
  return (
    <g>
      <defs>
        <linearGradient id={`tela-${id}`} x1="0" y1="0" x2=".35" y2="1">
          {/* en telas oscuras casi sin brillo arriba: si no, la negra se ve gris */}
          <stop offset="0" stopColor={mezclar(color, "#ffffff", claro ? 0.4 : 0.02)} />
          <stop offset="1" stopColor={mezclar(color, "#000000", claro ? 0.11 : 0.45)} />
        </linearGradient>
        {/* sombra en los costados para que se vea con volumen */}
        <linearGradient id={`costados-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".22" stopColor="#000" stopOpacity="0" />
          <stop offset=".78" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".26" />
        </linearGradient>
        <clipPath id={`recorte-${id}`}><path d={cuerpo} /></clipPath>
      </defs>
      <path d={cuerpo} fill={`url(#tela-${id})`} />
      <g clipPath={`url(#recorte-${id})`}>
        <path d={cuerpo} fill={`url(#costados-${id})`} />
        {/* pliegues suaves */}
        <g fill="none" stroke={linea} strokeLinecap="round" opacity={claro ? 1 : 0.4}>
          <path d="M120 150c10 60 6 150-4 240" strokeOpacity=".05" strokeWidth="18" />
          <path d="M282 160c-8 70-4 150 6 230" strokeOpacity=".06" strokeWidth="16" />
          <path d="M150 360c30 14 70 16 104 4" strokeOpacity=".05" strokeWidth="10" />
        </g>
        {/* costuras de las mangas y el ruedo */}
        <g fill="none" stroke={linea} strokeOpacity={claro ? 0.16 : 0.08} strokeWidth="1.4">
          <path d="M100 46C94 80 92 104 90 128" />
          <path d="M300 46C306 80 308 104 310 128" />
          <path d="M70 160Q40 150 22 134" strokeDasharray="3 3" />
          <path d="M330 160Q360 150 378 134" strokeDasharray="3 3" />
          <path d="M92 394Q200 410 308 394" strokeDasharray="3 3" />
        </g>
        {/* estampado: en la espalda va un poco más arriba */}
        <g opacity=".96">
          <Estampado x={140} y={lado === "frente" ? 112 : 84} w={120} h={130} estampa={estampa} ejemplo={ejemplo} claro={claro} />
        </g>
      </g>
      {/* filo de luz en el borde: en telas oscuras separa la remera del fondo */}
      {!claro && <path d={cuerpo} fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1.4" />}
      {/* cuello acanalado */}
      <path d={`M152 28${escote}`} fill="none" stroke={mezclar(color, "#000000", claro ? 0.16 : 0.3)} strokeWidth="10" strokeLinecap="round" />
    </g>
  );
}

/** Tipos de taza: cerámica recta, con asa de corazón, con interior de color, o de plástico para chicos */
export type TipoTaza = "recta" | "corazon" | "interior" | "plastico";

/** Taza con asa a la derecha. Mide 260 x 220. */
export function Taza({ tipo = "recta", cuerpo = "#f4f2ec", interior, estampa, ejemplo = <DisenoTaza /> }: {
  tipo?: TipoTaza; cuerpo?: string; interior?: string; estampa?: Estampa; ejemplo?: React.ReactNode;
}) {
  const id = useId().replace(/:/g, "");
  const forma = tipo === "plastico" ? "M46 46L54 176Q56 196 76 196H160Q180 196 182 176L190 46Z" : "M40 46V170Q40 196 66 196H170Q196 196 196 170V46Z";
  const asa = tipo === "corazon" ? "M192 84C214 56 252 70 240 104C232 126 210 142 192 156" : "M194 76C246 74 250 160 194 158";
  const adentro = interior ?? mezclar(cuerpo, "#000000", 0.42);
  return (
    <g>
      <defs>
        <linearGradient id={`ceramica-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={mezclar(cuerpo, "#000000", 0.2)} />
          <stop offset=".28" stopColor={mezclar(cuerpo, "#ffffff", 0.5)} />
          <stop offset=".62" stopColor={mezclar(cuerpo, "#000000", 0.04)} />
          <stop offset="1" stopColor={mezclar(cuerpo, "#000000", 0.27)} />
        </linearGradient>
        <clipPath id={`taza-${id}`}><path d={forma} /></clipPath>
      </defs>
      {/* asa (en la de interior de color, también del color de adentro) */}
      <path d={asa} fill="none" stroke={tipo === "interior" ? adentro : mezclar(cuerpo, "#000000", 0.12)} strokeWidth="20" strokeLinecap="round" />
      <path d={asa} fill="none" stroke="#000" strokeOpacity=".12" strokeWidth="2" transform="translate(4 0)" />
      <path d={forma} fill={`url(#ceramica-${id})`} />
      {/* estampado: un poco angosto a los costados para que parezca que sigue la curva */}
      <g clipPath={`url(#taza-${id})`}>
        <g transform="translate(118 0) scale(.92 1) translate(-118 0)">
          <Estampado x={73} y={78} w={90} h={96} estampa={estampa} ejemplo={ejemplo} ejemploMedida={[90, 90]} claro={esClaro(cuerpo)} />
        </g>
      </g>
      {/* boca */}
      <ellipse cx="118" cy="46" rx={tipo === "plastico" ? 72 : 78} ry="14" fill={mezclar(cuerpo, "#ffffff", 0.35)} />
      <ellipse cx="118" cy="48" rx={tipo === "plastico" ? 64 : 70} ry="10" fill={adentro} />
      <ellipse cx="118" cy="51" rx={tipo === "plastico" ? 56 : 62} ry="7" fill={mezclar(adentro, "#000000", 0.22)} />
      {/* cucharita en la de interior de color */}
      {tipo === "interior" && (
        <g>
          <path d="M150 50L190 -14" stroke={adentro} strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="194" cy="-22" rx="9" ry="13" transform="rotate(32 194 -22)" fill={adentro} />
        </g>
      )}
    </g>
  );
}

/** Bolsa tote con tiras. Mide 400 x 430. */
export function Bolsa({ color = "#ebe1cd", estampa, ejemplo = <DisenoGato /> }: { color?: string; estampa?: Estampa; ejemplo?: React.ReactNode }) {
  const id = useId().replace(/:/g, "");
  const claro = esClaro(color);
  const tira = mezclar(color, "#000000", claro ? 0.12 : 0.2);
  return (
    <g>
      <defs>
        <linearGradient id={`lona-${id}`} x1="0" y1="0" x2=".3" y2="1">
          <stop offset="0" stopColor={mezclar(color, "#ffffff", claro ? 0.3 : 0.08)} />
          <stop offset="1" stopColor={mezclar(color, "#000000", claro ? 0.12 : 0.25)} />
        </linearGradient>
        <clipPath id={`bolsa-${id}`}><path d="M84 150H316L330 420H70Z" /></clipPath>
      </defs>
      {/* tiras */}
      <path d="M140 156C140 40 260 40 260 156" fill="none" stroke={tira} strokeWidth="16" strokeLinecap="round" />
      <path d="M140 156C140 40 260 40 260 156" fill="none" stroke="#000" strokeOpacity=".14" strokeWidth="1.2" strokeDasharray="3 4" />
      <path d="M84 150H316L330 420H70Z" fill={`url(#lona-${id})`} />
      <g clipPath={`url(#bolsa-${id})`}>
        <path d="M84 150H316L330 420H70Z" fill="none" stroke={claro ? "#000" : "#fff"} strokeOpacity=".14" strokeWidth="2" strokeDasharray="3 4" transform="translate(0 8) scale(1 .97)" />
        <path d="M110 170c8 90 2 180-8 250" stroke="#000" strokeOpacity=".05" strokeWidth="16" fill="none" />
        <Estampado x={140} y={210} w={120} h={130} estampa={estampa} ejemplo={ejemplo} claro={claro} />
      </g>
      {/* dobladillo de arriba */}
      <path d="M84 150H316" stroke={tira} strokeWidth="8" />
    </g>
  );
}

/** Base A4 imantada o de metal, con la foto ocupando toda la hoja. Mide 400 x 430. */
export function Base({ material = "iman", estampa, ejemplo = <DisenoGato /> }: { material?: "iman" | "metal"; estampa?: Estampa; ejemplo?: React.ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g transform="rotate(-3 200 215)">
      <defs>
        <linearGradient id={`metal-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9e9e7" />
          <stop offset=".5" stopColor="#b9bab8" />
          <stop offset="1" stopColor="#dededc" />
        </linearGradient>
        <clipPath id={`hoja-${id}`}><rect x="105" y="70" width="190" height="270" rx="4" /></clipPath>
      </defs>
      {/* canto: oscuro si es imán, plateado si es metal */}
      <rect x="99" y="64" width="206" height="286" rx="8" fill={material === "metal" ? `url(#metal-${id})` : "#2a2623"} />
      <rect x="105" y="70" width="190" height="270" rx="4" fill="#fbf9f5" />
      <g clipPath={`url(#hoja-${id})`}>
        <Estampado x={115} y={100} w={170} h={184} estampa={estampa} ejemplo={ejemplo} />
      </g>
    </g>
  );
}

/** Portada: remera grande, taza adelante y notas tipo plano técnico (solo en pantallas grandes). */
export function Composicion({ notas }: { notas: { titulo: string; texto: string }[] }) {
  const id = useId().replace(/:/g, "");
  const [dtf, algodon, sublimacion] = notas;
  return (
    <svg viewBox="0 0 640 600" className="h-auto w-full overflow-visible" role="img" aria-label="Remera blanca y taza estampadas con diseños de ejemplo">
      <defs>
        <filter id={`sombra-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity=".45" />
        </filter>
        <filter id={`piso-${id}`}><feGaussianBlur stdDeviation="8" /></filter>
      </defs>

      <g filter={`url(#sombra-${id})`} transform="translate(40 20) scale(1.25)"><Remera /></g>
      <ellipse cx="500" cy="548" rx="104" ry="12" fill="#000" opacity=".5" filter={`url(#piso-${id})`} />
      <g filter={`url(#sombra-${id})`} transform="translate(382 332)"><Taza /></g>

      {/* sello chiquito sobre el pecho de la remera, como firma */}
      <g><svg x="356" y="318" width="40" height="40" viewBox="0 0 64 64" overflow="visible"><g transform="rotate(-10 32 32)"><Sello /></g></svg></g>

      {/* Notas: línea fina + punto, como un plano. En pantallas chicas no entran (la letra quedaría
          por debajo de 14 px) y se esconden: los mismos datos están en la franja de abajo. */}
      <g className="max-[1279px]:hidden" fontFamily="'JetBrains Mono', monospace">
        <g fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1">
          <path d="M338 196L420 52H436" />
          <path d="M118 196L90 104H70" />
          <path d="M486 424L460 352" />
        </g>
        <g fill="var(--acento-claro)" stroke="#0e0d0c" strokeWidth="3">
          <circle cx="338" cy="196" r="5" />
          <circle cx="118" cy="196" r="5" />
          <circle cx="486" cy="424" r="5" />
        </g>
        <g fill="#fff" fontSize="17" letterSpacing="1.2">
          <text x="442" y="48">{dtf.titulo.toUpperCase()}</text>
          <text x="0" y="60">{algodon.titulo.toUpperCase()}</text>
          <text x="446" y="312">{sublimacion.titulo.toUpperCase()}</text>
        </g>
        <g fill="#fff" fillOpacity=".7" fontFamily="Chivo, Arial, sans-serif" fontSize="18">
          <text x="442" y="74">{dtf.texto}</text>
          <text x="0" y="86">{algodon.texto}</text>
          <text x="446" y="338">{sublimacion.texto}</text>
        </g>
      </g>
    </svg>
  );
}
