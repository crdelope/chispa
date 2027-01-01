import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as THREE from "three";
import { crearEscena } from "./mundo/escena";
import { cargarAzotea } from "./mundo/azotea";
import { anadirCielo } from "./mundo/cielo";
import { crearCamara } from "./mundo/camara";
import { Personaje } from "./jugador/personaje";
import { crearControl } from "./jugador/control";
import { iniciarBucle } from "./nucleo/bucle";
import { crearContadorFps } from "./nucleo/fps";
import { crearEntrada } from "./nucleo/entrada";
import { crearMundoFisico } from "./fisica/mundo";

async function iniciar(): Promise<void> {
  const contenedor = document.querySelector<HTMLElement>("#app");
  if (!contenedor) {
    throw new Error("No se encontró el contenedor #app");
  }

  const { renderer, escena, camara } = crearEscena(contenedor);
  const marcarFotograma = crearContadorFps(renderer);

  anadirCielo(escena);
  const marcas = await cargarAzotea(escena);
  const mundoFisico = await crearMundoFisico(escena);

  const cargador = new GLTFLoader();
  const gltfRobot = await cargador.loadAsync(
    `${import.meta.env.BASE_URL}modelos/robot.glb`,
  );
  const robot = new Personaje(gltfRobot.scene, gltfRobot.animations, 0xff7b22);
  const puntoAparicion = marcas.apariciones[0]?.clone() ?? new THREE.Vector3();
  robot.objeto.position.copy(puntoAparicion);
  escena.add(robot.objeto);
  robot.cambiarAnimacion("Idle");

  const cuerpoRobot = mundoFisico.crearCuerpoPersonaje(puntoAparicion);
  // Ascensor cinemático: espera abajo y arriba para con la superficie en la marca de arriba.
  let ascensor: ReturnType<typeof mundoFisico.crearAscensor> | null = null;
  if (marcas.plataformaAscensor && marcas.ascensor.length >= 2) {
    const yArriba = marcas.ascensor[marcas.ascensor.length - 1].y;
    ascensor = mundoFisico.crearAscensor(marcas.plataformaAscensor, yArriba);
  }

  const entrada = crearEntrada(renderer.domElement);
  const control = crearControl(robot, camara, cuerpoRobot, puntoAparicion, marcas.muelles, ascensor);
  const controlCamara = crearCamara(camara, robot.objeto);

  iniciarBucle(
    (paso) => {
      const datosEntrada = entrada.leer(paso);
      controlCamara.actualizar(datosEntrada, paso);
      // Primero la plataforma y después el robot (que usa el movimiento de la plataforma).
      const encima = ascensor ? ascensor.estaEncima(robot.objeto.position) : false;
      ascensor?.actualizar(paso, encima);
      control.actualizar(datosEntrada, paso);
      // Un solo paso de física por tick (aquí se moverán todos los robots).
      mundoFisico.paso();
      entrada.consumirPulsaciones();
      robot.actualizar(paso);
    },
    () => {
      renderer.render(escena, camara);
    },
    undefined,
    marcarFotograma,
  );
}

void iniciar();
