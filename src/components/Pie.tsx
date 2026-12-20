import { linkWhatsapp, menu, pie, sitio, SITIO_KRSP } from "../contenido";
import { Huella, Ruido } from "./Detalles";
import { Sello } from "./Identidad";

/** Pie: llamado final a WhatsApp, links, marca de agua gigante y la firma de KRSp. */
export function Pie() {
  const base = import.meta.env.BASE_URL;
  return (
    <footer className="oscuro overflow-hidden pt-[clamp(80px,10vw,150px)] pb-8">
      <Ruido id="ruido-pie" />
      <div className="ancho">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="max-w-[40rem]">
            <h2 className="text-titulo">{pie.titulo}</h2>
            <p className="mt-5 text-grande text-white/75">{pie.bajada}</p>
          </div>
          <a
            href={linkWhatsapp("¡Hola Neko! Tengo una idea para estampar.")}
            target="_blank"
            rel="noopener"
            className="group bt-patita inline-flex min-h-[50px] items-center gap-3 rounded-xl pr-[23px] pl-[19px] font-medium text-negro transition-transform duration-300 ease-krsp hover:-translate-y-0.5"
          >
            <Huella className="size-[31px] text-acento transition-transform duration-300 ease-krsp group-hover:-rotate-12" />
            {pie.boton}
          </a>
        </div>

        <div className="mt-[clamp(56px,7vw,96px)] grid gap-8 border-t border-white/12 pt-10 min-[700px]:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex items-center gap-3">
            <Sello className="size-11 -rotate-6" />
            <p className="text-white/70">Estampados a pedido.<br />CABA y Avellaneda.</p>
          </div>
          <nav aria-label="Secciones" className="grid content-start gap-1">
            {menu.map((m) => (
              <a key={m.href} href={m.href} className="inline-flex min-h-11 items-center text-white/75 hover:text-white">{m.texto}</a>
            ))}
          </nav>
          <div className="grid content-start gap-1">
            <a href={pie.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-white/75 underline underline-offset-4 hover:text-white">Instagram</a>
            <a href={linkWhatsapp("¡Hola Neko!")} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-white/75 underline underline-offset-4 hover:text-white">WhatsApp</a>
          </div>
        </div>

        {/* marca de agua: el nombre gigante, casi invisible */}
        <p aria-hidden="true" className="mt-10 overflow-hidden text-[clamp(110px,24vw,360px)] leading-[.78] font-medium tracking-[-.07em] whitespace-nowrap text-[#1c1a18] select-none">
          neko
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/12 pt-6 text-[.95rem] text-white/60">
          <span>© {new Date().getFullYear()} {sitio.nombre}</span>
          <span className="inline-flex items-center gap-3">
            Página creada por
            <a href={SITIO_KRSP || undefined} target="_blank" rel="noopener" aria-label="KRSp" className="inline-flex min-h-11 items-center">
              <img src={`${base}img/logos/logo-krsp.png`} alt="KRSp" width={113} height={24} loading="lazy" className="h-6 w-auto" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
