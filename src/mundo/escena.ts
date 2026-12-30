import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  PIXEL_RATIO_MAX,
  SOMBRAS_SUAVES,
  TAMANO_MAPA_SOMBRAS,
} from "../config";

export interface Escena {
  renderer: THREE.WebGLRenderer;
  escena: THREE.Scene;
  camara: THREE.PerspectiveCamera;
}

export function crearEscena(contenedor: HTMLElement): Escena {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, PIXEL_RATIO_MAX));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = SOMBRAS_SUAVES
    ? THREE.PCFSoftShadowMap
    : THREE.PCFShadowMap;
  contenedor.appendChild(renderer.domElement);

  const escena = new THREE.Scene();
  escena.background = new THREE.Color(0x87ceeb);

  // Posición inicial; la cámara en tercera persona la actualizará en cada paso.
  const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    200,
  );
  camara.position.set(18, 14, 18);
  camara.lookAt(0, 0, 0);

  // Relleno suave para que no tape las sombras; el tono de abajo aclara las nubes vistas desde abajo.
  const relleno = new THREE.HemisphereLight(0xffffff, 0xddeeff, 0.45);
  escena.add(relleno);

  // Sol que cubre con sombras toda la azotea y la isla (unos 24 m, isla hasta z ≈ -20).
  const sol = new THREE.DirectionalLight(0xffffff, 1.5);
  sol.position.set(10, 20, 10);
  sol.castShadow = true;
  sol.shadow.mapSize.set(TAMANO_MAPA_SOMBRAS, TAMANO_MAPA_SOMBRAS);
  sol.shadow.camera.near = 1;
  sol.shadow.camera.far = 70;
  sol.shadow.camera.left = -22;
  sol.shadow.camera.right = 22;
  sol.shadow.camera.top = 22;
  sol.shadow.camera.bottom = -22;
  // Corrige las ondas de "acné de sombra" en superficies planas.
  sol.shadow.bias = -0.0005;
  sol.shadow.normalBias = 0.03;
  escena.add(sol);

  // Mapa de entorno para que lo metálico refleje algo, sin sustituir el fondo de cielo.
  const pmrem = new THREE.PMREMGenerator(renderer);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  escena.environmentIntensity = 0.4;
  pmrem.dispose();

  window.addEventListener("resize", () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { renderer, escena, camara };
}
