/*
  Bucle de juego con paso fijo.

  La lógica avanza en pasos constantes de 1/60 s usando un acumulador de tiempo
  y requestAnimationFrame. El dibujo se hace una vez por fotograma, aparte de la
  lógica, para que renderizar no dependa del ritmo de la simulación.

  Se usa paso fijo (y no multiplicar todo por el dt variable de cada fotograma)
  porque un dt variable hace que el comportamiento dependa de los fps: con caídas
  de rendimiento o saltos grandes el resultado cambia (física inestable, saltos,
  colisiones que fallan). Con paso fijo la simulación es estable y determinista:
  el mismo tiempo simulado produce el mismo resultado en cualquier equipo.
*/

export type Actualizar = (paso: number) => void;
export type Dibujar = () => void;
export type AlPaso = () => void;

const PASO_FIJO = 1 / 60;
// Límite para evitar la "espiral de la muerte": si un fotograma tarda mucho
// (por ejemplo, al volver de otra pestaña), no se ejecutan cientos de pasos.
const LIMITE_ACUMULADO = 0.25;

export function iniciarBucle(
  actualizar: Actualizar,
  dibujar: Dibujar,
  alPaso?: AlPaso,
): void {
  let anterior = performance.now() / 1000;
  let acumulado = 0;

  function fotograma(ahoraMs: number): void {
    const ahora = ahoraMs / 1000;
    const delta = ahora - anterior;
    anterior = ahora;

    acumulado += delta;
    if (acumulado > LIMITE_ACUMULADO) {
      acumulado = LIMITE_ACUMULADO;
    }

    while (acumulado >= PASO_FIJO) {
      if (alPaso) {
        alPaso();
      }
      actualizar(PASO_FIJO);
      acumulado -= PASO_FIJO;
    }

    dibujar();
    requestAnimationFrame(fotograma);
  }

  requestAnimationFrame(fotograma);
}
