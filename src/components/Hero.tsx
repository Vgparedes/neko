import { hero } from "../contenido";
import { Ruido } from "./Detalles";
import { ColumnaVertical, FondoSello, Sello } from "./Identidad";
import { Composicion } from "./Maquetas";
import { BotonesHero, Etiqueta, Franja } from "./Variantes";

/** Portada: título enorme a la izquierda, remera y taza a la derecha y tres datos abajo. */
export function Hero() {
  const [antes, resaltada] = hero.titulo;
  return (
    <section id="inicio" className="oscuro flex min-h-svh flex-col overflow-hidden">
      {/* resplandor del color de acento detrás de la remera */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 aspect-square w-[min(1100px,140vw)] rounded-full opacity-[.16] blur-3xl max-[1000px]:top-[48%] max-[1000px]:left-1/2 max-[1000px]:-translate-x-1/2 min-[1001px]:top-[8%] min-[1001px]:right-[-18%]"
        style={{ background: "radial-gradient(closest-side, var(--acento-claro), transparent)" }}
      />
      <Ruido id="ruido-hero" />
      <FondoSello />
      <ColumnaVertical />

      <div className="ancho grid flex-1 items-center gap-x-[clamp(32px,5vw,88px)] gap-y-10 pt-(--arranque) pb-8 min-[1001px]:grid-cols-[1fr_1.08fr]">
        <div>
          <Etiqueta />
          <h1 className="mt-7 text-display">
            {antes}
            <br />
            <span className="relative inline-block">
              <span className="resaltada text-acento-claro">{resaltada}</span>
              {/* sello estampado al final de la palabra */}
              <Sello className="sello-titulo absolute -top-[.08em] -right-[.95em] size-[.78em]" />
            </span>
          </h1>
          <p className="mt-8 max-w-[34rem] text-grande text-white/78">{hero.bajada}</p>
          <BotonesHero />
        </div>

        {/* En compu la maqueta se achica según el alto de la pantalla, así la portada entra entera */}
        <div className="mx-auto w-full max-w-[min(620px,calc((100svh-300px)*1.067))] max-[1000px]:max-w-[480px]">
          <Composicion notas={hero.notas} />
        </div>
      </div>

      {/* Franja de datos (tres versiones, ver Variantes.tsx) */}
      <Franja />
    </section>
  );
}
