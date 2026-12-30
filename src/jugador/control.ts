import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";
import {
  ACELERACION,
  ALTURA_CAIDA,
  DESCENSO_SUELO,
  FRENADA,
  FUERZA_SALTO,
  GRAVEDAD,
  UMBRAL_ANDAR,
  UMBRAL_CORRER,
  VELOCIDAD_GIRO,
  VELOCIDAD_MAXIMA,
} from "../config";
import type { Personaje } from "./personaje";
import type { CuerpoPersonaje } from "../fisica/mundo";

export interface ControlRobot {
  actualizar: (entrada: Entrada, paso: number) => void;
}

const ARRIBA = new THREE.Vector3(0, 1, 0);

function acercar(actual: number, objetivo: number, maximo: number): number {
  const diferencia = objetivo - actual;
  if (Math.abs(diferencia) <= maximo) {
    return objetivo;
  }
  return actual + Math.sign(diferencia) * maximo;
}

function normalizarAngulo(angulo: number): number {
  return Math.atan2(Math.sin(angulo), Math.cos(angulo));
}

export function crearControl(
  robot: Personaje,
  camara: THREE.Camera,
  cuerpo: CuerpoPersonaje,
  puntoAparicion: THREE.Vector3,
): ControlRobot {
  const velocidad = new THREE.Vector2();
  const adelante = new THREE.Vector3();
  const derecha = new THREE.Vector3();
  const destino = new THREE.Vector3();
  let velocidadY = 0;
  let enSuelo = true;
  let angulo = robot.objeto.rotation.y;

  function actualizar(entrada: Entrada, paso: number): void {
    camara.getWorldDirection(adelante);
    adelante.y = 0;
    if (adelante.lengthSq() < 1e-6) {
      adelante.set(0, 0, -1);
    } else {
      adelante.normalize();
    }
    derecha.crossVectors(adelante, ARRIBA).normalize();

    // W (z = -1) avanza hacia donde mira la cámara y D (x = 1) va a la derecha.
    destino.set(0, 0, 0)
      .addScaledVector(adelante, -entrada.mover.z)
      .addScaledVector(derecha, entrada.mover.x);
    if (destino.lengthSq() > 1) {
      destino.normalize();
    }

    const hayMovimiento = entrada.mover.x !== 0 || entrada.mover.z !== 0;
    const tasa = hayMovimiento ? ACELERACION : FRENADA;
    const pasoVelocidad = tasa * paso;
    velocidad.x = acercar(velocidad.x, destino.x * VELOCIDAD_MAXIMA, pasoVelocidad);
    velocidad.y = acercar(velocidad.y, destino.z * VELOCIDAD_MAXIMA, pasoVelocidad);

    if (entrada.saltar && enSuelo) {
      velocidadY = FUERZA_SALTO;
      enSuelo = false;
    }
    if (!enSuelo) {
      velocidadY -= GRAVEDAD * paso;
    }

    // En el suelo se pide un descenso pequeño para que el autostep y el snap funcionen.
    const desplazamientoY = enSuelo ? -DESCENSO_SUELO : velocidadY * paso;
    const resultado = cuerpo.mover(velocidad.x * paso, desplazamientoY, velocidad.y * paso);

    const objeto = robot.objeto;
    objeto.position.set(resultado.x, resultado.y, resultado.z);
    enSuelo = resultado.enSuelo;
    if (enSuelo && velocidadY < 0) {
      velocidadY = 0;
    }

    if (objeto.position.y < ALTURA_CAIDA) {
      cuerpo.reaparecer(puntoAparicion);
      objeto.position.copy(puntoAparicion);
      velocidad.set(0, 0);
      velocidadY = 0;
      enSuelo = true;
    }

    const rapidez = velocidad.length();
    if (rapidez > 0.001) {
      const objetivoAngulo = Math.atan2(velocidad.x, velocidad.y);
      const diferencia = normalizarAngulo(objetivoAngulo - angulo);
      const giro = Math.min(VELOCIDAD_GIRO * paso, Math.abs(diferencia));
      angulo += Math.sign(diferencia) * giro;
      objeto.rotation.y = angulo;
    }

    if (!enSuelo) {
      robot.cambiarAnimacion("Jump");
    } else if (rapidez < UMBRAL_ANDAR) {
      robot.cambiarAnimacion("Idle");
    } else if (rapidez < UMBRAL_CORRER) {
      robot.cambiarAnimacion("Walking");
    } else {
      robot.cambiarAnimacion("Running");
    }
  }

  return { actualizar };
}
