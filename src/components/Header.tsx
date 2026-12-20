import { useEffect, useState } from "react";
import { menu, sitio } from "../contenido";
import { useOcultarAlBajar } from "../hooks/useOcultarAlBajar";
import { Sello } from "./Identidad";
import { BotonHeader } from "./Variantes";

/** Header flotante semitransparente: se esconde al bajar y vuelve al subir.
 *  En celu y tablet abre un menú a pantalla completa. */
export function Header() {
  const [abierto, setAbierto] = useState(false);
  const [oculto, setOculto] = useOcultarAlBajar(abierto);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [abierto]);

  return (
    // Con el menú abierto se apaga el desenfoque: si no, el panel (position: fixed)
    // se mide contra el header en vez de contra la pantalla y queda cortado.
    <header
      onFocusCapture={() => setOculto(false)}
      className={`sticky top-0 z-50 -mb-(--nav) flex h-(--nav) items-center justify-between gap-6 border-b border-white/8 bg-negro/75 px-(--gutter) text-white backdrop-blur-md transition-transform duration-300 ease-krsp ${oculto && !abierto ? "-translate-y-[105%]" : ""} ${abierto ? "bg-negro backdrop-blur-none" : ""}`}
    >
      <a href="#inicio" aria-label={`${sitio.nombre}, ir al inicio`} className="flex min-h-11 items-center gap-2.5">
        <Sello className="size-9 -rotate-6" />
        <span className="text-[1.6rem] leading-none font-medium tracking-[-.05em]">neko</span>
      </a>

      <button
        type="button"
        aria-expanded={abierto}
        aria-controls="nav-principal"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
        className="relative size-11 min-[1001px]:hidden"
      >
        <span className={`absolute inset-x-[11px] top-[17px] h-0.5 bg-current transition-transform ${abierto ? "translate-y-1 rotate-45" : ""}`} />
        <span className={`absolute inset-x-[11px] top-[25px] h-0.5 bg-current transition-transform ${abierto ? "-translate-y-1 -rotate-45" : ""}`} />
      </button>

      <nav
        id="nav-principal"
        aria-label="Principal"
        className={`flex items-center gap-[clamp(18px,2.2vw,36px)] text-[.95rem]
          max-[1000px]:fixed max-[1000px]:inset-x-0 max-[1000px]:top-(--nav) max-[1000px]:bottom-0 max-[1000px]:flex-col max-[1000px]:items-stretch max-[1000px]:gap-0 max-[1000px]:overflow-y-auto max-[1000px]:bg-negro max-[1000px]:px-(--gutter) max-[1000px]:pt-3 max-[1000px]:pb-8 max-[1000px]:text-[clamp(1.6rem,6.5vw,2.4rem)] max-[1000px]:tracking-tight max-[1000px]:transition-opacity
          ${abierto ? "" : "max-[1000px]:invisible max-[1000px]:opacity-0"}`}
      >
        {menu.map((m) => (
          <a
            key={m.href}
            href={m.href}
            onClick={() => setAbierto(false)}
            className="py-3 text-white/80 hover:text-white max-[1000px]:border-b max-[1000px]:border-white/18 max-[1000px]:py-3.5 max-[1000px]:text-white"
          >
            {m.texto}
          </a>
        ))}
        <BotonHeader alTocar={() => setAbierto(false)} />
      </nav>
    </header>
  );
}
