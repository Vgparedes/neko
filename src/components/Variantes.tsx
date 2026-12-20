import { hero, linkWhatsapp } from "../contenido";
import { Huella } from "./Detalles";
import { Sello } from "./Identidad";

/* ======================================================================
   Detalles de la portada (elegida la V4 · Sello suave): etiqueta, botones y
   la cinta que corre abajo.
   El botón principal es crema tostado con una patita terracota y forma redondeadita
   con degradé (ver .bt-patita en base.css). Al pasar el mouse aparecen huellitas.
   ====================================================================== */

/** Etiqueta de arriba del título: marco doble suave */
export function Etiqueta() {
  return (
    <p className="etiqueta-sello text-acento-claro">
      {hero.etiqueta}
    </p>
  );
}

/** El botón principal. `grande` es el de la portada (con huellitas al pasar el mouse); el chico, el del header. */
function BotonLleno({ href, texto, grande = false, extra = {} }: {
  href: string;
  texto: string;
  grande?: boolean;
  extra?: React.AnchorHTMLAttributes<HTMLAnchorElement>;
}) {
  return (
    <a
      href={href}
      {...extra}
      className={`group bt-patita inline-flex items-center justify-center gap-3 rounded-xl font-medium text-negro transition-transform duration-300 ease-krsp hover:-translate-y-0.5
        ${grande ? "min-h-[50px] pr-[23px] pl-[19px] text-[1rem]" : "min-h-11 pr-5 pl-4 max-[1000px]:mt-7 max-[1000px]:min-h-12 max-[1000px]:text-lg max-[1000px]:tracking-normal"}`}
    >
      <Huella className={`${grande ? "size-[31px]" : "size-6"} text-acento transition-transform duration-300 ease-krsp group-hover:-rotate-12`} />
      {texto}
      {grande && (
        <span aria-hidden="true" className="flex items-center gap-1 text-acento">
          {[0, 1, 2].map((i) => (
            <Huella key={i} className={`size-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${i % 2 ? "-translate-y-1 rotate-[80deg]" : "translate-y-1 rotate-[100deg]"}`} style={{ transitionDelay: `${i * 120}ms` }} />
          ))}
        </span>
      )}
    </a>
  );
}

/** Botón de pedido del header (en compu arriba a la derecha; en celu, al final del menú) */
export function BotonHeader({ alTocar }: { alTocar: () => void }) {
  return (
    <BotonLleno href={linkWhatsapp("¡Hola Neko! Quiero hacer un pedido.")} texto="Pedí por WhatsApp" extra={{ target: "_blank", rel: "noopener", onClick: alTocar }} />
  );
}

/** Botones de la portada: el principal lleno y el secundario como link subrayado */
export function BotonesHero() {
  const p = hero.botonPrincipal;
  const s = hero.botonSecundario;
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
      <BotonLleno href={p.href} texto={p.texto} grande />
      <a href={s.href} className="inline-flex min-h-11 items-center font-medium text-white/85 underline decoration-white/35 underline-offset-[6px] hover:text-white hover:decoration-acento-claro">
        {s.texto}
      </a>
    </div>
  );
}

/** Franja de abajo: una cinta que corre con los tres datos y un solo sello por vuelta.
 *  Con "reducir movimiento" queda quieta. */
export function Franja() {
  return (
    <div className="overflow-hidden border-t border-white/10 py-5 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
      <ul className="flex w-max animate-[cinta_40s_linear_infinite] items-center">
        {/* dos copias iguales: cuando la primera sale, la segunda ocupa su lugar sin salto */}
        {[0, 1].map((copia) => (
          <li key={copia} aria-hidden={copia === 1 ? true : undefined} className="flex shrink-0 items-center">
            {[...hero.datos, ...hero.datos].map((d, i) => (
              <span key={i} className="flex shrink-0 items-center gap-6 pr-6 text-[1.0625rem] whitespace-nowrap">
                <span><span className="font-medium">{d.titulo}</span> <span className="text-white/60">{d.texto}</span></span>
                {i === hero.datos.length * 2 - 1
                  ? <Sello className="size-7 -rotate-6" />
                  : <span aria-hidden="true" className="size-2.5 shrink-0 rotate-45 bg-acento-claro" />}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
