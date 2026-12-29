import type * as THREE from "three";

// Crea un panel en una esquina de la pantalla (HTML encima del lienzo).
// Mide los fotogramas dibujados por segundo y muestra llamadas y triángulos del render.
export function crearContadorFps(renderer: THREE.WebGLRenderer): () => void {
  const elemento = document.createElement("div");
  elemento.style.position = "fixed";
  elemento.style.top = "8px";
  elemento.style.left = "8px";
  elemento.style.padding = "4px 8px";
  elemento.style.background = "rgba(0, 0, 0, 0.6)";
  elemento.style.color = "#0f0";
  elemento.style.fontFamily = "monospace";
  elemento.style.fontSize = "14px";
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

  // Se llama una vez por fotograma dibujado para actualizar la cuenta.
  return () => {
    fotogramas += 1;
    const ahora = performance.now();
    const transcurrido = ahora - ultimoSegundo;
    if (transcurrido >= 1000) {
      const fps = Math.round((fotogramas * 1000) / transcurrido);
      const { calls, triangles } = renderer.info.render;
      elemento.textContent = `${fps} fps · ${calls} llamadas · ${triangles} triángulos`;
      fotogramas = 0;
      ultimoSegundo = ahora;
    }
  };
}
