import { crearEscena } from "./mundo/escena";
import { iniciarBucle } from "./nucleo/bucle";
import { crearContadorFps } from "./nucleo/fps";

const contenedor = document.querySelector<HTMLElement>("#app");
if (!contenedor) {
  throw new Error("No se encontró el contenedor #app");
}

const { renderer, escena, camara, controles, cubo } = crearEscena(contenedor);
const marcarFotograma = crearContadorFps();

// Velocidad de giro del cubo en radianes por segundo.
const VELOCIDAD_GIRO = 1;

iniciarBucle(
  (paso) => {
    // La lógica avanza a paso fijo: el giro depende del paso, no del fotograma.
    cubo.rotation.x += VELOCIDAD_GIRO * paso;
    cubo.rotation.y += VELOCIDAD_GIRO * paso;
  },
  () => {
    marcarFotograma();
    controles.update();
    renderer.render(escena, camara);
  },
);
