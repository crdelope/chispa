import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";
import {
  ACELERACION,
  ALTURA_CAIDA,
  ASCENSOR_EMPUJE_VELOCIDAD,
  CAPSULA_ALTURA,
  CAPSULA_RADIO,
  DESCENSO_SUELO,
  EMBESTIDA_DURACION,
  EMBESTIDA_RECARGA,
  EMBESTIDA_VELOCIDAD,
  FRENADA,
  FUERZA_SALTO,
  GRAVEDAD,
  MEMORIA_SALTO,
  MUELLE_FUERZA,
  MUELLE_RADIO,
  TIEMPO_COYOTE,
  UMBRAL_ANDAR,
  UMBRAL_CORRER,
  VELOCIDAD_GIRO,
  VELOCIDAD_MAXIMA,
} from "../config";
import type { Personaje } from "./personaje";
import type { AscensorFisico, CuerpoPersonaje } from "../fisica/mundo";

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
  muelles: THREE.Vector3[],
  ascensor: AscensorFisico | null = null,
): ControlRobot {
  const velocidad = new THREE.Vector2();
  const adelante = new THREE.Vector3();
  const derecha = new THREE.Vector3();
  const destino = new THREE.Vector3();
  let velocidadY = 0;
  let enSuelo = true;
  let angulo = robot.objeto.rotation.y;
  let tiempoCoyote = 0;
  let memoriaSalto = 0;
  let tiempoEmbestida = 0;
  let recargaEmbestida = 0;

  function actualizar(entrada: Entrada, paso: number): void {
    camara.getWorldDirection(adelante);
    adelante.y = 0;
    if (adelante.lengthSq() < 1e-6) {
      adelante.set(0, 0, -1);
    } else {
      adelante.normalize();
    }
    derecha.crossVectors(adelante, ARRIBA).normalize();

    if (recargaEmbestida > 0) {
      recargaEmbestida = Math.max(0, recargaEmbestida - paso);
    }
    if (entrada.embestir && tiempoEmbestida <= 0 && recargaEmbestida <= 0) {
      tiempoEmbestida = EMBESTIDA_DURACION;
      recargaEmbestida = EMBESTIDA_RECARGA;
      // La embestida va hacia donde mira el robot.
      velocidad.x = Math.sin(angulo) * EMBESTIDA_VELOCIDAD;
      velocidad.y = Math.cos(angulo) * EMBESTIDA_VELOCIDAD;
    }
    const embistiendo = tiempoEmbestida > 0;

    // W (z = -1) avanza hacia donde mira la cámara y D (x = 1) va a la derecha.
    destino.set(0, 0, 0)
      .addScaledVector(adelante, -entrada.mover.z)
      .addScaledVector(derecha, entrada.mover.x);
    if (destino.lengthSq() > 1) {
      destino.normalize();
    }

    const hayMovimiento = entrada.mover.x !== 0 || entrada.mover.z !== 0;
    if (!embistiendo) {
      const tasa = hayMovimiento ? ACELERACION : FRENADA;
      const pasoVelocidad = tasa * paso;
      velocidad.x = acercar(velocidad.x, destino.x * VELOCIDAD_MAXIMA, pasoVelocidad);
      velocidad.y = acercar(velocidad.y, destino.z * VELOCIDAD_MAXIMA, pasoVelocidad);
    }

    // Ascensor: la plataforma ya se movió este paso; si el robot va encima, la acompaña.
    const yPiesAnteriores = robot.objeto.position.y;
    let llevaAscensor = false;
    let ignorarAscensor = false;
    let empujeX = 0;
    let empujeZ = 0;
    if (ascensor) {
      const dxCentro = robot.objeto.position.x - ascensor.centroX;
      const dzCentro = robot.objeto.position.z - ascensor.centroZ;
      const dentroX = Math.abs(dxCentro) <= ascensor.mitadX;
      const dentroZ = Math.abs(dzCentro) <= ascensor.mitadZ;
      const ySuperiorPrevio = ascensor.ySuperior - ascensor.deltaY;
      const alturaSuperficie = yPiesAnteriores >= ySuperiorPrevio - 0.05
        && yPiesAnteriores <= ySuperiorPrevio + 0.25;
      llevaAscensor = enSuelo && dentroX && dentroZ && alturaSuperficie;

      // Si está debajo (o la plataforma baja sobre él), se aparta hacia el lado más cercano
      // en la dirección centro -> robot y la plataforma no cuenta como obstáculo.
      const cabeza = yPiesAnteriores + CAPSULA_ALTURA;
      const porDebajo = dentroX && dentroZ && yPiesAnteriores < ascensor.ySuperior - 0.05;
      const peligro = (ascensor.bajando || ascensor.yInferior < cabeza)
        && ascensor.yInferior < cabeza + 0.4;
      if (porDebajo && peligro && !llevaAscensor) {
        ignorarAscensor = true;
        let hx = dxCentro;
        let hz = dzCentro;
        const distH = Math.hypot(hx, hz);
        if (distH < 0.0001) {
          hx = 1;
          hz = 0;
        } else {
          hx /= distH;
          hz /= distH;
        }
        // Distancia restante para sacar toda la cápsula de la huella en esa dirección.
        const margen = CAPSULA_RADIO + 0.1;
        const tx = Math.abs(hx) > 0.0001 ? (ascensor.mitadX + margen) / Math.abs(hx) : Infinity;
        const tz = Math.abs(hz) > 0.0001 ? (ascensor.mitadZ + margen) / Math.abs(hz) : Infinity;
        const restante = Math.max(0, Math.min(tx, tz) - distH);
        const pasoEmpuje = Math.min(restante, ASCENSOR_EMPUJE_VELOCIDAD * paso);
        empujeX = hx * pasoEmpuje;
        empujeZ = hz * pasoEmpuje;
      }
    }

    // Tiempo coyote y memoria de salto: margen antes y después de tocar el suelo.
    if (enSuelo) {
      tiempoCoyote = TIEMPO_COYOTE;
    } else {
      tiempoCoyote = Math.max(0, tiempoCoyote - paso);
    }
    if (entrada.saltar) {
      memoriaSalto = MEMORIA_SALTO;
    } else {
      memoriaSalto = Math.max(0, memoriaSalto - paso);
    }
    const puedeSaltar = tiempoCoyote > 0 && !embistiendo;
    if (memoriaSalto > 0 && puedeSaltar) {
      velocidadY = FUERZA_SALTO;
      enSuelo = false;
      tiempoCoyote = 0;
      memoriaSalto = 0;
      llevaAscensor = false;
    }
    if (!enSuelo) {
      velocidadY -= GRAVEDAD * paso;
    }

    // En el suelo se pide un descenso pequeño para que el autostep y el snap funcionen.
    let desplazamientoY = enSuelo ? -DESCENSO_SUELO : velocidadY * paso;
    if (llevaAscensor) {
      // Acompaña exactamente el movimiento vertical de la plataforma.
      desplazamientoY = ascensor?.deltaY ?? 0;
    }
    const resultado = cuerpo.mover(
      velocidad.x * paso + empujeX,
      desplazamientoY,
      velocidad.y * paso + empujeZ,
      ignorarAscensor,
    );

    // Si algo impide subir al robot que va encima, la plataforma se para a su altura real.
    if (llevaAscensor && ascensor && ascensor.deltaY > 0) {
      const subidaReal = resultado.y - yPiesAnteriores;
      if (ascensor.deltaY - subidaReal > 0.01) {
        ascensor.corregirAscenso(subidaReal);
      }
    }

    const objeto = robot.objeto;
    objeto.position.set(resultado.x, resultado.y, resultado.z);
    enSuelo = resultado.enSuelo;
    if (enSuelo && velocidadY < 0) {
      velocidadY = 0;
    }

    // Muelle: si pisa uno en el suelo, sale lanzado hacia arriba.
    if (enSuelo) {
      for (const muelle of muelles) {
        const dx = objeto.position.x - muelle.x;
        const dz = objeto.position.z - muelle.z;
        if (dx * dx + dz * dz <= MUELLE_RADIO * MUELLE_RADIO) {
          velocidadY = MUELLE_FUERZA;
          enSuelo = false;
          tiempoCoyote = 0;
          memoriaSalto = 0;
          break;
        }
      }
    }

    if (objeto.position.y < ALTURA_CAIDA) {
      cuerpo.reaparecer(puntoAparicion);
      objeto.position.copy(puntoAparicion);
      velocidad.set(0, 0);
      velocidadY = 0;
      enSuelo = true;
      tiempoCoyote = 0;
      memoriaSalto = 0;
      tiempoEmbestida = 0;
      recargaEmbestida = 0;
    }

    const rapidez = velocidad.length();
    if (rapidez > 0.001) {
      const objetivoAngulo = Math.atan2(velocidad.x, velocidad.y);
      const diferencia = normalizarAngulo(objetivoAngulo - angulo);
      const giro = Math.min(VELOCIDAD_GIRO * paso, Math.abs(diferencia));
      angulo += Math.sign(diferencia) * giro;
      objeto.rotation.y = angulo;
    }

    if (embistiendo) {
      robot.cambiarAnimacion("Punch");
      tiempoEmbestida = Math.max(0, tiempoEmbestida - paso);
    } else if (!enSuelo) {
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
