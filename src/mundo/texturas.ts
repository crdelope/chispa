import * as THREE from "three";

export interface TexturaLosas {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const TAMANO_LIENZO = 256;
const METROS_POR_LOSA = 2.0;
const UV_UNIDAD_METROS = 4.0;
const ANCHO_JUNTA = 0.05;
const BICEL_JUNTA = 0.05;
const REPETICION = UV_UNIDAD_METROS / METROS_POR_LOSA;

function ruido(x: number, y: number): number {
  const valor = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return valor - Math.floor(valor);
}

function crearLienzo(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const lienzo = document.createElement("canvas");
  lienzo.width = TAMANO_LIENZO;
  lienzo.height = TAMANO_LIENZO;
  const ctx = lienzo.getContext("2d");
  if (!ctx) {
    throw new Error("No se pudo crear el contexto 2D del canvas");
  }
  return [lienzo, ctx];
}

function alturaEn(x: number, y: number, alturas: Float32Array): number {
  const xx = (x + TAMANO_LIENZO) % TAMANO_LIENZO;
  const yy = (y + TAMANO_LIENZO) % TAMANO_LIENZO;
  return alturas[yy * TAMANO_LIENZO + xx];
}

function configurar(textura: THREE.CanvasTexture, esColor: boolean): THREE.CanvasTexture {
  textura.wrapS = THREE.RepeatWrapping;
  textura.wrapT = THREE.RepeatWrapping;
  textura.repeat.set(REPETICION, REPETICION);
  if (esColor) {
    textura.colorSpace = THREE.SRGBColorSpace;
  }
  return textura;
}

// Genera las tres capas de unas losas de hormigón de 2 m a partir del mismo dibujo de altura.
export function crearTexturaLosas(): TexturaLosas {
  const [, ctxAltura] = crearLienzo();
  const imagenAltura = ctxAltura.createImageData(TAMANO_LIENZO, TAMANO_LIENZO);
  const alturas = new Float32Array(TAMANO_LIENZO * TAMANO_LIENZO);
  const metrosPorPixel = METROS_POR_LOSA / TAMANO_LIENZO;
  const mitadJunta = ANCHO_JUNTA / 2;

  for (let y = 0; y < TAMANO_LIENZO; y++) {
    for (let x = 0; x < TAMANO_LIENZO; x++) {
      const borde = Math.min(x, TAMANO_LIENZO - 1 - x, y, TAMANO_LIENZO - 1 - y);
      const distancia = (borde + 0.5) * metrosPorPixel;
      let base: number;
      if (distancia <= mitadJunta) {
        base = 0.12;
      } else if (distancia < mitadJunta + BICEL_JUNTA) {
        base = 0.12 + 0.88 * ((distancia - mitadJunta) / BICEL_JUNTA);
      } else {
        base = 1.0;
      }
      const grano = (ruido(x, y) - 0.5) * 0.08 + (ruido(Math.floor(x / 4), Math.floor(y / 4)) - 0.5) * 0.05;
      const altura = Math.max(0, Math.min(1, base + grano * base));
      const indice = y * TAMANO_LIENZO + x;
      alturas[indice] = altura;
      const gris = Math.round(altura * 255);
      const pixel = indice * 4;
      imagenAltura.data[pixel] = gris;
      imagenAltura.data[pixel + 1] = gris;
      imagenAltura.data[pixel + 2] = gris;
      imagenAltura.data[pixel + 3] = 255;
    }
  }
  ctxAltura.putImageData(imagenAltura, 0, 0);

  const [lienzoColor, ctxColor] = crearLienzo();
  const imagenColor = ctxColor.createImageData(TAMANO_LIENZO, TAMANO_LIENZO);
  const [lienzoNormal, ctxNormal] = crearLienzo();
  const imagenNormal = ctxNormal.createImageData(TAMANO_LIENZO, TAMANO_LIENZO);
  const [lienzoRugosidad, ctxRugosidad] = crearLienzo();
  const imagenRugosidad = ctxRugosidad.createImageData(TAMANO_LIENZO, TAMANO_LIENZO);

  for (let y = 0; y < TAMANO_LIENZO; y++) {
    for (let x = 0; x < TAMANO_LIENZO; x++) {
      const indice = y * TAMANO_LIENZO + x;
      const pixel = indice * 4;
      const altura = alturas[indice];
      const variacion = (ruido(x + 900, y + 300) - 0.5) * 14;

      const color = Math.max(0, Math.min(255, Math.round(140 + 100 * altura + variacion)));
      imagenColor.data[pixel] = color;
      imagenColor.data[pixel + 1] = color;
      imagenColor.data[pixel + 2] = color;
      imagenColor.data[pixel + 3] = 255;

      const dx = (alturaEn(x + 1, y, alturas) - alturaEn(x - 1, y, alturas)) * 2.5;
      const dy = (alturaEn(x, y + 1, alturas) - alturaEn(x, y - 1, alturas)) * 2.5;
      const longitud = Math.hypot(dx, dy, 1);
      imagenNormal.data[pixel] = Math.round(((-dx / longitud) * 0.5 + 0.5) * 255);
      imagenNormal.data[pixel + 1] = Math.round(((-dy / longitud) * 0.5 + 0.5) * 255);
      imagenNormal.data[pixel + 2] = Math.round(((1 / longitud) * 0.5 + 0.5) * 255);
      imagenNormal.data[pixel + 3] = 255;

      const rugosidad = Math.round(Math.max(0, Math.min(1, 0.82 + 0.18 * (1 - altura))) * 255);
      imagenRugosidad.data[pixel] = rugosidad;
      imagenRugosidad.data[pixel + 1] = rugosidad;
      imagenRugosidad.data[pixel + 2] = rugosidad;
      imagenRugosidad.data[pixel + 3] = 255;
    }
  }
  ctxColor.putImageData(imagenColor, 0, 0);
  ctxNormal.putImageData(imagenNormal, 0, 0);
  ctxRugosidad.putImageData(imagenRugosidad, 0, 0);

  return {
    map: configurar(new THREE.CanvasTexture(lienzoColor), true),
    normalMap: configurar(new THREE.CanvasTexture(lienzoNormal), false),
    roughnessMap: configurar(new THREE.CanvasTexture(lienzoRugosidad), false),
  };
}
