import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import RAPIER from "@dimforge/rapier3d-compat";
import {
  ASCENSOR_PAUSA,
  ASCENSOR_VELOCIDAD,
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
  mover: (dx: number, dy: number, dz: number, ignorarAscensor?: boolean) => PosicionRobot;
  reaparecer: (posicion: THREE.Vector3) => void;
}

export interface AscensorFisico {
  actualizar: (paso: number, encima: boolean) => void;
  estaEncima: (posicion: THREE.Vector3) => boolean;
  corregirAscenso: (ascensoReal: number) => void;
  deltaY: number;
  centroX: number;
  centroZ: number;
  mitadX: number;
  mitadZ: number;
  ySuperior: number;
  yInferior: number;
  bajando: boolean;
}

type EstadoAscensor = "esperandoAbajo" | "subiendo" | "pausaArriba" | "bajando";

export interface MundoFisico {
  crearCuerpoPersonaje: (posicion: THREE.Vector3) => CuerpoPersonaje;
  crearAscensor: (
    plataforma: THREE.Object3D,
    yArriba: number,
  ) => AscensorFisico;
  paso: () => void;
}

function recogerGeometriasColision(escena: THREE.Object3D): THREE.BufferGeometry[] {
  const geometrias: THREE.BufferGeometry[] = [];
  escena.updateMatrixWorld(true);

  escena.traverse((objeto) => {
    const malla = objeto as THREE.Mesh;
    // Las piezas móviles (como el ascensor) tienen su propio cuerpo cinemático.
    if (!malla.isMesh || objeto.userData.colision !== 1 || objeto.userData.movil) {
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

  let colliderAscensor: RAPIER.Collider | null = null;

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
      ignorarAscensor = false,
    ): PosicionRobot {
      // El autostep falla si en el mismo movimiento se pide caer mucho:
      // en el suelo se usa un descenso pequeño (-DESCENSO_SUELO).
      deseado.x = dx;
      deseado.y = dy;
      deseado.z = dz;
      // Si el robot está debajo, la plataforma no cuenta como obstáculo al apartarlo.
      const colAsc = ignorarAscensor ? colliderAscensor : null;
      controlador.computeColliderMovement(
        collider,
        deseado,
        undefined,
        undefined,
        colAsc ? (otro: RAPIER.Collider) => otro.handle !== colAsc.handle : undefined,
      );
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

  function crearAscensor(
    plataforma: THREE.Object3D,
    yArriba: number,
  ): AscensorFisico {
    plataforma.updateMatrixWorld(true);
    const caja = new THREE.Box3().setFromObject(plataforma);
    const tamano = new THREE.Vector3();
    const centroCaja = new THREE.Vector3();
    caja.getSize(tamano);
    caja.getCenter(centroCaja);

    const mitadX = tamano.x / 2;
    const mitadY = tamano.y / 2;
    const mitadZ = tamano.z / 2;
    const yInferiorLocal = caja.min.y - plataforma.position.y;
    const ySuperiorLocal = caja.max.y - plataforma.position.y;

    // Abajo espera en su posición inicial y arriba la superficie queda en la marca de arriba.
    const yBase = plataforma.position.y;
    const yCima = yArriba - ySuperiorLocal;

    const cuerpoDesc = RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(
      centroCaja.x,
      centroCaja.y,
      centroCaja.z,
    );
    const cuerpo = mundo.createRigidBody(cuerpoDesc);
    const colliderDesc = RAPIER.ColliderDesc.cuboid(mitadX, mitadY, mitadZ);
    colliderAscensor = mundo.createCollider(colliderDesc, cuerpo);

    let estadoActual: EstadoAscensor = "esperandoAbajo";
    let pausa = 0;
    const estado: AscensorFisico = {
      actualizar: () => undefined,
      estaEncima: () => false,
      corregirAscenso: () => undefined,
      deltaY: 0,
      centroX: centroCaja.x,
      centroZ: centroCaja.z,
      mitadX,
      mitadZ,
      ySuperior: plataforma.position.y + ySuperiorLocal,
      yInferior: plataforma.position.y + yInferiorLocal,
      bajando: false,
    };

    function moverPlataformaA(yNueva: number): void {
      const yAnterior = plataforma.position.y;
      plataforma.position.y = yNueva;
      // Mueve el cuerpo cinemático; el world.step() lo aplica una sola vez en mundo.paso().
      const centroY = plataforma.position.y + yInferiorLocal + mitadY;
      cuerpo.setNextKinematicTranslation({ x: centroCaja.x, y: centroY, z: centroCaja.z });
      plataforma.updateMatrixWorld(true);

      estado.deltaY = plataforma.position.y - yAnterior;
      estado.ySuperior = plataforma.position.y + ySuperiorLocal;
      estado.yInferior = plataforma.position.y + yInferiorLocal;
      estado.bajando = estado.deltaY < -0.0001;
    }

    function estaEncima(posicion: THREE.Vector3): boolean {
      const dentroX = Math.abs(posicion.x - estado.centroX) <= estado.mitadX;
      const dentroZ = Math.abs(posicion.z - estado.centroZ) <= estado.mitadZ;
      const enAltura = posicion.y >= estado.ySuperior - 0.05 && posicion.y <= estado.ySuperior + 0.25;
      return dentroX && dentroZ && enAltura;
    }

    function actualizar(pasoTiempo: number, encima: boolean): void {
      switch (estadoActual) {
        case "esperandoAbajo":
          moverPlataformaA(yBase);
          if (encima) {
            estadoActual = "subiendo";
          }
          break;
        case "subiendo": {
          let yNueva = plataforma.position.y + ASCENSOR_VELOCIDAD * pasoTiempo;
          if (yNueva >= yCima) {
            yNueva = yCima;
            estadoActual = "pausaArriba";
            pausa = ASCENSOR_PAUSA;
          }
          moverPlataformaA(yNueva);
          break;
        }
        case "pausaArriba":
          pausa = Math.max(0, pausa - pasoTiempo);
          moverPlataformaA(plataforma.position.y);
          if (pausa <= 0) {
            estadoActual = "bajando";
          }
          break;
        case "bajando": {
          let yNueva = plataforma.position.y - ASCENSOR_VELOCIDAD * pasoTiempo;
          if (yNueva <= yBase) {
            yNueva = yBase;
            estadoActual = "esperandoAbajo";
          }
          moverPlataformaA(yNueva);
          break;
        }
      }
    }

    function corregirAscenso(ascensoReal: number): void {
      // Tolerancia de 0,01 m: solo se corrige si algo impide de verdad la subida del robot.
      const exceso = estado.deltaY - ascensoReal;
      if (exceso <= 0.01 || estadoActual !== "subiendo") {
        return;
      }
      moverPlataformaA(plataforma.position.y - exceso);
      estadoActual = "pausaArriba";
      pausa = ASCENSOR_PAUSA;
    }

    estado.actualizar = actualizar;
    estado.estaEncima = estaEncima;
    estado.corregirAscenso = corregirAscenso;
    return estado;
  }

  function paso(): void {
    mundo.step();
  }

  return { crearCuerpoPersonaje, crearAscensor, paso };
}
