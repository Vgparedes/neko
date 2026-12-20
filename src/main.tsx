import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { sitio } from "./contenido";
import "./estilos/base.css";

// Solo para comparar en la galería: ?acento=verde | azul
const params = new URLSearchParams(location.search);
for (const clave of ["acento"]) {
  const valor = params.get(clave);
  if (valor) document.documentElement.dataset[clave] = valor;
}

const raiz = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

// En producción el HTML ya viene armado (scripts/prerender.mjs): se "hidrata".
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);

// En desarrollo el <head> todavía tiene los __TEXTOS__ sin completar.
if (document.title.startsWith("__")) document.title = sitio.titulo;
