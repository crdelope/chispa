// Crea un contador de fps en una esquina de la pantalla (HTML encima del lienzo).
// Mide los fotogramas dibujados por segundo.
export function crearContadorFps(): () => void {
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
  elemento.textContent = "0 fps";
  document.body.appendChild(elemento);

  let fotogramas = 0;
  let ultimoSegundo = performance.now();

  // Se llama una vez por fotograma dibujado para actualizar la cuenta.
  return () => {
    fotogramas += 1;
    const ahora = performance.now();
    const transcurrido = ahora - ultimoSegundo;
    if (transcurrido >= 1000) {
      const fps = Math.round((fotogramas * 1000) / transcurrido);
      elemento.textContent = `${fps} fps`;
      fotogramas = 0;
      ultimoSegundo = ahora;
    }
  };
}
