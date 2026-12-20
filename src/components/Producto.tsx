import type { Color, Producto } from "../contenido";
import { Base, Bolsa, DisenoAMedida, DisenoGato, DisenoTaza, Remera, Taza, type Estampa } from "./Maquetas";

/** Dibuja la maqueta de un producto en el color elegido, con la imagen subida o el diseño de ejemplo. */
export function MaquetaProducto({ producto, color, lado = "frente", estampa, aMedida = false, className = "" }: {
  producto: Producto;
  color?: Color;
  lado?: "frente" | "espalda";
  estampa?: Estampa;
  /** Diseño a medida: en vez del ejemplo se ve un recuadro "tu diseño a medida" */
  aMedida?: boolean;
  className?: string;
}) {
  const c = color ?? producto.colores[0];
  const etiqueta = `${producto.nombre}, ${c.nombre.toLowerCase()}${estampa?.src ? ", con el diseño elegido" : ", con un diseño de ejemplo"}`;
  if (producto.maqueta === "taza") {
    return (
      <svg viewBox="-10 -44 290 266" className={className} role="img" aria-label={etiqueta}>
        <Taza tipo={producto.tipoTaza} cuerpo={c.hex} interior={c.interior} asaIzquierda={lado === "espalda"} estampa={estampa} ejemplo={aMedida ? <DisenoAMedida w={90} h={90} /> : <DisenoTaza />} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 430" className={className} role="img" aria-label={etiqueta}>
      {producto.maqueta === "remera" && <Remera color={c.hex} lado={lado} estampa={estampa} ejemplo={aMedida ? <DisenoAMedida /> : <DisenoGato />} />}
      {producto.maqueta === "bolsa" && <Bolsa color={c.hex} estampa={estampa} ejemplo={aMedida ? <DisenoAMedida /> : <DisenoGato />} />}
      {producto.maqueta === "base" && <Base material={c.nombre === "De metal" ? "metal" : "iman"} estampa={estampa} ejemplo={aMedida ? <DisenoAMedida /> : <DisenoGato />} />}
    </svg>
  );
}

/** "Remera de hombre" → "1 unidad" / "2 packs de 6" */
export const unidades = (p: Producto, n: number) =>
  p.pack ? `${n} ${n === 1 ? "pack" : "packs"} de ${p.pack}` : `${n} ${n === 1 ? "unidad" : "unidades"}`;
