import { pasos } from "../contenido";
import { Rombo } from "./Detalles";

/** Cuatro pasos unidos por una línea con rombos, y abajo los lugares de retiro y envío. */
export function ComoFunciona() {
  return (
    <section id="como-funciona" className="sec-pad bg-crema">
      <div className="ancho">
        <header data-reveal className="max-w-[46rem]">
          <p className="etiqueta-sello text-acento">{pasos.etiqueta}</p>
          <h2 className="mt-6 text-titulo">{pasos.titulo}</h2>
        </header>

        <ol className="mt-14 grid gap-y-10 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {pasos.lista.map((s, i) => (
            <li key={s.titulo} data-reveal className="relative pr-6">
              {/* línea con rombo arriba de cada paso: juntas arman una sola línea */}
              <div aria-hidden="true" className="mb-6 flex items-center">
                <Rombo className="size-3 bg-acento" />
                <span className="h-px flex-1 bg-tinta/25" />
              </div>
              <span className="font-mono text-etiqueta text-acento">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-sub">{s.titulo}</h3>
              <p className="mt-3 max-w-[26rem] text-tinta-suave">{s.texto}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-16 grid overflow-hidden rounded-2xl bg-negro text-white min-[800px]:grid-cols-3">
          {pasos.entrega.map((e) => (
            <div key={e.titulo} className="flex gap-4 p-7 max-[799px]:[&+&]:border-t min-[800px]:[&+&]:border-l border-white/12">
              <Rombo className="mt-2.5 size-2.5 bg-acento-claro" />
              <div>
                <p className="font-medium">{e.titulo}</p>
                <p className="text-white/65">{e.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
