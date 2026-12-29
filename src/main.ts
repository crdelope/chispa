import { crearEscena } from "./mundo/escena";
import { cargarAzotea } from "./mundo/azotea";
import { iniciarBucle } from "./nucleo/bucle";
import { crearContadorFps } from "./nucleo/fps";

async function iniciar(): Promise<void> {
  const contenedor = document.querySelector<HTMLElement>("#app");
  if (!contenedor) {
    throw new Error("No se encontró el contenedor #app");
  }

  const { renderer, escena, camara, controles } = crearEscena(contenedor);
  const marcarFotograma = crearContadorFps();

  await cargarAzotea(escena);

  iniciarBucle(
    () => {
      // La lógica del juego irá aquí (paso fijo de 1/60 s).
    },
    () => {
      marcarFotograma();
      controles.update();
      renderer.render(escena, camara);
    },
  );
}

void iniciar();
