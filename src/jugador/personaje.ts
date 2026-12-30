import * as THREE from "three";
import { clone as clonarConEsqueleto } from "three/addons/utils/SkeletonUtils.js";

const ALTURA_OBJETIVO = 1.8;
const DURACION_FUNDIDO = 0.3;
const MATERIAL_PRINCIPAL = "Main";

function prepararModelo(plantilla: THREE.Object3D): {
  modelo: THREE.Object3D;
  materialPrincipal: THREE.MeshStandardMaterial | null;
} {
  const modelo = clonarConEsqueleto(plantilla);
  let materialPrincipal: THREE.MeshStandardMaterial | null = null;

  modelo.traverse((nodo) => {
    const malla = nodo as THREE.Mesh;
    if (!malla.isMesh) {
      return;
    }

    malla.frustumCulled = false;
    malla.castShadow = true;
    malla.receiveShadow = true;

    const materiales = Array.isArray(malla.material) ? malla.material : [malla.material];
    const propios = materiales.map((material) => {
      if (material instanceof THREE.MeshStandardMaterial && material.name === MATERIAL_PRINCIPAL) {
        if (!materialPrincipal) {
          materialPrincipal = material.clone();
        }
        return materialPrincipal;
      }
      return material;
    });
    malla.material = Array.isArray(malla.material) ? propios : propios[0];
  });

  return { modelo, materialPrincipal };
}

function ajustarAltura(modelo: THREE.Object3D): void {
  modelo.updateMatrixWorld(true);
  const inversaModelo = new THREE.Matrix4().copy(modelo.matrixWorld).invert();
  const relativa = new THREE.Matrix4();
  const caja = new THREE.Box3();
  const vertice = new THREE.Vector3();

  modelo.traverse((nodo) => {
    const malla = nodo as THREE.Mesh;
    if (!malla.isMesh) {
      return;
    }

    const skinned = malla as THREE.SkinnedMesh;
    if (skinned.isSkinnedMesh) {
      skinned.skeleton.update();
    }

    relativa.multiplyMatrices(inversaModelo, malla.matrixWorld);
    const posiciones = malla.geometry.getAttribute("position");
    for (let i = 0; i < posiciones.count; i += 1) {
      // getVertexPosition aplica los huesos cuando la malla es skinned.
      malla.getVertexPosition(i, vertice);
      vertice.applyMatrix4(relativa);
      caja.expandByPoint(vertice);
    }
  });

  const altura = caja.max.y - caja.min.y;
  if (altura <= 0) {
    return;
  }

  const escala = ALTURA_OBJETIVO / altura;
  modelo.scale.setScalar(escala);
  modelo.position.y = -caja.min.y * escala;
}

export class Personaje {
  readonly objeto: THREE.Group;
  private readonly mixer: THREE.AnimationMixer;
  private readonly acciones = new Map<string, THREE.AnimationAction>();
  private readonly materialPrincipal: THREE.MeshStandardMaterial | null;
  private accionActual: THREE.AnimationAction | null = null;

  constructor(
    plantilla: THREE.Object3D,
    animaciones: THREE.AnimationClip[],
    color: number,
  ) {
    const { modelo, materialPrincipal } = prepararModelo(plantilla);
    ajustarAltura(modelo);

    this.objeto = new THREE.Group();
    this.objeto.add(modelo);
    this.materialPrincipal = materialPrincipal;
    this.ponerColor(color);

    this.mixer = new THREE.AnimationMixer(this.objeto);
    for (const clip of animaciones) {
      const accion = this.mixer.clipAction(clip);
      if (clip.name === "Jump") {
        accion.setLoop(THREE.LoopOnce, 1);
        accion.clampWhenFinished = true;
      }
      this.acciones.set(clip.name, accion);
    }
  }

  ponerColor(color: number): void {
    if (this.materialPrincipal) {
      this.materialPrincipal.color.setHex(color);
    }
  }

  cambiarAnimacion(nombre: string): void {
    const siguiente = this.acciones.get(nombre);
    if (!siguiente || siguiente === this.accionActual) {
      return;
    }

    siguiente.reset();
    siguiente.setEffectiveTimeScale(1);
    siguiente.setEffectiveWeight(1);
    siguiente.play();

    if (this.accionActual) {
      this.accionActual.crossFadeTo(siguiente, DURACION_FUNDIDO, false);
    }
    this.accionActual = siguiente;
  }

  actualizar(paso: number): void {
    this.mixer.update(paso);
  }
}
