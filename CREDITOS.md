# Créditos

De dónde sale cada cosa que usa Chispa y con qué licencia.

## Hecho por mí (con ayuda de un agente)

- **La azotea** (`public/modelos/azotea.glb`): generada con mi guion `herramientas/blender/azotea.py`.
- **Las texturas de losas**: dibujadas con código en `src/mundo/texturas.ts`; no se descarga ninguna imagen.
- **El cielo y las nubes**: generados con código en `src/mundo/cielo.ts`.

## Librerías

| Librería | Para qué | Licencia |
|---|---|---|
| [Three.js](https://threejs.org/) | Dibujar en 3D | MIT |
| [Vite](https://vite.dev/) | Servir y compilar el juego | MIT |
| [TypeScript](https://www.typescriptlang.org/) | Los tipos | Apache 2.0 |
| [@types/three](https://www.npmjs.com/package/@types/three) | Los tipos de Three.js | MIT |
| [Playwright](https://playwright.dev/) | Las capturas sin pantalla | Apache 2.0 |

## Herramientas

- [Blender](https://www.blender.org/) (GPL): solo lo uso para generar la azotea; no se reparte con el juego.

## Modelos

- **El robot** (`public/modelos/robot.glb`): RobotExpressive, de Tomás Laulhé (Quaternius), con modificaciones de Don McCurdy. Licencia CC0. Descargado del repositorio oficial de three.js: https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive