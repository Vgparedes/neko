import { useEffect, useRef } from "react";
import { productos } from "../contenido";
import { describir, linkPedido, type Item } from "../pedido";
import { Huella, Rombo } from "./Detalles";
import { MaquetaProducto } from "./Producto";

/** Botón flotante "Tu pedido" (aparece cuando hay algo) y el panel con la lista y el envío por WhatsApp. */
export function Pedido({ items, quitar, vaciar }: { items: Item[]; quitar: (id: string) => void; vaciar: () => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  const total = items.length;

  // Si se vacía con el panel abierto, se cierra
  useEffect(() => { if (!total) panel.current?.close(); }, [total]);

  return (
    <>
      {total > 0 && (
        <button
          type="button"
          onClick={() => panel.current?.showModal()}
          className="group bt-patita fixed right-[max(16px,calc(var(--gutter)/2))] bottom-5 z-40 inline-flex min-h-[50px] items-center gap-2.5 rounded-xl pr-5 pl-4 font-medium text-negro shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)]"
        >
          <Huella className="size-7 text-acento" />
          Tu pedido
          <span className="grid min-w-7 place-items-center rounded-lg bg-negro px-1.5 py-0.5 font-mono text-[.875rem] text-crema">{total}</span>
        </button>
      )}

      <dialog
        ref={panel}
        aria-labelledby="pedido-titulo"
        onClick={(e) => { if (e.target === panel.current) panel.current?.close(); }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(460px,100%)] max-w-none bg-crema p-0 text-tinta backdrop:bg-negro/60 open:animate-[panel-entra_.36s_var(--ease-krsp)]"
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-tinta/12 px-6 py-5">
            <h2 id="pedido-titulo" className="text-sub">Tu pedido</h2>
            <button type="button" onClick={() => panel.current?.close()} aria-label="Cerrar" className="grid size-11 place-items-center rounded-xl text-2xl hover:bg-tinta/8">✕</button>
          </header>

          <ul className="flex-1 overflow-y-auto px-6">
            {items.map((i) => {
              const p = productos.find((x) => x.id === i.productoId);
              if (!p) return null;
              return (
                <li key={i.id} className="flex gap-4 border-b border-tinta/10 py-5">
                  <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-[#e7e0d3]">
                    <MaquetaProducto
                      producto={p}
                      color={p.colores.find((c) => c.nombre === i.color)}
                      lado={i.lado}
                      estampa={i.src ? { src: i.src, escala: 1, alto: 0 } : undefined}
                      className="h-16 w-auto"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{p.nombre}</p>
                    <p className="text-[.95rem] text-tinta-suave">{describir(i).split(" · ").slice(1).join(" · ")}</p>
                    <p className="mt-1 truncate text-[.95rem] text-tinta-suave">{i.archivo ? `Diseño: ${i.archivo}` : "Sin diseño todavía"}</p>
                    {i.nota && <p className="mt-1 text-[.95rem] text-tinta-suave">Nota: {i.nota}</p>}
                  </div>
                  <button type="button" onClick={() => quitar(i.id)} className="min-h-11 self-start text-[.95rem] text-tinta-suave underline underline-offset-4 hover:text-tinta">
                    Quitar<span className="sr-only"> {p.nombre}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <footer className="grid gap-4 border-t border-tinta/12 px-6 py-6">
            <p className="flex gap-2.5 text-[.95rem] text-tinta-suave">
              <Rombo className="mt-2 size-2 bg-acento" />
              Se abre WhatsApp con el pedido escrito. Después adjuntá ahí las imágenes de cada diseño.
            </p>
            <a
              href={linkPedido(items)}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-negro px-6 font-medium text-crema transition-transform hover:-translate-y-0.5"
            >
              Enviar pedido por WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <button type="button" onClick={vaciar} className="min-h-11 text-[.95rem] text-tinta-suave underline underline-offset-4 hover:text-tinta">
              Vaciar pedido
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
