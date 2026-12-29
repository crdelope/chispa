import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { crearEscena } from "./mundo/escena";
import { cargarAzotea } from "./mundo/azotea";
import { anadirCielo } from "./mundo/cielo";
import { Personaje } from "./jugador/personaje";
import { iniciarBucle } from "./nucleo/bucle";
import { crearContadorFps } from "./nucleo/fps";
import { crearEntrada, type Entrada } from "./nucleo/entrada";

const ANIMACIONES_TECLAS: Record<string, string> = {
  "1": "Idle",
  "2": "Walking",
  "3": "Running",
  "4": "Jump",
};

async function iniciar(): Promise<void> {
  const contenedor = document.querySelector<HTMLElement>("#app");
  if (!contenedor) {
    throw new Error("No se encontró el contenedor #app");
  }

  const { renderer, escena, camara, controles } = crearEscena(contenedor);
  const marcarFotograma = crearContadorFps(renderer);

  anadirCielo(escena);
  const marcas = await cargarAzotea(escena);

  const cargador = new GLTFLoader();
  const gltfRobot = await cargador.loadAsync(
    `${import.meta.env.BASE_URL}modelos/robot.glb`,
  );
  const robot = new Personaje(gltfRobot.scene, gltfRobot.animations, 0xff7b22);
  if (marcas.apariciones.length > 0) {
    robot.objeto.position.copy(marcas.apariciones[0]);
  }
  escena.add(robot.objeto);
  robot.cambiarAnimacion("Idle");

  window.addEventListener("keydown", (evento) => {
    const animacion = ANIMACIONES_TECLAS[evento.key];
    if (animacion) {
      robot.cambiarAnimacion(animacion);
    }
  });

  const entrada = crearEntrada(renderer.domElement);
  let ultimaEntrada = "";

  iniciarBucle(
    (paso) => {
      robot.actualizar(paso);
    },
    () => {
      controles.update();
      renderer.render(escena, camara);
      marcarFotograma();
    },
    () => {
      const estado: Entrada = entrada.leer();
      const resumen = JSON.stringify(estado);
      if (resumen !== ultimaEntrada) {
        console.log("entrada", resumen);
        ultimaEntrada = resumen;
      }
      entrada.consumirPulsaciones();
    },
  );
}

void iniciar();
