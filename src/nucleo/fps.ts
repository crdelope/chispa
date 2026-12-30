import type * as THREE from "three";
import type { MedidasFotograma } from "./bucle";

// Crea un panel en una esquina de la pantalla (HTML encima del lienzo).
// Mide los fotogramas dibujados por segundo y muestra llamadas y triángulos del render.
export function crearContadorFps(
  renderer: THREE.WebGLRenderer,
): (medidas: MedidasFotograma) => void {
  const elemento = document.createElement("div");
  elemento.style.position = "fixed";
  elemento.style.top = "8px";
  elemento.style.left = "8px";
  elemento.style.padding = "4px 8px";
  elemento.style.background = "rgba(0, 0, 0, 0.6)";
  elemento.style.color = "#0f0";
  elemento.style.fontFamily = "monospace";
  elemento.style.fontSize = "14px";
  elemento.style.whiteSpace = "pre-line";
  elemento.style.zIndex = "1000";
  elemento.style.pointerEvents = "none";
  elemento.textContent = "0 fps · 0 llamadas · 0 triángulos";
  document.body.appendChild(elemento);

  let visible = true;
  window.addEventListener("keydown", (evento) => {
    if (evento.key === "F3") {
      evento.preventDefault();
      visible = !visible;
      elemento.style.display = visible ? "block" : "none";
    }
  });

  let fotogramas = 0;
  let ultimoSegundo = performance.now();
  let fps = 0;
  let maxLogica = 0;
  let maxDibujo = 0;
  let maxPasos = 0;

  // Se llama una vez por fotograma dibujado para actualizar la cuenta y los tiempos.
  return (medidas: MedidasFotograma) => {
    fotogramas += 1;
    maxLogica = Math.max(maxLogica, medidas.logicaMs);
    maxDibujo = Math.max(maxDibujo, medidas.dibujoMs);
    maxPasos = Math.max(maxPasos, medidas.pasos);

    const ahora = performance.now();
    const transcurrido = ahora - ultimoSegundo;
    if (transcurrido >= 1000) {
      fps = Math.round((fotogramas * 1000) / transcurrido);
      fotogramas = 0;
      ultimoSegundo = ahora;
      maxLogica = 0;
      maxDibujo = 0;
      maxPasos = 0;
    }

    const { calls, triangles } = renderer.info.render;
    const { geometries, textures } = renderer.info.memory;
    elemento.textContent =
      `${fps} fps · ${calls} llamadas · ${triangles} triángulos\n` +
      `Lógica ${medidas.logicaMs.toFixed(1)} ms (máx ${maxLogica.toFixed(1)}) · ` +
      `Dibujo ${medidas.dibujoMs.toFixed(1)} ms (máx ${maxDibujo.toFixed(1)}) · ` +
      `${medidas.pasos} pasos (máx ${maxPasos})\n` +
      `Geometrías ${geometries} · Texturas ${textures}`;
  };
}
