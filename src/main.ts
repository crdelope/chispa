import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { crearEscena } from "./mundo/escena";
import { cargarAzotea } from "./mundo/azotea";
import { anadirCielo } from "./mundo/cielo";
import { crearCamara } from "./mundo/camara";
import { Personaje } from "./jugador/personaje";
import { crearControl } from "./jugador/control";
import { iniciarBucle } from "./nucleo/bucle";
import { crearContadorFps } from "./nucleo/fps";
import { crearEntrada } from "./nucleo/entrada";

async function iniciar(): Promise<void> {
  const contenedor = document.querySelector<HTMLElement>("#app");
  if (!contenedor) {
    throw new Error("No se encontró el contenedor #app");
  }

  const { renderer, escena, camara } = crearEscena(contenedor);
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

  const entrada = crearEntrada(renderer.domElement);
  const control = crearControl(robot, camara);
  const controlCamara = crearCamara(camara, robot.objeto);

  iniciarBucle(
    (paso) => {
      const datosEntrada = entrada.leer(paso);
      controlCamara.actualizar(datosEntrada, paso);
      control.actualizar(datosEntrada, paso);
      entrada.consumirPulsaciones();
      robot.actualizar(paso);
    },
    () => {
      renderer.render(escena, camara);
      marcarFotograma();
    },
  );
}

void iniciar();
