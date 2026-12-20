import { KANJI_PATH, KANJI_VIEWBOX } from "./components/Kanji";

/* =====================================================================
   DISEÑOS DE NEKO · diseños listos para estampar que la persona elige
   en vez de subir uno propio.
   MUESTRAS: los dibujé como ejemplo. Cuando Constanza pase los suyos,
   se reemplazan acá (puede ser el SVG, o una imagen: src: "img/disenos/x.png").
   Cada uno mide 240 x 260 (la misma proporción que el área de estampado).
   ===================================================================== */

const T = "#a8401a"; // terracota
const N = "#161412"; // negro
const C = "#f5f2ec"; // crema

const svg = (contenido: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260">${contenido}</svg>`;

export type Diseno = { id: string; nombre: string; bajada: string; svg: string };

export const disenos: Diseno[] = [
  {
    id: "gato-al-sol",
    nombre: "Gato al sol",
    bajada: "Un gato mirando el atardecer.",
    svg: svg(`
      <defs><clipPath id="s"><circle cx="120" cy="112" r="100"/></clipPath></defs>
      <circle cx="120" cy="112" r="100" fill="${T}"/>
      <g clip-path="url(#s)" fill="${C}"><rect y="124" width="240" height="10"/><rect y="148" width="240" height="12"/><rect y="174" width="240" height="14"/><rect y="200" width="240" height="18"/></g>
      <path fill="${N}" d="M120 80c-6 0-10 2-13 5l-9-13-1.2 21C90 100 87 110 87 122c0 16 6 28 12 38-10 6-16 16-16 28 0 8 6 12 14 12h48c8 0 14-4 14-12 0-12-6-22-16-28 6-10 12-22 12-38 0-12-3-22-9.8-29L142 72l-9 13c-3-3-7-5-13-5Z"/>
      <path fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round" d="M156 196c20 0 28-12 24-26"/>
      <text x="120" y="250" text-anchor="middle" fill="${N}" font-family="Arial, sans-serif" font-weight="700" font-size="24" letter-spacing="10">NEKO</text>`),
  },
  {
    id: "sello",
    nombre: "Sello 猫",
    bajada: "El sello japonés con el kanji de gato.",
    svg: svg(`
      <rect x="40" y="20" width="160" height="160" rx="18" fill="${T}"/>
      <rect x="52" y="32" width="136" height="136" rx="10" fill="none" stroke="${C}" stroke-width="5"/>
      <svg x="66" y="46" width="108" height="108" viewBox="${KANJI_VIEWBOX}"><path d="${KANJI_PATH}" fill="${C}"/></svg>
      <text x="120" y="232" text-anchor="middle" fill="${N}" font-family="Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="12">NEKO</text>`),
  },
  {
    id: "buen-dia",
    nombre: "Buen día",
    bajada: "Para la taza del desayuno.",
    svg: svg(`
      <g fill="${T}" transform="translate(64 20) scale(3.5)">
        <path d="M16 14.6c3.9 0 7.6 3.6 7.6 7.2 0 2.6-2 3.9-4.2 3.9-1.4 0-2.2-.6-3.4-.6s-2 .6-3.4.6c-2.2 0-4.2-1.3-4.2-3.9 0-3.6 3.7-7.2 7.6-7.2Z"/>
        <ellipse cx="7.6" cy="13.2" rx="2.5" ry="3.2" transform="rotate(-22 7.6 13.2)"/><ellipse cx="12.6" cy="8.4" rx="2.6" ry="3.4" transform="rotate(-8 12.6 8.4)"/>
        <ellipse cx="19.4" cy="8.4" rx="2.6" ry="3.4" transform="rotate(8 19.4 8.4)"/><ellipse cx="24.4" cy="13.2" rx="2.5" ry="3.2" transform="rotate(22 24.4 13.2)"/>
      </g>
      <text x="120" y="200" text-anchor="middle" fill="${N}" font-family="Georgia, serif" font-style="italic" font-size="52">buen día</text>`),
  },
  {
    id: "mi-gato-manda",
    nombre: "Mi gato manda",
    bajada: "Para los que ya saben quién manda en casa.",
    svg: svg(`
      <path d="M58 70l14-34 18 30M150 66l18-30 14 34" fill="none" stroke="${N}" stroke-width="9" stroke-linejoin="round"/>
      <text x="120" y="124" text-anchor="middle" fill="${N}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="60" letter-spacing="-2">MI GATO</text>
      <text x="120" y="190" text-anchor="middle" fill="${T}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="66" letter-spacing="-2">MANDA</text>
      <g fill="${N}"><rect x="113" y="220" width="14" height="14" transform="rotate(45 120 227)"/><rect x="76" y="223" width="8" height="8" transform="rotate(45 80 227)"/><rect x="156" y="223" width="8" height="8" transform="rotate(45 160 227)"/></g>`),
  },
  {
    id: "club-siesta",
    nombre: "Club de la siesta",
    bajada: "Un gato hecho bollito.",
    svg: svg(`
      <defs><path id="arco" d="M30 130a90 90 0 0 1 180 0"/></defs>
      <circle cx="120" cy="130" r="104" fill="none" stroke="${N}" stroke-width="4"/>
      <circle cx="120" cy="130" r="96" fill="none" stroke="${N}" stroke-width="1.5"/>
      <text fill="${N}" font-family="Arial, sans-serif" font-weight="700" font-size="21" letter-spacing="5"><textPath href="#arco" startOffset="50%" text-anchor="middle">CLUB DE LA SIESTA</textPath></text>
      <ellipse cx="120" cy="160" rx="62" ry="36" fill="${T}"/>
      <circle cx="88" cy="146" r="26" fill="${T}"/>
      <path d="M68 128l4-20 14 14M96 122l10-16 4 20" fill="${T}"/>
      <path d="M76 148q6 5 12 0M94 148q6 5 12 0" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
      <path d="M182 168c16 4 18 24 0 26-20 2-50 0-70-4" fill="none" stroke="${T}" stroke-width="12" stroke-linecap="round"/>
      <text x="150" y="112" fill="${N}" font-family="Georgia, serif" font-style="italic" font-size="22">z z z</text>`),
  },
  {
    id: "rombos",
    nombre: "Rombos",
    bajada: "Un patrón geométrico, sobrio y para cualquier ocasión.",
    svg: svg(`
      <g fill="${N}">${[0, 1, 2, 3, 4].map((f) => [0, 1, 2, 3, 4].map((c) => {
        const t = 6 + (4 - Math.abs(f - 2) - Math.abs(c - 2)) * 4;
        const fill = f === 2 && c === 2 ? T : N;
        return `<rect x="${48 + c * 36 - t / 2}" y="${36 + f * 36 - t / 2}" width="${t}" height="${t}" fill="${fill}" transform="rotate(45 ${48 + c * 36} ${36 + f * 36})"/>`;
      }).join("")).join("")}</g>
      <text x="120" y="244" text-anchor="middle" fill="${N}" font-family="Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="12">NEKO</text>`),
  },
];

/** El diseño como imagen (para mostrarlo y para ponerlo sobre la maqueta).
 *  `oscuro`: para telas o tazas oscuras, lo negro pasa a crema (el terracota queda igual). */
export const srcDiseno = (d: Diseno, oscuro = false) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(oscuro ? d.svg.replaceAll(N, C) : d.svg)}`;
