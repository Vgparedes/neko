import { linkWhatsapp, menu, pie, sitio, SITIO_KRSP } from "../contenido";
import { Huella, Ruido } from "./Detalles";
import { Sello } from "./Identidad";

/** Pie (provisorio, elegido "P5"): sello, llamado y botón al medio con un resplandor terracota detrás;
 *  abajo, un renglón con logo, links y redes, y la firma de KRSp. */
export function Pie() {
  const base = import.meta.env.BASE_URL;
  return (
    <footer className="oscuro relative isolate overflow-hidden">
      <Ruido id="ruido-pie" />
      {/* resplandor terracota detrás del centro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 aspect-square w-[min(900px,130vw)] -translate-x-1/2 -translate-y-[18%] rounded-full opacity-[.2] blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--acento-claro), transparent)" }}
      />

      <div className="ancho pt-[clamp(64px,7vw,104px)] pb-6">
        <div className="grid justify-items-center text-center">
          <Sello className="size-14 -rotate-6" />
          <h2 className="mt-6 text-[clamp(1.9rem,3.6vw,3rem)] leading-tight font-medium tracking-[-.04em]">{pie.titulo}</h2>
          <p className="mt-2 max-w-[34rem] text-white/70">{pie.bajada}</p>
          <a
            href={linkWhatsapp("¡Hola Neko! Tengo una idea para estampar.")}
            target="_blank"
            rel="noopener"
            className="group bt-patita mt-7 inline-flex min-h-[50px] items-center gap-3 rounded-xl pr-[23px] pl-[19px] font-medium text-negro transition-transform duration-300 ease-krsp hover:-translate-y-0.5"
          >
            <Huella className="size-[31px] text-acento transition-transform duration-300 ease-krsp group-hover:-rotate-12" />
            {pie.boton}
          </a>
        </div>

        {/* renglón ordenado: logo, links y redes */}
        <div className="mt-[clamp(48px,6vw,80px)] flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/12 pt-6">
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2.5">
            <Sello className="size-8 -rotate-6" />
            <span className="text-[1.4rem] leading-none font-medium tracking-[-.05em]">neko</span>
          </a>
          <nav aria-label="Secciones" className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {menu.map((m) => (
              <a key={m.href} href={m.href} className="inline-flex min-h-11 items-center text-white/75 hover:text-white">{m.texto}</a>
            ))}
          </nav>
          <span className="inline-flex items-center gap-5">
            <a href={pie.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-white/75 underline underline-offset-4 hover:text-white">Instagram</a>
            <a href={linkWhatsapp("¡Hola Neko!")} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-white/75 underline underline-offset-4 hover:text-white">WhatsApp</a>
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[.95rem] text-white/60">
          <span>© {new Date().getFullYear()} {sitio.nombre} · Estampados a pedido en CABA y Avellaneda</span>
          <span className="inline-flex items-center gap-3">
            Página creada por
            {/* es link solo cuando KRSp tenga página (SITIO_KRSP en contenido.ts); un link sin dirección baja el SEO */}
            {SITIO_KRSP ? (
              <a href={SITIO_KRSP} target="_blank" rel="noopener" aria-label="KRSp" className="inline-flex min-h-11 items-center">
                <img src={`${base}img/logos/logo-krsp.png`} alt="KRSp" width={113} height={24} loading="lazy" className="h-6 w-auto" />
              </a>
            ) : (
              <img src={`${base}img/logos/logo-krsp.png`} alt="KRSp" width={113} height={24} loading="lazy" className="h-6 w-auto" />
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}
