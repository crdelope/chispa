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

### Prompt 2 · Crear el AGENTS.md (sesión 1, paso 3) (28 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver la propuesta) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @docs/diseno.md, @package.json y @opencode.json.
>Quiero un AGENTS.md en la raíz del proyecto, corto y concreto, en español, con estos cuatro apartados:
>1. El stack: Vite + TypeScript estricto + Three.js, sin motor de juego ni framework.
>2. Cómo se organiza: qué va en cada carpeta. src/nucleo (bucle y entrada), src/mundo (escena, cámara y escenario), src/jugador (el robot), src/reglas (las reglas como lógica pura, sin three, sin DOM y sin red), herramientas/ (scripts de ayuda), public/modelos/ (los .glb) y docs/ (diseño, prompts y diario).
>3. Las órdenes: npm run dev (lo ejecuta el alumno, porque no termina nunca) y npm run build (para comprobar que compila).
>4. Normas y lo que no se toca: no cambiar docs/diseno.md, opencode.json, .gitignore ni .env; no hacer git push ni commits, porque los hace el alumno; no instalar nada con npm install sin decir antes qué y para qué; antes de cambiar un fichero, explicar en 2 o 3 líneas qué se va a hacer; mensajes y comentarios del código en español.
>No lo crees todavía: enséñame el contenido que propones.

**Corrección al pasar a build:**
>Hazlo, con un cambio: el título debe ser "# Chispa · juego 3D multijugador" y debajo una línea que diga que el diseño completo está en docs/diseno.md.

**Qué hizo:** en plan propuso el AGENTS.md con los cuatro apartados (stack, organización, órdenes y normas); en build lo creó con el título que le pedí.
**Lo que revisé en el diff:** que estuvieran los cuatro apartados, las carpetas y las normas, y el título nuevo. Acepté con «Allow once».
**Resultado:** bien. A la propuesta le faltaba el nombre del proyecto y se lo pedí al pasar a build.
**Commit:** Añade AGENTS.md y el Prompt 2 (sesión 1, paso 3).