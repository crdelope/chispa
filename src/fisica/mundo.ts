import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import RAPIER from "@dimforge/rapier3d-compat";
import {
  AUTOSTEP_MAX,
  AUTOSTEP_MIN_ANCHO,
  CAPSULA_ALTURA,
  CAPSULA_RADIO,
  SNAP_SUELO,
} from "../config";

export interface PosicionRobot {
  x: number;
  y: number;
  z: number;
  enSuelo: boolean;
}

export interface CuerpoPersonaje {
  mover: (dx: number, dy: number, dz: number) => PosicionRobot;
  reaparecer: (posicion: THREE.Vector3) => void;
}

export interface MundoFisico {
  crearCuerpoPersonaje: (posicion: THREE.Vector3) => CuerpoPersonaje;
  paso: () => void;
}

function recogerGeometriasColision(escena: THREE.Object3D): THREE.BufferGeometry[] {
  const geometrias: THREE.BufferGeometry[] = [];
  escena.updateMatrixWorld(true);

  escena.traverse((objeto) => {
    const malla = objeto as THREE.Mesh;
    if (!malla.isMesh || objeto.userData.colision !== 1) {
      return;
    }

    // Solo se conservan posiciones e índices, para no fallar si los atributos varían.
    const geometria = malla.geometry.clone();
    const soloPosicion = new THREE.BufferGeometry();
    const posicion = geometria.getAttribute("position");
    soloPosicion.setAttribute("position", posicion.clone());

    const indice = geometria.getIndex();
    if (indice) {
      soloPosicion.setIndex(indice.clone());
    } else {
      // Genera índices secuenciales si la geometría no los trae.
      const cuenta = posicion.count;
      const indices = new Array<number>(cuenta);
      for (let i = 0; i < cuenta; i += 1) {
        indices[i] = i;
      }
      soloPosicion.setIndex(indices);
    }

    soloPosicion.applyMatrix4(malla.matrixWorld);
    geometrias.push(soloPosicion);
  });

  return geometrias;
}

export async function crearMundoFisico(escena: THREE.Scene): Promise<MundoFisico> {
  await RAPIER.init();
  const mundo = new RAPIER.World({ x: 0, y: 0, z: 0 });

  const geometrias = recogerGeometriasColision(escena);
  const fusionada = mergeGeometries(geometrias, false);
  if (!fusionada) {
    throw new Error("No se pudo crear el collider de la azotea");
  }

  const posiciones = new Float32Array(fusionada.getAttribute("position").array);
  const indice = fusionada.getIndex();
  if (!indice) {
    throw new Error("La geometría fusionada no tiene índices");
  }
  const indices = Uint32Array.from(indice.array);

  const colliderAzoteaDesc = RAPIER.ColliderDesc.trimesh(posiciones, indices);
  mundo.createCollider(colliderAzoteaDesc);

  // halfHeight es la mitad del cilindro central (sin contar los casquetes).
  const halfHeight = CAPSULA_ALTURA / 2 - CAPSULA_RADIO;

  function crearCuerpoPersonaje(posicion: THREE.Vector3): CuerpoPersonaje {
    const centroY = posicion.y + halfHeight + CAPSULA_RADIO;
    const cuerpoDesc = RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(
      posicion.x,
      centroY,
      posicion.z,
    );
    const cuerpo = mundo.createRigidBody(cuerpoDesc);
    const colliderDesc = RAPIER.ColliderDesc.capsule(halfHeight, CAPSULA_RADIO);
    const collider = mundo.createCollider(colliderDesc, cuerpo);

    const controlador = mundo.createCharacterController(0.01);
    controlador.enableAutostep(AUTOSTEP_MAX, AUTOSTEP_MIN_ANCHO, true);
    controlador.enableSnapToGround(SNAP_SUELO);
    controlador.setApplyImpulsesToDynamicBodies(false);

    const centro = { x: posicion.x, y: centroY, z: posicion.z };
    const siguiente = { x: posicion.x, y: centroY, z: posicion.z };
    const deseado = { x: 0, y: 0, z: 0 };
    const resultado: PosicionRobot = {
      x: posicion.x,
      y: posicion.y,
      z: posicion.z,
      enSuelo: true,
    };

    function mover(
      dx: number,
      dy: number,
      dz: number,
    ): PosicionRobot {
      // El autostep falla si en el mismo movimiento se pide caer mucho:
      // en el suelo se usa un descenso pequeño (-DESCENSO_SUELO).
      deseado.x = dx;
      deseado.y = dy;
      deseado.z = dz;
      controlador.computeColliderMovement(collider, deseado);
      const movimiento = controlador.computedMovement();
      siguiente.x = centro.x + movimiento.x;
      siguiente.y = centro.y + movimiento.y;
      siguiente.z = centro.z + movimiento.z;
      cuerpo.setNextKinematicTranslation(siguiente);
      centro.x = siguiente.x;
      centro.y = siguiente.y;
      centro.z = siguiente.z;
      // world.step() se llama una vez por paso desde el bucle principal.
      resultado.x = siguiente.x;
      resultado.y = siguiente.y - (halfHeight + CAPSULA_RADIO);
      resultado.z = siguiente.z;
      resultado.enSuelo = controlador.computedGrounded();
      return resultado;
    }

    function reaparecer(nuevaPosicion: THREE.Vector3): void {
      centro.x = nuevaPosicion.x;
      centro.y = nuevaPosicion.y + halfHeight + CAPSULA_RADIO;
      centro.z = nuevaPosicion.z;
      cuerpo.setTranslation(centro, true);
      cuerpo.setNextKinematicTranslation(centro);
      resultado.x = nuevaPosicion.x;
      resultado.y = nuevaPosicion.y;
      resultado.z = nuevaPosicion.z;
      resultado.enSuelo = true;
    }

    return { mover, reaparecer };
  }

  function paso(): void {
    mundo.step();
  }

  return { crearCuerpoPersonaje, paso };
}
