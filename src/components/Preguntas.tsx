import { preguntas } from "../contenido";

/** Preguntas frecuentes: título a la izquierda y preguntas que se abren con un rombo que gira. */
export function Preguntas() {
  return (
    <section id="preguntas" className="sec-pad border-t border-tinta/10 bg-[#ede8df]">
      <div className="ancho grid gap-10 min-[1000px]:grid-cols-[1fr_1.4fr]">
        <header data-reveal className="self-start">
          <p className="etiqueta-sello text-acento">{preguntas.etiqueta}</p>
          <h2 className="mt-6 text-titulo">{preguntas.titulo}</h2>
        </header>

        <div className="border-b border-tinta/15">
          {preguntas.lista.map((q) => (
            <details key={q.p} className="group border-t border-tinta/15">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-grande font-medium [&::-webkit-details-marker]:hidden">
                {q.p}
                {/* rombo hueco que se llena y gira al abrir (además cambia el + por −) */}
                <span aria-hidden="true" className="flex shrink-0 items-center gap-3">
                  <span className="size-3 rotate-45 border-[1.5px] border-acento transition-transform duration-300 ease-krsp group-open:rotate-[135deg] group-open:bg-acento" />
                  <span className="w-3 font-mono text-acento group-open:hidden">+</span>
                  <span className="hidden w-3 font-mono text-acento group-open:inline">−</span>
                </span>
              </summary>
              <p className="max-w-[44rem] pb-7 text-tinta-suave">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
