import { useState } from "react";
import { ComoFunciona } from "./components/ComoFunciona";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pedido } from "./components/Pedido";
import { Personalizador } from "./components/Personalizador";
import { Pie } from "./components/Pie";
import { Preguntas } from "./components/Preguntas";
import { Productos } from "./components/Productos";
import { productos } from "./contenido";
import { useAparecer } from "./hooks/useAparecer";
import { usePedido } from "./pedido";

/** Orden de las secciones. Para sacar una, se borra su línea. */
export default function App() {
  useAparecer();
  const [productoId, setProductoId] = useState(productos[0].id);
  const { items, agregar, quitar, vaciar } = usePedido();

  // Desde una tarjeta: elige el producto y baja al personalizador
  const elegir = (id: string) => {
    setProductoId(id);
    document.getElementById("personaliza")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-negro">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Productos alElegir={elegir} />
        <Personalizador productoId={productoId} setProductoId={setProductoId} alAgregar={agregar} />
        <ComoFunciona />
        <Preguntas />
      </main>
      <Pie />
      <Pedido items={items} quitar={quitar} vaciar={vaciar} />
    </>
  );
}
