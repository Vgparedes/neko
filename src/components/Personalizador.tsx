import { useEffect, useId, useRef, useState } from "react";
import { categorias, productos, textosPersonaliza, type Producto } from "../contenido";
import type { Item } from "../pedido";
import { Huella, Rombo, Ruido } from "./Detalles";
import type { Estampa } from "./Maquetas";
import { MaquetaProducto } from "./Producto";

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
    <fieldset className="border-t border-white/12 pt-6">
      <legend className="float-left mb-4 flex w-full items-center gap-3 font-medium">
        <Rombo className="size-2.5 bg-acento-claro" />
        <span className="font-mono text-etiqueta text-acento-claro">{String(n).padStart(2, "0")}</span>
        {titulo}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

/** Personalizador: vista previa a la izquierda, pasos a la derecha, y "Sumar al pedido". */
export function Personalizador({ productoId, setProductoId, alAgregar }: {
  productoId: string;
  setProductoId: (id: string) => void;
  alAgregar: (item: Omit<Item, "id">) => void;
}) {
  const p = productos.find((x) => x.id === productoId) as Producto;
  const [colorNombre, setColorNombre] = useState(p.colores[0].nombre);
  const [talle, setTalle] = useState<string>();
  const [lado, setLado] = useState<"frente" | "espalda">("frente");
  const [cantidad, setCantidad] = useState(1);
  const [nota, setNota] = useState("");
  const [imagen, setImagen] = useState<{ src: string; nombre: string; ancho: number; alto: number }>();
  const [escala, setEscala] = useState(1);
  const [corrimiento, setCorrimiento] = useState(0);
  const [aviso, setAviso] = useState<string>();
  const [arrastrando, setArrastrando] = useState(false);
  const archivoRef = useRef<HTMLInputElement>(null);
  const id = useId();

  // Al cambiar de producto se vuelve a su primer color y se borra el talle
  useEffect(() => {
    setColorNombre(p.colores[0].nombre);
    setTalle(undefined);
    setLado("frente");
  }, [p]);

  const color = p.colores.find((c) => c.nombre === colorNombre) ?? p.colores[0];
  const estampa: Estampa | undefined = imagen && { src: imagen.src, escala, alto: corrimiento };
  const talleValido = (t: { soloCon?: string }) => !t.soloCon || t.soloCon === color.nombre;
  const faltaTalle = !!p.talles && !talle;

  // Si cambia el color y el talle elegido no existe en ese color (oversize en negra), se borra
  useEffect(() => {
    const t = p.talles?.find((x) => x.nombre === talle);
    if (t && !talleValido(t)) setTalle(undefined);
  }, [colorNombre]); // eslint-disable-line react-hooks/exhaustive-deps

  function leerArchivo(archivo?: File) {
    if (!archivo) return;
    if (!archivo.type.startsWith("image/")) {
      setAviso("Ese archivo no es una imagen. Probá con un PNG o un JPG.");
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      const src = String(lector.result);
      const img = new Image();
      img.onload = () => {
        setImagen({ src, nombre: archivo.name, ancho: img.naturalWidth, alto: img.naturalHeight });
        setEscala(1);
        setCorrimiento(0);
        setAviso(
          Math.max(img.naturalWidth, img.naturalHeight) < 1000
            ? `La imagen es chica (${img.naturalWidth} × ${img.naturalHeight} px) y puede salir pixelada. Si tenés una más grande, mejor.`
            : undefined,
        );
      };
      img.src = src;
    };
    lector.readAsDataURL(archivo);
  }

  const [sumado, setSumado] = useState(false);
  function sumar() {
    if (faltaTalle) return;
    alAgregar({
      productoId: p.id,
      color: color.nombre,
      talle,
      lado: p.dosLados ? lado : undefined,
      cantidad,
      archivo: imagen?.nombre,
      nota: nota.trim() || undefined,
      src: imagen?.src,
    });
    setSumado(true);
    setNota("");
    setCantidad(1);
    setTimeout(() => setSumado(false), 2600);
  }

  return (
    <section id="personaliza" className="oscuro sec-pad overflow-hidden">
      <Ruido id="ruido-personaliza" />
      <div className="ancho">
        <header data-reveal className="max-w-[46rem]">
          <p className="etiqueta-sello text-acento-claro">{textosPersonaliza.etiqueta}</p>
          <h2 className="mt-6 text-titulo">{textosPersonaliza.titulo}</h2>
          <p className="mt-5 text-grande text-white/75">{textosPersonaliza.bajada}</p>
        </header>

        <div className="mt-12 grid items-start gap-10 min-[1000px]:grid-cols-[1.05fr_1fr] min-[1000px]:gap-[clamp(40px,5vw,88px)]">
          {/* ---------- Vista previa ---------- */}
          <div className="min-[1000px]:sticky min-[1000px]:top-[calc(var(--nav)+24px)]">
            <div
              onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }}
              onDragLeave={() => setArrastrando(false)}
              onDrop={(e) => { e.preventDefault(); setArrastrando(false); leerArchivo(e.dataTransfer.files[0]); }}
              className={`relative grid aspect-square place-items-center overflow-hidden rounded-3xl border bg-carbon bg-[radial-gradient(circle_at_50%_42%,rgba(255,148,102,.16),transparent_62%)] ${arrastrando ? "border-dashed border-acento-claro" : "border-white/10"}`}
            >
              <MaquetaProducto producto={p} color={color} lado={lado} estampa={estampa} className="absolute inset-0 m-auto h-[78%] w-[78%] drop-shadow-[0_24px_30px_rgba(0,0,0,.5)]" />
              <p className="absolute top-4 left-4 rounded-lg bg-negro/70 px-3 py-1.5 text-[.875rem] text-white/80">
                {imagen ? "Tu diseño" : "Diseño de ejemplo"}
              </p>
              {arrastrando && <p className="absolute inset-x-0 bottom-6 text-center font-medium">Soltá la imagen acá</p>}
            </div>

            {/* frente / espalda (solo remeras) */}
            {p.dosLados && (
              <div role="group" aria-label="Lado del estampado" className="mt-4 flex gap-2">
                {(["frente", "espalda"] as const).map((l) => (
                  <Chip key={l} elegido={lado === l} alTocar={() => setLado(l)}>{l === "frente" ? "Adelante" : "Espalda"}</Chip>
                ))}
              </div>
            )}

            {/* ajustes del diseño subido */}
            {imagen && (
              <div className="mt-5 grid gap-4 rounded-2xl border border-white/10 p-5 min-[520px]:grid-cols-2">
                <label className="grid gap-2 text-[.95rem]">
                  <span className="flex justify-between"><span>Tamaño</span><span className="font-mono text-white/70">{Math.round(escala * 100)} %</span></span>
                  <input type="range" min={0.4} max={1.6} step={0.02} value={escala} onChange={(e) => setEscala(Number(e.target.value))} className="h-11 accent-[var(--acento-claro)]" />
                </label>
                <label className="grid gap-2 text-[.95rem]">
                  <span className="flex justify-between"><span>Altura</span><span className="font-mono text-white/70">{corrimiento > 0 ? "+" : ""}{corrimiento}</span></span>
                  <input type="range" min={-40} max={60} step={1} value={corrimiento} onChange={(e) => setCorrimiento(Number(e.target.value))} className="h-11 accent-[var(--acento-claro)]" />
                </label>
              </div>
            )}
          </div>

          {/* ---------- Pasos ---------- */}
          <div className="grid gap-8">
            <Paso n={1} titulo="Producto">
              <div className="grid gap-4">
                {categorias.filter((c) => c.id !== "todo").map((c) => (
                  <div key={c.id}>
                    <p className="mb-2 text-[.875rem] tracking-[.06em] text-white/60 uppercase">{c.nombre}</p>
                    <div className="flex flex-wrap gap-2">
                      {productos.filter((x) => x.categoria === c.id).map((x) => (
                        <Chip key={x.id} elegido={x.id === p.id} alTocar={() => setProductoId(x.id)}>{x.nombre}</Chip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[.95rem] text-white/65">{p.ficha.map(([k, v]) => `${k}: ${v}`).join(" · ")}</p>
            </Paso>

            <Paso n={2} titulo="Color">
              <div className="flex flex-wrap gap-2">
                {p.colores.map((c) => (
                  <Chip key={c.nombre} elegido={c.nombre === color.nombre} alTocar={() => setColorNombre(c.nombre)}>
                    <span aria-hidden="true" className="size-4 rounded-full border border-white/40" style={{ background: c.interior ? `linear-gradient(135deg, ${c.hex} 50%, ${c.interior} 50%)` : c.hex }} />
                    {c.nombre}
                  </Chip>
                ))}
              </div>
              {color.nota && <p className="mt-3 text-[.95rem] text-white/65">{color.nota}</p>}
            </Paso>

            {p.talles && (
              <Paso n={3} titulo="Talle">
                <div className="flex flex-wrap gap-2">
                  {p.talles.map((t) => (
                    <Chip key={t.nombre} elegido={t.nombre === talle} deshabilitado={!talleValido(t)} alTocar={() => setTalle(t.nombre)}>
                      {t.nombre}
                    </Chip>
                  ))}
                </div>
                {p.talles.some((t) => t.soloCon) && (
                  <p className="mt-3 text-[.95rem] text-white/65">El oversize viene solo en blanca.</p>
                )}
                {p.pack && <p className="mt-3 text-[.95rem] text-white/65">¿Talles mezclados en el pack? Aclaralo en la nota.</p>}
              </Paso>
            )}

            <Paso n={p.talles ? 4 : 3} titulo="Tu diseño">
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
            </Paso>

            <Paso n={p.talles ? 5 : 4} titulo="Cantidad y nota">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-xl border border-white/25">
                  <button type="button" aria-label="Uno menos" onClick={() => setCantidad((n) => Math.max(1, n - 1))} className="size-11 text-xl">−</button>
                  <output aria-live="polite" className="min-w-10 text-center font-mono">{cantidad}</output>
                  <button type="button" aria-label="Uno más" onClick={() => setCantidad((n) => Math.min(99, n + 1))} className="size-11 text-xl">+</button>
                </div>
                <span className="text-white/70">{p.pack ? `${cantidad === 1 ? "pack" : "packs"} de ${p.pack}` : cantidad === 1 ? "unidad" : "unidades"}</span>
              </div>
              <label className="mt-5 grid gap-2 text-[.95rem]">
                <span className="text-white/80">Nota (opcional)</span>
                <textarea
                  rows={2}
                  value={nota}
                  onChange={(e) => setNota(e.target.value)}
                  placeholder="Un nombre para la taza, una frase, talles mezclados…"
                  className="rounded-xl border border-white/25 bg-transparent px-4 py-3 text-[1rem] text-white placeholder:text-white/45 focus:border-crema focus:outline-none"
                />
              </label>
            </Paso>

            <div className="flex flex-wrap items-center gap-4 border-t border-white/12 pt-8">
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
      </div>
    </section>
  );
}
