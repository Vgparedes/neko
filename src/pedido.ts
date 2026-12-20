import { useEffect, useState } from "react";
import { linkWhatsapp, productos } from "./contenido";
import { unidades } from "./components/Producto";

/** Un renglón del pedido. La imagen (src) vive solo en memoria: no se guarda ni se sube. */
export type Item = {
  id: string;
  productoId: string;
  color: string;
  talle?: string;
  lado?: "frente" | "espalda";
  cantidad: number;
  archivo?: string; // nombre del archivo del diseño (o "Diseño de Neko: …")
  deNeko?: boolean; // el diseño es uno de los de Neko: no hace falta mandarlo
  aMedida?: boolean; // diseño a medida: lo diseña Neko a partir de la idea
  estilo?: string; // ubicación elegida (ej: "Logo en el pecho")
  nota?: string;
  src?: string;
};

const CLAVE = "neko-pedido";

/** El pedido se recuerda en este navegador (sin las imágenes), por si la persona vuelve más tarde. */
export function usePedido() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) setItems(JSON.parse(guardado));
    } catch { /* sin almacenamiento (modo privado): el pedido vive mientras la página esté abierta */ }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items.map(({ src: _src, ...resto }) => resto)));
    } catch { /* idem */ }
  }, [items]);

  return {
    items,
    agregar: (item: Omit<Item, "id">) => setItems((a) => [...a, { ...item, id: `${Date.now()}-${a.length}` }]),
    quitar: (id: string) => setItems((a) => a.filter((i) => i.id !== id)),
    vaciar: () => setItems([]),
  };
}

/** Texto de un renglón: "Remera de mujer · Negra · talle M · espalda · 2 unidades" */
export function describir(i: Item) {
  const p = productos.find((x) => x.id === i.productoId);
  if (!p) return "";
  const partes = [p.nombre, i.color];
  if (i.talle) partes.push(`talle ${i.talle}`);
  if (p.dosLados && i.lado) partes.push(i.lado === "frente" ? "estampa adelante" : "estampa en la espalda");
  partes.push(unidades(p, i.cantidad));
  return partes.join(" · ");
}

/** Arma el mensaje de WhatsApp con todo el pedido */
export function linkPedido(items: Item[]) {
  const renglones = items.map((i, n) => {
    let r = `${n + 1}. ${describir(i)}`;
    r += i.archivo
      ? `\n   Diseño: ${i.archivo.replace("Diseño de Neko: ", "de Neko, ").replace("Diseño a medida: ", "a medida. Idea: ")}`
      : "\n   Diseño: lo charlamos";
    if (i.estilo) r += `\n   Ubicación: ${i.estilo}`;
    if (i.nota) r += `\n   Nota: ${i.nota}`;
    return r;
  });
  const conDiseno = items.some((i) => i.archivo && !i.deNeko && !i.aMedida);
  const mensaje = [
    "¡Hola Neko! Quiero hacer este pedido:",
    "",
    ...renglones,
    "",
    conDiseno ? "Ahora te mando los diseños por acá." : "",
  ].join("\n").trim();
  return linkWhatsapp(mensaje);
}
