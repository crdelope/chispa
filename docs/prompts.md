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

**Qué hizo:** 
**Lo que revisé en el diff:** 
**Resultado:** 
**Commit:** 


