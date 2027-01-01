import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { crearTexturaLosas } from "./texturas";

const SUPERFICIES_ANDABLES = new Set([
  "Cubierta",
  "Tarima",
  "Terraza",
  "Rampa",
  "Isla",
  "Puente",
]);

export interface MarcasAzotea {
  apariciones: THREE.Vector3[];
  chispa: THREE.Vector3 | null;
  turbos: THREE.Vector3[];
  muelles: THREE.Vector3[];
  ascensor: THREE.Vector3[];
  plataformaAscensor: THREE.Object3D | null;
}

// Carga la azotea desde el GLB y devuelve las marcas especiales (por userData.tipo).
export async function cargarAzotea(escena: THREE.Scene): Promise<MarcasAzotea> {
  const cargador = new GLTFLoader();
  // La ruta usa BASE_URL para que funcione con base: "./" en Vite.
  const ruta = `${import.meta.env.BASE_URL}modelos/azotea.glb`;
  const gltf = await cargador.loadAsync(ruta);

  escena.add(gltf.scene);

  const losas = crearTexturaLosas();

  const marcas: MarcasAzotea = {
    apariciones: [],
    chispa: null,
    turbos: [],
    muelles: [],
    ascensor: [],
    plataformaAscensor: null,
  };

  gltf.scene.traverse((objeto) => {
    // Activa sombras en todas las mallas.
    if ((objeto as THREE.Mesh).isMesh) {
      const malla = objeto as THREE.Mesh;
      malla.castShadow = true;
      malla.receiveShadow = true;

      const material = malla.material;
      const materiales = Array.isArray(material) ? material : [material];
      for (const mat of materiales) {
        if (mat instanceof THREE.MeshStandardMaterial && SUPERFICIES_ANDABLES.has(mat.name)) {
          mat.map = losas.map;
          mat.normalMap = losas.normalMap;
          mat.roughnessMap = losas.roughnessMap;
          mat.roughness = 1;
          mat.needsUpdate = true;
        }
      }
    }

    // La plataforma móvil del ascensor se distingue por la propiedad "movil" (no por nombre).
    if (objeto.userData.movil === "ascensor") {
      marcas.plataformaAscensor = objeto;
    }

    // Lee la marca por tipo (sin buscar por nombre) y guarda su posición en mundo.
    const tipo = objeto.userData.tipo;
    if (typeof tipo !== "string") {
      return;
    }

    const posicion = new THREE.Vector3();
    objeto.getWorldPosition(posicion);

    switch (tipo) {
      case "aparicion":
        marcas.apariciones.push(posicion);
        break;
      case "chispa":
        marcas.chispa = posicion;
        break;
      case "turbo":
        marcas.turbos.push(posicion);
        break;
      case "muelle":
        marcas.muelles.push(posicion);
        break;
      case "ascensor":
        marcas.ascensor.push(posicion);
        break;
      default:
        break;
    }
  });

  // Ordena los puntos del ascensor por altura: [abajo, arriba].
  marcas.ascensor.sort((a, b) => a.y - b.y);

  console.log("Marcas de la azotea:", {
    apariciones: marcas.apariciones.length,
    chispa: marcas.chispa ? 1 : 0,
    turbos: marcas.turbos.length,
    muelles: marcas.muelles.length,
    ascensor: marcas.ascensor.length,
  });

  return marcas;
}
