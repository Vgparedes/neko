import { renderToString } from "react-dom/server";
import App from "./App";

export { sitio } from "./contenido";

/** Lo usa scripts/prerender.mjs al compilar para dejar el HTML ya armado. */
export function render(): string {
  return renderToString(<App />);
}
