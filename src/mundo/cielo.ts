import * as THREE from "three";

const COLOR_CIMA = 0x1464c8;
const COLOR_HORIZONTE = 0xbfe6ff;
const RADIO_CIELO = 120;
const NUM_NUBES = 48;
const NUBES_ALTAS = 16;
const OVALOS_POR_NUBE = 3;

// Genera números pseudoaleatorios deterministas para que las nubes salgan siempre igual.
function crearAzar(semilla: number): () => number {
  let estado = semilla;
  return () => {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    return estado / 0x100000000;
  };
}

// Añade la cúpula con degradado, la niebla del horizonte y las nubes instanciadas.
export function anadirCielo(escena: THREE.Scene): void {
  escena.background = new THREE.Color(COLOR_HORIZONTE);
  escena.fog = new THREE.Fog(COLOR_HORIZONTE, 35, 90);

  const geometriaCielo = new THREE.SphereGeometry(RADIO_CIELO, 32, 24);
  const posiciones = geometriaCielo.getAttribute("position");
  const colores = new Float32Array(posiciones.count * 3);
  const cima = new THREE.Color(COLOR_CIMA);
  const horizonte = new THREE.Color(COLOR_HORIZONTE);
  const mezclaColor = new THREE.Color();

  for (let i = 0; i < posiciones.count; i += 1) {
    const altura = posiciones.getY(i) / RADIO_CIELO;
    const t = THREE.MathUtils.smoothstep(altura, -0.05, 0.65);
    mezclaColor.copy(horizonte).lerp(cima, t);
    colores[i * 3] = mezclaColor.r;
    colores[i * 3 + 1] = mezclaColor.g;
    colores[i * 3 + 2] = mezclaColor.b;
  }
  geometriaCielo.setAttribute("color", new THREE.BufferAttribute(colores, 3));

  const cielo = new THREE.Mesh(
    geometriaCielo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
  );
  escena.add(cielo);

  const geometriaNube = new THREE.IcosahedronGeometry(1, 1);
  const materialNube = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
  });
  const nubes = new THREE.InstancedMesh(
    geometriaNube,
    materialNube,
    NUM_NUBES * OVALOS_POR_NUBE,
  );
  const azar = crearAzar(20261229);
  const objeto = new THREE.Object3D();
  const tono = new THREE.Color();
  let instancia = 0;

  for (let n = 0; n < NUM_NUBES; n += 1) {
    // Las primeras nubes van altas y lejos (fuera de la órbita de la cámara), las demás alrededor y abajo.
    const alta = n < NUBES_ALTAS;
    const angulo = azar() * Math.PI * 2;
    const distancia = alta ? 38 + azar() * 32 : 20 + azar() * 55;
    const centroX = Math.cos(angulo) * distancia;
    const centroY = alta ? 14 + azar() * 16 : -28 + azar() * 32;
    const centroZ = Math.sin(angulo) * distancia;
    const giro = azar() * Math.PI * 2;
    const inclinacion = (azar() - 0.5) * 0.4;
    const cos = Math.cos(giro);
    const sin = Math.sin(giro);

    const brillo = 0.88 + azar() * 0.12;
    tono.setRGB(brillo, brillo, Math.min(1, brillo + azar() * 0.05));

    for (let o = 0; o < OVALOS_POR_NUBE; o += 1) {
      const central = o === 0;
      const lado = o === 1 ? -1 : 1;
      const tamano = central ? 3 + azar() * 2.5 : 1.4 + azar() * 1.6;
      const desfX = central ? (azar() - 0.5) * 0.6 : lado * (2 + azar() * 1.5);
      const desfY = central ? 0 : (azar() - 0.5) * 0.8;
      const desfZ = central ? (azar() - 0.5) * 0.6 : (azar() - 0.5) * 1.2;

      objeto.position.set(
        centroX + desfX * cos - desfZ * sin,
        centroY + desfY,
        centroZ + desfX * sin + desfZ * cos,
      );
      objeto.rotation.set(
        inclinacion,
        giro + (azar() - 0.5) * 0.5,
        (azar() - 0.5) * 0.3,
      );
      objeto.scale.set(
        tamano * (0.9 + azar() * 0.5),
        tamano * (0.3 + azar() * 0.25),
        tamano * (0.7 + azar() * 0.5),
      );
      objeto.updateMatrix();
      nubes.setMatrixAt(instancia, objeto.matrix);
      nubes.setColorAt(instancia, tono);
      instancia += 1;
    }
  }
  nubes.instanceMatrix.needsUpdate = true;
  if (nubes.instanceColor) {
    nubes.instanceColor.needsUpdate = true;
  }
  escena.add(nubes);
}
