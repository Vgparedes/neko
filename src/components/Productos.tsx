import { useState } from "react";
import { categorias, productos, textosProductos, type Categoria } from "../contenido";
import { Rombo } from "./Detalles";
import { MaquetaProducto } from "./Producto";

/** Catálogo: filtros por categoría y tarjetas. "Personalizar" lleva al personalizador con ese producto. */
export function Productos({ alElegir }: { alElegir: (id: string) => void }) {
  const [filtro, setFiltro] = useState<Categoria | "todo">("todo");
  const lista = filtro === "todo" ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <section id="productos" className="sec-pad bg-crema">
      <div className="ancho">
        <header data-reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="etiqueta-sello text-acento">{textosProductos.etiqueta}</p>
            <h2 className="mt-6 text-titulo">{textosProductos.titulo}</h2>
            <p className="mt-5 max-w-[36rem] text-grande text-tinta-suave">{textosProductos.bajada}</p>
          </div>
          {/* Filtros: el elegido va oscuro y con ✓ (no solo color) */}
          <div role="group" aria-label="Filtrar productos" className="flex flex-wrap gap-2">
            {categorias.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filtro === c.id}
                onClick={() => setFiltro(c.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-tinta/20 px-4 font-medium transition-colors hover:border-tinta aria-pressed:border-negro aria-pressed:bg-negro aria-pressed:text-crema aria-pressed:after:content-['✓']"
              >
                {c.nombre}
              </button>
            ))}
          </div>
        </header>

        <ul className="mt-12 grid gap-5 min-[640px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {lista.map((p) => (
            <li key={p.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-tinta/12 bg-papel transition-[transform,box-shadow] duration-300 ease-krsp hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(22,20,18,.45)]">
              <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_50%_40%,#f3eee5,#e4ddd0)]">
                <MaquetaProducto producto={p} className="absolute inset-0 m-auto h-[82%] w-[82%] drop-shadow-[0_14px_16px_rgba(0,0,0,.18)] transition-transform duration-500 ease-krsp group-hover:scale-[1.04]" />
                {p.pack && (
                  <span className="absolute top-4 left-4 rounded-lg bg-negro px-2.5 py-1 font-mono text-etiqueta text-crema">× {p.pack}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-sub">{p.nombre}</h3>
                <p className="mt-2 text-tinta-suave">{p.bajada}</p>
                {/* colores escritos (las bolitas solo acompañan) */}
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[.95rem]">
                  {p.colores.map((c, i) => (
                    <span key={c.nombre} className="inline-flex items-center gap-1.5">
                      {i > 0 && <Rombo className="mr-1.5 size-1.5 bg-acento" />}
                      <span aria-hidden="true" className="size-3.5 rounded-full border border-tinta/30" style={{ background: c.hex }} />
                      {c.nombre}
                    </span>
                  ))}
                </p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <span className="text-[.95rem] text-tinta-suave">{p.precio ? `$ ${p.precio.toLocaleString("es-AR")}` : "Consultá el precio"}</span>
                  {/* el botón cubre toda la tarjeta: se puede tocar en cualquier lado */}
                  <button
                    type="button"
                    onClick={() => alElegir(p.id)}
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-acento underline decoration-acento/40 underline-offset-[6px] after:absolute after:inset-0 group-hover:decoration-acento"
                  >
                    Personalizar<span className="sr-only"> {p.nombre}</span> <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
