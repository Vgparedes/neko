// Después del build deja el HTML real de la página (dist/index.html).
// Así Google y la vista previa de WhatsApp ven todo el contenido.
import { readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(raiz, "dist");
const distServer = resolve(raiz, "dist-server");
const { render, sitio } = await import(pathToFileURL(resolve(distServer, "entry-server.js")).href);

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const molde = await readFile(resolve(dist, "index.html"), "utf8");
if (!molde.includes("<!--app-html-->")) throw new Error("Falta <!--app-html--> en index.html");

const html = molde
  .replace("<!--app-html-->", render())
  .replace(/<title>[^<]*<\/title>/, `<title>${esc(sitio.titulo)}</title>`)
  .replaceAll("__TITULO__", esc(sitio.titulo))
  .replaceAll("__DESCRIPCION__", esc(sitio.descripcion))
  .replaceAll("__URL__", esc(sitio.url))
  .replaceAll("__NOMBRE__", esc(sitio.nombre));
await writeFile(resolve(dist, "index.html"), html);
// GitHub Pages: si alguien entra a una dirección que no existe, ve el inicio
await writeFile(resolve(dist, "404.html"), html);
await rm(distServer, { recursive: true, force: true });
console.log("prerender -> listo");
