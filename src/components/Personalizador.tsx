import { useEffect, useId, useRef, useState } from "react";
import { categorias, productos, textosPersonaliza, type Categoria, type Producto } from "../contenido";
import { disenos, srcDiseno } from "../disenos";
import type { Item } from "../pedido";
import { Huella, Rombo, Ruido } from "./Detalles";
import { esClaro, type Estampa } from "./Maquetas";
import { MaquetaProducto, unidades } from "./Producto";

/** Chip de opción (producto, color, talle): el elegido va claro, con borde y ✓ (no solo color) */
function Chip({ elegido, deshabilitado, alTocar, children }: {
  elegido: boolean; deshabilitado?: boolean; alTocar: () => void; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={elegido}
      disabled={deshabilitado}
      onClick={alTocar}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-3.5 text-[.95rem] text-white/90 transition-colors hover:border-white/60 aria-pressed:border-crema aria-pressed:bg-crema aria-pressed:font-medium aria-pressed:text-negro aria-pressed:after:content-['✓'] disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through"
    >
      {children}
    </button>
  );
}

/** Título de cada paso, con su rombo y número */
function Paso({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-white/12 pt-5">
      <legend className="float-left mb-3 flex w-full items-center gap-3 font-medium">
        <Rombo className="size-2.5 bg-acento-claro" />
        <span className="font-mono text-etiqueta text-acento-claro">{String(n).padStart(2, "0")}</span>
        {titulo}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

/** Vista ampliada de la muestra: pantalla completa con zoom (botones, rueda, doble clic, pellizco en el celu)
 *  y arrastre para recorrerla cuando está acercada. Se cierra con la ✕, Escape o tocando afuera. */
function VistaAmpliada({ abierto, alCerrar, titulo, children }: {
  abierto: boolean; alCerrar: () => void; titulo: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [moviendo, setMoviendo] = useState(false);
  const punteros = useRef(new Map<number, { x: number; y: number }>());
  const inicio = useRef<{ dist: number; zoom: number; x: number; y: number; pan: { x: number; y: number } } | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) { setZoom(1); setPan({ x: 0, y: 0 }); d.showModal(); }
    if (!abierto && d.open) d.close();
  }, [abierto]);

  const fijarZoom = (z: number) => {
    const nuevo = Math.min(4, Math.max(1, z));
    setZoom(nuevo);
    if (nuevo === 1) setPan({ x: 0, y: 0 });
  };

  const alApretar = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const ps = [...punteros.current.values()];
    inicio.current = {
      dist: ps.length === 2 ? Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y) : 0,
      zoom, x: e.clientX, y: e.clientY, pan,
    };
    setMoviendo(true);
  };
  const alMover = (e: React.PointerEvent) => {
    if (!punteros.current.has(e.pointerId) || !inicio.current) return;
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const ps = [...punteros.current.values()];
    const i = inicio.current;
    if (ps.length === 2 && i.dist) {
      // pellizco: acercar o alejar con dos dedos
      fijarZoom(i.zoom * (Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y) / i.dist));
    } else if (zoom > 1) {
      setPan({ x: i.pan.x + (e.clientX - i.x), y: i.pan.y + (e.clientY - i.y) });
    }
  };
  const alSoltar = (e: React.PointerEvent) => {
    punteros.current.delete(e.pointerId);
    inicio.current = null;
    setMoviendo(false);
  };

  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      onClose={alCerrar}
      onCancel={(e) => { e.preventDefault(); alCerrar(); }}
      onClick={(e) => { if (e.target === e.currentTarget) alCerrar(); }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-negro/95 p-0 text-white backdrop:bg-negro/80"
    >
      <div
        className={`flex h-full w-full touch-none items-center justify-center overflow-hidden select-none ${zoom > 1 ? (moviendo ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}`}
        onWheel={(e) => fijarZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15))}
        onDoubleClick={() => fijarZoom(zoom > 1 ? 1 : 2.5)}
        onPointerDown={alApretar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onClick={(e) => { if (e.target === e.currentTarget && zoom === 1) alCerrar(); }}
      >
        <div
          className="relative aspect-square w-[min(88vw,82vh)]"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: moviendo ? "none" : "transform .25s var(--ease-krsp)" }}
        >
          {children}
        </div>
      </div>

      <p className="pointer-events-none absolute top-5 left-5 rounded-lg bg-negro/70 px-3 py-1.5 text-[.875rem] text-white/80">{titulo}</p>
      <button type="button" onClick={alCerrar} aria-label="Cerrar" className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-crema text-xl text-negro">✕</button>

      {/* controles de zoom */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-white/15 bg-negro/80 p-1 backdrop-blur">
        <button type="button" aria-label="Alejar" onClick={() => fijarZoom(zoom / 1.4)} disabled={zoom <= 1} className="grid size-11 place-items-center rounded-lg text-xl disabled:opacity-35">−</button>
        <button type="button" onClick={() => fijarZoom(1)} className="min-h-11 min-w-16 rounded-lg font-mono text-[.875rem]" aria-label="Ver entero">{Math.round(zoom * 100)} %</button>
        <button type="button" aria-label="Acercar" onClick={() => fijarZoom(zoom * 1.4)} disabled={zoom >= 4} className="grid size-11 place-items-center rounded-lg text-xl disabled:opacity-35">+</button>
      </div>
      <p className="pointer-events-none absolute right-5 bottom-7 text-[.875rem] text-white/55 max-[700px]:hidden">Rueda o doble clic para acercar · arrastrá para recorrer</p>
    </dialog>
  );
}

/** Estilos de estampado (ubicación y tamaño) según el producto.
 *  "doble" = espalda grande + logo chico adelante (la vista previa muestra las dos caras). */
type EstiloEstampa = {
  nombre: string; escala: number; alto: number; x: number;
  lado?: "frente" | "espalda"; doble?: boolean;
  aclaracion?: string; // se muestra debajo de los botones cuando está elegido
};
const ESTILOS: Partial<Record<Producto["maqueta"], EstiloEstampa[]>> = {
  remera: [
    { nombre: "Logo en el pecho", escala: 0.36, alto: -8, x: 36, lado: "frente" },
    { nombre: "Centrado adelante", escala: 1, alto: 0, x: 0, lado: "frente" },
    { nombre: "Grande adelante", escala: 1.5, alto: -14, x: 0, lado: "frente" },
    { nombre: "En la espalda", escala: 1.2, alto: 0, x: 0, lado: "espalda" },
    { nombre: "Espalda grande + logo adelante", escala: 1.45, alto: -10, x: 0, lado: "espalda", doble: true },
  ],
  bolsa: [
    { nombre: "Centrado", escala: 1, alto: 0, x: 0 },
    { nombre: "Grande", escala: 1.45, alto: -24, x: 0 },
    { nombre: "Chico en la esquina", escala: 0.45, alto: 92, x: 44 },
  ],
  taza: [
    { nombre: "Centrado", escala: 1, alto: 0, x: 0 },
    { nombre: "De los dos lados", escala: 1, alto: 0, x: 0, doble: true, aclaracion: "El mismo diseño va de un lado y del otro de la taza." },
  ],
};
const PECHO = ESTILOS.remera![0];
/** El estilo con el que arranca cada producto: el centrado */
const estiloInicial = (m: Producto["maqueta"]) => ESTILOS[m]?.find((e) => e.nombre.startsWith("Centrado"));

/** Personalizador: vista previa a la izquierda y pasos a la derecha:
 *  producto → diseño (de Neko o propio) → ubicación → color → talle → cantidad, y "Sumar al pedido". */
export function Personalizador({ productoId, setProductoId, alAgregar }: {
  productoId: string;
  setProductoId: (id: string) => void;
  alAgregar: (item: Omit<Item, "id">) => void;
}) {
  const p = productos.find((x) => x.id === productoId) as Producto;
  const [categoria, setCategoria] = useState<Categoria>(p.categoria);
  const [colorNombre, setColorNombre] = useState(p.colores[0].nombre);
  const [talle, setTalle] = useState<string>();
  const [lado, setLado] = useState<"frente" | "espalda">("frente");
  const [cantidad, setCantidad] = useState(1);
  const [nota, setNota] = useState("");
  // Diseño: uno de Neko o uno propio (la imagen subida)
  const [fuente, setFuente] = useState<"neko" | "propio" | "medida">("neko");
  const [idea, setIdea] = useState(""); // para el diseño a medida
  const [disenoId, setDisenoId] = useState(disenos[0].id);
  const [imagen, setImagen] = useState<{ src: string; nombre: string; ancho: number; alto: number }>();
  const [escala, setEscala] = useState(1);
  const [corrimiento, setCorrimiento] = useState(0);
  const [posX, setPosX] = useState(0);
  const [estilo, setEstilo] = useState<string>();
  const [doble, setDoble] = useState(false);
  const [aviso, setAviso] = useState<string>();
  const [arrastrando, setArrastrando] = useState(false);
  const [ampliada, setAmpliada] = useState(false); // vista ampliada con zoom
  const archivoRef = useRef<HTMLInputElement>(null);
  const id = useId();

  function aplicarEstilo(e?: EstiloEstampa) {
    setEscala(e?.escala ?? 1);
    setCorrimiento(e?.alto ?? 0);
    setPosX(e?.x ?? 0);
    setEstilo(e?.nombre);
    setDoble(!!e?.doble);
    setLado(e?.lado ?? "frente");
  }

  // Al cambiar de producto: su primer color, sin talle y con el estilo centrado
  useEffect(() => {
    setCategoria(p.categoria);
    setColorNombre(p.colores[0].nombre);
    setTalle(undefined);
    aplicarEstilo(estiloInicial(p.maqueta));
  }, [p]);

  const estilos = ESTILOS[p.maqueta];
  const diseno = disenos.find((d) => d.id === disenoId) ?? disenos[0];
  const color = p.colores.find((c) => c.nombre === colorNombre) ?? p.colores[0];
  // En telas o tazas oscuras lo negro de los diseños de Neko pasa a crema (la base A4 es siempre blanca)
  const oscuro = p.maqueta !== "base" && !esClaro(color.hex);
  const src = fuente === "neko" ? srcDiseno(diseno, oscuro) : fuente === "propio" ? imagen?.src : undefined;
  const estampa: Estampa = { src, escala, alto: corrimiento, x: posX };
  const talleValido = (t: { soloCon?: string }) => !t.soloCon || t.soloCon === color.nombre;
  const faltaTalle = !!p.talles && !talle;
  const rotulo = fuente === "neko" ? `Diseño de Neko: ${diseno.nombre}` : fuente === "medida" ? "Diseño a medida" : imagen ? "Tu diseño" : "Diseño de ejemplo";
  const textoDiseno =
    fuente === "neko" ? `Diseño de Neko: ${diseno.nombre}`
    : fuente === "medida" ? `Diseño a medida${idea.trim() ? `: ${idea.trim()}` : ""}`
    : imagen ? `Tu diseño: ${imagen.nombre}` : "Sin diseño todavía";

  // Si cambia el color y el talle elegido no existe en ese color (oversize en negra), se borra
  useEffect(() => {
    const t = p.talles?.find((x) => x.nombre === talle);
    if (t && !talleValido(t)) setTalle(undefined);
  }, [colorNombre]); // eslint-disable-line react-hooks/exhaustive-deps

  function leerArchivo(archivo?: File) {
    if (!archivo) return;
    setFuente("propio");
    if (!archivo.type.startsWith("image/")) {
      setAviso("Ese archivo no es una imagen. Probá con un PNG o un JPG.");
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      const datos = String(lector.result);
      const img = new Image();
      img.onload = () => {
        setImagen({ src: datos, nombre: archivo.name, ancho: img.naturalWidth, alto: img.naturalHeight });
        setAviso(
          Math.max(img.naturalWidth, img.naturalHeight) < 1000
            ? `La imagen es chica (${img.naturalWidth} × ${img.naturalHeight} px) y puede salir pixelada. Si tenés una más grande, mejor.`
            : undefined,
        );
      };
      img.src = datos;
    };
    lector.readAsDataURL(archivo);
  }

  // La muestra (remera, taza…): se dibuja en la vista previa y en la vista ampliada
  const muestra = (
    <>
              {doble ? (
                // Dos caras: remera = logo chico adelante + espalda grande; taza = el mismo diseño de los dos lados
                <div className="absolute inset-0 grid grid-cols-2 items-center gap-2 px-[6%]">
                  {(p.maqueta === "remera"
                    ? ([["frente", { ...estampa, escala: PECHO.escala, alto: PECHO.alto, x: PECHO.x }], ["espalda", estampa]] as const)
                    : ([["frente", estampa], ["espalda", estampa]] as const)
                  ).map(([l, e]) => (
                    <figure key={l} className="grid justify-items-center gap-3">
                      <MaquetaProducto producto={p} color={color} lado={l} estampa={e} aMedida={fuente === "medida"} className="h-auto w-full drop-shadow-[0_18px_24px_rgba(0,0,0,.5)]" />
                      <figcaption className="text-[.875rem] text-white/70">{p.maqueta === "remera" ? (l === "frente" ? "Adelante" : "Espalda") : l === "frente" ? "Un lado" : "El otro lado"}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <MaquetaProducto producto={p} color={color} lado={lado} estampa={estampa} aMedida={fuente === "medida"} className="absolute inset-0 m-auto h-[78%] w-[78%] drop-shadow-[0_24px_30px_rgba(0,0,0,.5)]" />
              )}
    </>
  );

  // Controles de tamaño y altura (se usan en dos lugares según la pantalla)
  const ajustes = src || fuente === "medida" ? (
              <div className="mt-4 grid gap-4 rounded-2xl border border-white/10 px-5 py-4 min-[520px]:grid-cols-2">
                <label className="grid gap-2 text-[.95rem]">
                  <span className="flex justify-between"><span>Tamaño</span><span className="font-mono text-white/70">{Math.round(escala * 100)} %</span></span>
                  <input type="range" min={0.4} max={1.6} step={0.02} value={escala} onChange={(e) => { setEscala(Number(e.target.value)); if (!doble) setEstilo(undefined); }} className="h-11 accent-[var(--acento-claro)]" />
                </label>
                <label className="grid gap-2 text-[.95rem]">
                  <span className="flex justify-between"><span>Altura</span><span className="font-mono text-white/70">{corrimiento > 0 ? "+" : ""}{corrimiento}</span></span>
                  <input type="range" min={-40} max={60} step={1} value={corrimiento} onChange={(e) => { setCorrimiento(Number(e.target.value)); if (!doble) setEstilo(undefined); }} className="h-11 accent-[var(--acento-claro)]" />
                </label>
              </div>
  ) : null;

  // Numeración de los pasos (algunos no aparecen en todos los productos)
  let n = 0;
  const siguiente = () => ++n;

  const [sumado, setSumado] = useState(false);
  function sumar() {
    if (faltaTalle) return;
    alAgregar({
      productoId: p.id,
      color: color.nombre,
      talle,
      lado: p.dosLados && !doble ? lado : undefined,
      estilo,
      deNeko: fuente === "neko" || undefined,
      aMedida: fuente === "medida" || undefined,
      cantidad,
      archivo: fuente === "neko" ? `Diseño de Neko: ${diseno.nombre}` : fuente === "medida" ? `Diseño a medida: ${idea.trim() || "lo charlamos"}` : imagen?.nombre,
      nota: nota.trim() || undefined,
      src,
    });
    setSumado(true);
    setNota("");
    setCantidad(1);
    setTimeout(() => setSumado(false), 2600);
  }

  return (
    <section id="personaliza" className="oscuro sec-pad overflow-clip">
      <Ruido id="ruido-personaliza" />
      <div className="ancho">
        {/* Encabezado a lo ancho: título a la izquierda, bajada a la derecha (alineadas abajo) */}
        <header data-reveal className="grid items-end gap-x-[clamp(40px,5vw,88px)] gap-y-5 min-[1000px]:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="etiqueta-sello text-acento-claro">{textosPersonaliza.etiqueta}</p>
            <h2 className="mt-6 text-titulo">{textosPersonaliza.titulo}</h2>
          </div>
          <p className="text-grande text-white/75 min-[1000px]:pb-2">{textosPersonaliza.bajada}</p>
        </header>

        {/* Compu: vista previa + resumen + botón a la izquierda, pasos a la derecha (columnas parejas).
            Celu: vista previa → pasos → resumen y botón (la columna izquierda se "deshace" con contents). */}
        <div className="mt-12 grid gap-10 min-[1000px]:grid-cols-[1.05fr_1fr] min-[1000px]:gap-x-[clamp(40px,5vw,88px)]">
          <div className="grid content-start gap-5 max-[999px]:contents">
          {/* ---------- Vista previa ---------- */}
          {/* en celu queda fija arriba mientras se recorren los pasos */}
          <div className="max-[999px]:sticky max-[999px]:top-0 max-[999px]:z-20 max-[999px]:order-1 max-[999px]:-mx-(--gutter) max-[999px]:bg-negro/95 max-[999px]:px-(--gutter) max-[999px]:py-2 max-[999px]:backdrop-blur-sm">
            <div
              onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }}
              onDragLeave={() => setArrastrando(false)}
              onDrop={(e) => { e.preventDefault(); setArrastrando(false); leerArchivo(e.dataTransfer.files[0]); }}
              className={`relative grid place-items-center overflow-hidden rounded-3xl border max-[999px]:h-[min(34svh,300px)] min-[1000px]:aspect-[2/3] min-[1280px]:aspect-[4/5] bg-carbon bg-[radial-gradient(circle_at_50%_42%,rgba(255,148,102,.16),transparent_62%)] ${arrastrando ? "border-dashed border-acento-claro" : "border-white/10"}`}
            >
              {/* tocar la muestra la abre en grande */}
              <button type="button" onClick={() => setAmpliada(true)} aria-label="Ver la muestra en grande" className="absolute inset-0 cursor-zoom-in">
                {muestra}
              </button>
              <p className="pointer-events-none absolute top-4 left-4 rounded-lg bg-negro/70 px-3 py-1.5 text-[.875rem] text-white/80">
                {rotulo}
              </p>
              {/* lupa: también abre la vista ampliada */}
              <button type="button" onClick={() => setAmpliada(true)} aria-label="Ver en grande" title="Ver en grande" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-negro/70 text-white/90 backdrop-blur transition-colors hover:bg-crema hover:text-negro">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" /></svg>
              </button>
              {arrastrando && <p className="absolute inset-x-0 bottom-6 text-center font-medium">Soltá la imagen acá</p>}
            </div>
            <VistaAmpliada abierto={ampliada} alCerrar={() => setAmpliada(false)} titulo={rotulo}>
              {muestra}
            </VistaAmpliada>

            {/* ajuste fino a mano: en compu acá abajo; en celu va dentro de los pasos (la vista previa queda fija arriba) */}
            <div className="max-[999px]:hidden">{ajustes}</div>
          </div>

          {/* ---------- Resumen y botón ---------- */}
          <div className="grid gap-5 rounded-2xl border border-white/10 bg-white/[.03] p-6 max-[999px]:order-3">
            <div>
              <p className="text-[.875rem] tracking-[.06em] text-white/60 uppercase">Tu elección</p>
              <p className="mt-2 font-medium">{[p.nombre, color.nombre, talle && `talle ${talle}`, unidades(p, cantidad)].filter(Boolean).join(" · ")}</p>
              <p className="mt-1 text-[.95rem] text-white/70">
                {textoDiseno}
                {estilos && ` · ${estilo ?? "ubicación a mano"}`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <button
                type="button"
                onClick={sumar}
                disabled={faltaTalle}
                className="group bt-patita inline-flex min-h-[50px] items-center gap-3 rounded-xl pr-[23px] pl-[19px] font-medium text-negro transition-transform duration-300 ease-krsp hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <Huella className="size-[31px] text-acento transition-transform duration-300 ease-krsp group-hover:-rotate-12" />
                Sumar al pedido
              </button>
              <p role="status" className="text-[.95rem] text-white/75">
                {sumado ? "✓ Sumado. Podés seguir armando o abrir tu pedido abajo." : faltaTalle ? "Elegí un talle para sumarlo." : ""}
              </p>
            </div>
          </div>
          </div>

          {/* ---------- Pasos ---------- */}
          <div className="grid content-start gap-6 max-[999px]:order-2">
            <Paso n={siguiente()} titulo="Producto">
              {/* primero la categoría y después los productos de esa categoría */}
              <div role="group" aria-label="Categoría" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-white/12">
                {categorias.filter((c) => c.id !== "todo").map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === categoria}
                    onClick={() => { setCategoria(c.id as Categoria); setProductoId(productos.find((x) => x.categoria === c.id)!.id); }}
                    className="-mb-px min-h-11 border-b-2 border-transparent text-white/70 hover:text-white aria-pressed:border-acento-claro aria-pressed:font-medium aria-pressed:text-white"
                  >
                    {c.nombre}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {productos.filter((x) => x.categoria === categoria).map((x) => (
                  <Chip key={x.id} elegido={x.id === p.id} alTocar={() => setProductoId(x.id)}>{x.nombre}</Chip>
                ))}
              </div>
              <p className="mt-3 text-[.95rem] text-white/65">{p.ficha.map(([k, v]) => `${k}: ${v}`).join(" · ")}</p>
            </Paso>

            <Paso n={siguiente()} titulo="Diseño">
              {/* dos caminos: uno de Neko o uno propio */}
              <div role="group" aria-label="De dónde sale el diseño" className="grid grid-cols-3 gap-2">
                {([
                  ["neko", "Diseños de Neko", "Elegí uno nuestro"],
                  ["propio", "Subir el mío", "Foto, dibujo o logo"],
                  ["medida", "Pedí uno a medida", "Contanos la idea"],
                ] as const).map(([valor, titulo, bajada]) => (
                  <button
                    key={valor}
                    type="button"
                    aria-pressed={fuente === valor}
                    onClick={() => setFuente(valor)}
                    className="relative grid min-h-16 content-center rounded-xl border border-white/25 py-3 pr-8 pl-4 text-left leading-snug transition-colors hover:border-white/60 aria-pressed:border-crema aria-pressed:bg-crema aria-pressed:text-negro aria-pressed:after:absolute aria-pressed:after:top-3 aria-pressed:after:right-3.5 aria-pressed:after:content-['✓']"
                  >
                    <span className="font-medium">{titulo}</span>
                    <span className="text-[.875rem] opacity-75 max-[519px]:hidden">{bajada}</span>
                  </button>
                ))}
              </div>

              {fuente === "neko" ? (
                <>
                  <div role="group" aria-label="Diseños de Neko" className="mt-4 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 min-[560px]:grid-cols-[repeat(6,minmax(0,1fr))]">
                    {disenos.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        aria-pressed={d.id === disenoId}
                        aria-label={d.nombre}
                        title={d.nombre}
                        onClick={() => setDisenoId(d.id)}
                        className="group/d relative grid aspect-square place-items-center rounded-xl border-2 border-transparent bg-crema p-[14%] transition-colors hover:border-white/50 aria-pressed:border-acento-claro"
                      >
                        <img src={srcDiseno(d)} alt="" width={240} height={260} loading="lazy" className="h-full max-h-full w-auto max-w-full" />
                        {/* el elegido: borde + ✓ (no solo color) */}
                        <span aria-hidden="true" className="absolute -top-2 -right-2 hidden size-6 place-items-center rounded-full bg-acento-claro text-[.875rem] font-medium text-negro group-aria-pressed/d:grid">✓</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[.95rem] text-white/75">Elegiste: <span className="font-medium text-white">{diseno.nombre}</span></p>
                </>
              ) : fuente === "medida" ? (
                <label className="mt-4 grid gap-2 text-[.95rem]">
                  <span className="text-white/80">Contanos la idea</span>
                  <textarea
                    rows={3}
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="Una frase, un nombre, un dibujo que te guste, los colores…"
                    className="rounded-xl border border-white/25 bg-transparent px-4 py-3 text-[1rem] text-white placeholder:text-white/50 focus:border-crema focus:outline-none"
                  />
                  <span className="text-white/60">Lo diseñamos y te lo mostramos por WhatsApp antes de estampar. Si tenés una imagen de referencia, la mandás ahí.</span>
                </label>
              ) : (
                <div className="mt-4">
                  <input ref={archivoRef} id={`${id}-archivo`} type="file" accept="image/*" className="sr-only" onChange={(e) => leerArchivo(e.target.files?.[0])} />
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => archivoRef.current?.click()}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-dashed border-acento-claro px-5 font-medium text-acento-claro transition-colors hover:bg-acento-claro/10"
                    >
                      <span aria-hidden="true" className="text-xl leading-none">+</span>
                      {imagen ? "Cambiar imagen" : "Subí tu imagen"}
                    </button>
                    {imagen && (
                      <>
                        <span className="max-w-[16rem] truncate text-[.95rem] text-white/80" title={imagen.nombre}>{imagen.nombre}</span>
                        <button type="button" onClick={() => { setImagen(undefined); setAviso(undefined); if (archivoRef.current) archivoRef.current.value = ""; }} className="min-h-11 text-[.95rem] text-white/70 underline underline-offset-4 hover:text-white">
                          Quitar
                        </button>
                      </>
                    )}
                  </div>
                  <p className="mt-3 text-[.95rem] text-white/60">PNG o JPG. En compu también podés arrastrarla sobre la vista previa. {textosPersonaliza.privacidad}</p>
                  {aviso && <p role="status" className="mt-3 rounded-lg border border-acento-claro/60 px-3 py-2 text-[.95rem]"><span aria-hidden="true">⚠ </span>{aviso}</p>}
                </div>
              )}
            </Paso>

            {!estilos && <div className="-mt-3 min-[1000px]:hidden">{ajustes}</div>}

            {estilos && (
              <Paso n={siguiente()} titulo="Ubicación">
                <div role="group" aria-label="Ubicación del estampado" className="flex flex-wrap gap-2">
                  {estilos.map((e) => (
                    <Chip key={e.nombre} elegido={estilo === e.nombre} alTocar={() => aplicarEstilo(e)}>{e.nombre}</Chip>
                  ))}
                </div>
                {!estilo && <p className="mt-3 text-[.95rem] text-white/65">Ajustado a mano con los controles de tamaño y altura.</p>}
                <div className="min-[1000px]:hidden">{ajustes}</div>
                {estilos.find((e) => e.nombre === estilo)?.aclaracion && (
                  <p className="mt-3 text-[.95rem] text-white/65">{estilos.find((e) => e.nombre === estilo)!.aclaracion}</p>
                )}
              </Paso>
            )}

            <Paso n={siguiente()} titulo={p.talles ? "Color y talle" : "Color"}>
              <div role="group" aria-label="Color" className="flex flex-wrap gap-2">
                {p.colores.map((c) => (
                  <Chip key={c.nombre} elegido={c.nombre === color.nombre} alTocar={() => setColorNombre(c.nombre)}>
                    <span aria-hidden="true" className="size-4 rounded-full border border-white/40" style={{ background: c.interior ? `linear-gradient(135deg, ${c.hex} 50%, ${c.interior} 50%)` : c.hex }} />
                    {c.nombre}
                  </Chip>
                ))}
              </div>
              {color.nota && <p className="mt-2 text-[.95rem] text-white/65">{color.nota}</p>}
              {p.talles && (
                <div role="group" aria-label="Talle" className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[.875rem] tracking-[.06em] text-white/60 uppercase">Talle</span>
                  {p.talles.map((t) => (
                    <Chip key={t.nombre} elegido={t.nombre === talle} deshabilitado={!talleValido(t)} alTocar={() => setTalle(t.nombre)}>
                      {t.nombre}
                    </Chip>
                  ))}
                </div>
              )}
              {p.talles?.some((t) => t.soloCon) && <p className="mt-2 text-[.95rem] text-white/65">El oversize viene solo en blanca.</p>}
              {p.pack && p.talles && <p className="mt-2 text-[.95rem] text-white/65">¿Talles mezclados en el pack? Aclaralo en la nota.</p>}
            </Paso>

            <Paso n={siguiente()} titulo="Cantidad y nota">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <div className="inline-flex items-center rounded-xl border border-white/25">
                  <button type="button" aria-label="Uno menos" onClick={() => setCantidad((c) => Math.max(1, c - 1))} className="size-11 text-xl">−</button>
                  <output aria-live="polite" className="min-w-10 text-center font-mono">{cantidad}</output>
                  <button type="button" aria-label="Uno más" onClick={() => setCantidad((c) => Math.min(99, c + 1))} className="size-11 text-xl">+</button>
                </div>
                <span className="text-white/70">{p.pack ? `${cantidad === 1 ? "pack" : "packs"} de ${p.pack}` : cantidad === 1 ? "unidad" : "unidades"}</span>
                <label className="flex min-w-[min(100%,15rem)] flex-1">
                  <span className="sr-only">Nota (opcional)</span>
                  <input
                    type="text"
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                    placeholder="Nota (opcional): un nombre, una frase…"
                    className="min-h-11 w-full rounded-xl border border-white/25 bg-transparent px-4 text-[1rem] text-white placeholder:text-white/50 focus:border-crema focus:outline-none"
                  />
                </label>
              </div>
            </Paso>

          </div>
        </div>
      </div>
    </section>
  );
}
