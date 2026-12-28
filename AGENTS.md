# Chispa · juego 3D multijugador

El diseño completo está en `docs/diseno.md`.

## Stack
- Vite + TypeScript en modo estricto + Three.js.
- Sin motor de juego ni framework.

## Organización
- `src/nucleo/`: bucle principal y entrada (teclado/ratón/controles).
- `src/mundo/`: escena, cámara y escenario.
- `src/jugador/`: el robot (modelo, movimiento, acciones).
- `src/reglas/`: reglas del juego como lógica pura, sin `three`, sin DOM y sin red.
- `herramientas/`: scripts de ayuda.
- `public/modelos/`: modelos `.glb`.
- `docs/`: diseño, prompts y diario.

## Órdenes
- `npm run dev`: lo ejecuta el alumno (no termina nunca).
- `npm run build`: para comprobar que compila (`tsc` + build de Vite).

## Normas y lo que no se toca
- No cambiar `docs/diseno.md`, `opencode.json`, `.gitignore` ni `.env`.
- No hacer `git push` ni commits: los hace el alumno.
- No instalar nada con `npm install` sin decir antes qué y para qué.
- Antes de cambiar un fichero, explicar en 2 o 3 líneas qué se va a hacer.
- Mensajes y comentarios del código en español.
