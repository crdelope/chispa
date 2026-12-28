# Prompts clave · CHISPA «Juego 3D con IA»

Aquí guardo solo los prompts importantes que le doy a **OpenCode** (el agente),
con una línea de qué pedí y qué pasó. Los apuntes de aprendizaje van en `diario.md`.

> Regla de oro: nunca pegar claves, contraseñas ni el contenido de `.env`.

## Cómo apuntar cada prompt

Copio esta plantilla por cada prompt importante:

```
### Prompt N · título corto (fecha)

**Agente:** plan / build
**Prompt:**
> (el texto exacto que escribí)

**Qué hizo:** (resumen en 1 o 2 líneas)
**Lo que revisé en el diff:** (qué miré antes de aceptar)
**Resultado:** bien / lo deshice con /undo / lo corregí así: ...
**Commit:** (mensaje del commit que hice yo)
```

---


### Prompt 1 · Montar el proyecto Vite + TypeScript + Three.js (sesión 1, paso 2) (28 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build.
**Modelo** Big Pickle
**Prompt:**
>Lee @docs/diseno.md y @opencode.json.
>Quiero montar en esta carpeta un proyecto Vite + TypeScript (modo estricto) + Three.js, sin framework.
>Todavía no hagas la escena: solo el proyecto mínimo que arranque con npm run dev y compile con npm run build.
>No uses npm create vite: la carpeta ya tiene docs/, .gitignore y opencode.json y no se pueden borrar ni sobrescribir.
>Crea los ficheros a mano e instala las dependencias con npm install.
>En vite.config.ts pon base: "./".
>No cambies nada todavía: explícame en pocas líneas qué ficheros crearías, qué órdenes ejecutarías y cómo comprobaré que funciona.

**Corrección al plan (segundo mensaje, en plan):**
>De acuerdo con el plan. Añade también @types/three a devDependencies, porque three no trae sus tipos y en modo estricto tsc fallaría.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó los 5 ficheros (package.json, tsconfig.json, vite.config.ts, index.html y src/main.ts), ejecutó npm install y comprobó con npm run build que compila. 
**Lo que revisé en el diff:** que package.json tuviera three, vite, typescript y @types/three; que tsconfig.json tuviera "strict": true; y que vite.config.ts tuviera base: "./".
**Resultado:** bien. Escribe con tus palabras que en el plan faltaba @types/three y que se lo pediste antes de pasar a build. Y que npm run dev funciona y en la consola sale la escena.
**Commit:** Monta el proyecto Vite + TypeScript estricto + Three.js (sesión 1, paso 2).


