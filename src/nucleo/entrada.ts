import {
  CAMARA_SENSIBILIDAD_RATON,
  CAMARA_VELOCIDAD_QE,
  CAMARA_VELOCIDAD_STICK,
} from "../config";

export interface Entrada {
  mover: { x: number; z: number };
  girarCamara: number;
  inclinarCamara: number;
  saltar: boolean;
  embestir: boolean;
}

export interface ControlEntrada {
  leer: (paso: number) => Entrada;
  consumirPulsaciones: () => void;
}

const ZONA_MUERTA_MANDO = 0.2;

function aplicarZonaMuerta(valor: number): number {
  if (!Number.isFinite(valor)) {
    return 0;
  }
  return Math.abs(valor) < ZONA_MUERTA_MANDO ? 0 : valor;
}

function leerMando(): Gamepad | null {
  if (!navigator.getGamepads) {
    return null;
  }
  for (const mando of navigator.getGamepads()) {
    if (mando && mando.connected) {
      return mando;
    }
  }
  return null;
}

function normalizarDiagonal(x: number, z: number): { x: number; z: number } {
  const longitud = Math.hypot(x, z);
  if (longitud > 1) {
    return { x: x / longitud, z: z / longitud };
  }
  return { x, z };
}

export function crearEntrada(canvas: HTMLCanvasElement): ControlEntrada {
  const teclasPulsadas = new Set<string>();
  let ratonDx = 0;
  let ratonDy = 0;
  let saltarPendiente = false;
  let embestirPendiente = false;
  let saltoMandoAnterior = false;
  let embestirMandoAnterior = false;

  function alPulsarTecla(evento: KeyboardEvent): void {
    if (evento.repeat) {
      return;
    }
    teclasPulsadas.add(evento.code);

    if (evento.code === "Space") {
      saltarPendiente = true;
    }
    if (evento.code === "ShiftLeft" || evento.code === "ShiftRight") {
      embestirPendiente = true;
    }
  }

  function alSoltarTecla(evento: KeyboardEvent): void {
    teclasPulsadas.delete(evento.code);
  }

  function alMoverRaton(evento: MouseEvent): void {
    if (document.pointerLockElement !== canvas) {
      return;
    }
    ratonDx += evento.movementX;
    ratonDy += evento.movementY;
  }

  function alHacerClic(): void {
    if (document.pointerLockElement !== canvas) {
      void canvas.requestPointerLock();
      return;
    }
    // Con el puntero ya capturado, el clic cuenta como embestida.
    embestirPendiente = true;
  }

  window.addEventListener("keydown", alPulsarTecla);
  window.addEventListener("keyup", alSoltarTecla);
  window.addEventListener("mousemove", alMoverRaton);
  canvas.addEventListener("click", alHacerClic);

  function leer(paso: number): Entrada {
    // Movimiento por teclado (WASD y flechas).
    let x = 0;
    let z = 0;
    if (teclasPulsadas.has("KeyA") || teclasPulsadas.has("ArrowLeft")) {
      x -= 1;
    }
    if (teclasPulsadas.has("KeyD") || teclasPulsadas.has("ArrowRight")) {
      x += 1;
    }
    if (teclasPulsadas.has("KeyW") || teclasPulsadas.has("ArrowUp")) {
      z -= 1;
    }
    if (teclasPulsadas.has("KeyS") || teclasPulsadas.has("ArrowDown")) {
      z += 1;
    }

    // Movimiento por stick izquierdo del mando.
    const mando = leerMando();
    if (mando) {
      x += aplicarZonaMuerta(mando.axes[0] ?? 0);
      z += aplicarZonaMuerta(mando.axes[1] ?? 0);
    }

    const mover = normalizarDiagonal(x, z);

    // La entrada ya devuelve incrementos angulares para este paso de lógica.
    let girarCamara = 0;
    let inclinarCamara = 0;
    if (teclasPulsadas.has("KeyQ")) {
      girarCamara -= CAMARA_VELOCIDAD_QE * paso;
    }
    if (teclasPulsadas.has("KeyE")) {
      girarCamara += CAMARA_VELOCIDAD_QE * paso;
    }
    girarCamara += ratonDx * CAMARA_SENSIBILIDAD_RATON;
    inclinarCamara += ratonDy * CAMARA_SENSIBILIDAD_RATON;

    if (mando) {
      girarCamara +=
        aplicarZonaMuerta(mando.axes[2] ?? 0) * CAMARA_VELOCIDAD_STICK * paso;
      inclinarCamara +=
        aplicarZonaMuerta(mando.axes[3] ?? 0) * CAMARA_VELOCIDAD_STICK * paso;
    }

    // Botones del mando: A (0) salta, X (2) embiste. Solo en el flanco de pulsación.
    let saltar = saltarPendiente;
    let embestir = embestirPendiente;
    if (mando) {
      const saltoMando = Boolean(mando.buttons[0]?.pressed);
      const embestirMando = Boolean(mando.buttons[2]?.pressed);
      if (saltoMando && !saltoMandoAnterior) {
        saltar = true;
      }
      if (embestirMando && !embestirMandoAnterior) {
        embestir = true;
      }
      saltoMandoAnterior = saltoMando;
      embestirMandoAnterior = embestirMando;
    } else {
      saltoMandoAnterior = false;
      embestirMandoAnterior = false;
    }

    return { mover, girarCamara, inclinarCamara, saltar, embestir };
  }

  function consumirPulsaciones(): void {
    saltarPendiente = false;
    embestirPendiente = false;
    ratonDx = 0;
    ratonDy = 0;
  }

  return { leer, consumirPulsaciones };
}
