import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export interface Escena {
  renderer: THREE.WebGLRenderer;
  escena: THREE.Scene;
  camara: THREE.PerspectiveCamera;
  controles: OrbitControls;
  cubo: THREE.Mesh;
}

export function crearEscena(contenedor: HTMLElement): Escena {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedor.appendChild(renderer.domElement);

  const escena = new THREE.Scene();
  escena.background = new THREE.Color(0x87ceeb);

  const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camara.position.set(6, 6, 6);
  camara.lookAt(0, 0, 0);

  const relleno = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8);
  escena.add(relleno);

  const sol = new THREE.DirectionalLight(0xffffff, 1.5);
  sol.position.set(5, 10, 5);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.camera.near = 0.5;
  sol.shadow.camera.far = 30;
  sol.shadow.camera.left = -10;
  sol.shadow.camera.right = 10;
  sol.shadow.camera.top = 10;
  sol.shadow.camera.bottom = -10;
  escena.add(sol);

  const suelo = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x888888 }),
  );
  suelo.rotation.x = -Math.PI / 2;
  suelo.receiveShadow = true;
  escena.add(suelo);

  const rejilla = new THREE.GridHelper(40, 40, 0x444444, 0x666666);
  rejilla.position.y = 0.01;
  escena.add(rejilla);

  const cubo = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0x00aaff }),
  );
  cubo.position.y = 0.5;
  cubo.castShadow = true;
  escena.add(cubo);

  const controles = new OrbitControls(camara, renderer.domElement);
  controles.target.set(0, 0.5, 0);
  controles.update();

  window.addEventListener("resize", () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { renderer, escena, camara, controles, cubo };
}
