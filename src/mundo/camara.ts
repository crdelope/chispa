import * as THREE from "three";
import {
  CAMARA_ALTURA,
  CAMARA_DISTANCIA,
  CAMARA_GIRO_INICIAL,
  CAMARA_INCLINACION_INICIAL,
  CAMARA_INCLINACION_MAX,
  CAMARA_INCLINACION_MIN,
  CAMARA_SUAVIZADO,
} from "../config";
import type { Entrada } from "../nucleo/entrada";

export interface ControlCamara {
  actualizar: (entrada: Entrada, paso: number) => void;
}

export function crearCamara(
  camara: THREE.PerspectiveCamera,
  objetivo: THREE.Object3D,
): ControlCamara {
  let giro = CAMARA_GIRO_INICIAL;
  let inclinacion = CAMARA_INCLINACION_INICIAL;
  const posicionSuave = objetivo.position.clone();
  const puntoMira = new THREE.Vector3();

  function actualizar(entrada: Entrada, paso: number): void {
    giro -= entrada.girarCamara;
    inclinacion = Math.min(
      CAMARA_INCLINACION_MAX,
      Math.max(CAMARA_INCLINACION_MIN, inclinacion + entrada.inclinarCamara),
    );

    // El suavizado exponencial da el mismo retardo para cualquier paso de tiempo.
    const factor = 1 - Math.exp(-CAMARA_SUAVIZADO * paso);
    posicionSuave.lerp(objetivo.position, factor);

    const distanciaHorizontal = Math.cos(inclinacion) * CAMARA_DISTANCIA;
    camara.position.set(
      posicionSuave.x + Math.sin(giro) * distanciaHorizontal,
      posicionSuave.y + CAMARA_ALTURA + Math.sin(inclinacion) * CAMARA_DISTANCIA,
      posicionSuave.z + Math.cos(giro) * distanciaHorizontal,
    );

    puntoMira.set(
      posicionSuave.x,
      posicionSuave.y + CAMARA_ALTURA,
      posicionSuave.z,
    );
    camara.lookAt(puntoMira);
  }

  return { actualizar };
}
