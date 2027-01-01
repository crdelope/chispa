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

### Prompt 3 · La escena: suelo, cubo con sombra y cámara con ratón (sesión 1, paso 4) (28 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md y @src/main.ts.
>Crea src/mundo/escena.ts con una función crearEscena(contenedor: HTMLElement) que monte la escena mínima de Three.js y devuelva lo necesario para dibujar (renderer, escena, cámara, controles y el cubo):
>- Renderer con sombras activadas, que ocupe toda la ventana y se meta en el contenedor #app.
>- Cámara en perspectiva que mire al centro desde arriba y en diagonal.
>- Luz de relleno (HemisphereLight) y un sol (DirectionalLight) que proyecte sombras.
>- Un suelo que reciba sombras, con una rejilla encima (GridHelper).
>- Un cubo que proyecte sombra.
>- OrbitControls para girar la cámara con el ratón.
>- Que al cambiar el tamaño de la ventana la imagen no se deforme.
>En src/main.ts usa crearEscena y, de momento, haz girar el cubo con renderer.setAnimationLoop. El bucle a paso fijo lo haremos en el paso 5, en src/nucleo/bucle.ts.
>Si hace falta, añade en index.html un estilo para quitar los márgenes y que el lienzo ocupe toda la ventana.
>Quita el console.log de la escena. Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó `src/mundo/escena.ts` con la función `crearEscena` (renderer con sombras, cámara en perspectiva, luz de relleno, sol con sombras, suelo, rejilla, cubo, OrbitControls y ajuste al cambiar el tamaño de la ventana), cambió `src/main.ts` para usarla y hacer girar el cubo, y añadió en `index.html` un estilo para que el lienzo ocupe toda la ventana. Comprobó con `npm run build` que compila.
**Lo que revisé en el diff:** que el cubo y el sol tuvieran `castShadow`, que el suelo tuviera `receiveShadow`, que hubiera OrbitControls y el ajuste de `resize`, y que se quitara el `console.log`. Acepté con «Allow once».
**Resultado:** bien. Se ve el cubo girando sobre la rejilla, con sombra, y la cámara se mueve con el ratón. En la consola salió «Multiple instances of Three.js being imported»: era la caché de Vite y se arregló arrancando con `npm run dev -- --force`.
**Commit:** La escena: suelo con rejilla, cubo con sombra, luces y cámara con ratón (sesión 1, paso 4).

### Prompt 4 · El bucle a paso fijo y el contador de fps (sesión 1, paso 5) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/main.ts y @src/mundo/escena.ts.
>Crea src/nucleo/bucle.ts con el bucle del juego:
>- La lógica avanza siempre en pasos fijos de 1/60 s, con un acumulador de tiempo y requestAnimationFrame. El dibujo va aparte y se hace una vez por fotograma.
>- Si un fotograma tarda mucho (por ejemplo, al volver de otra pestaña), limita el tiempo acumulado para que no se ejecuten cientos de pasos de golpe.
>- Explica en un comentario al principio del fichero por qué se hace así y por qué se descarta multiplicarlo todo por el dt de cada fotograma.
>Crea src/nucleo/fps.ts con un contador de fps en una esquina de la pantalla (HTML encima del lienzo) que mida los fotogramas dibujados por segundo.
>En src/main.ts cambia renderer.setAnimationLoop por el bucle nuevo: el giro del cubo va en la lógica (una velocidad en radianes por segundo multiplicada por el paso fijo) y controles.update() y renderer.render() van en la parte de dibujar.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó `src/nucleo/bucle.ts` (lógica a paso fijo de 1/60 s con acumulador, límite de 0,25 s y comentario explicando el porqué), `src/nucleo/fps.ts` (contador de fps en una esquina) y cambió `src/main.ts` para usar el bucle en lugar de `setAnimationLoop`.
**Lo que revisé en el diff:** que hubiera `PASO_FIJO = 1 / 60`, el `while` que resta el paso del acumulador, el límite de 0,25 s, el comentario del porqué, y que el giro del cubo usara una velocidad por segundo multiplicada por el paso. Acepté con «Allow once».
**Resultado:** bien. El cubo gira a velocidad constante y el contador marca 60 fps.
**Commit:** Bucle a paso fijo de 1/60 s y contador de fps (sesión 1, paso 5).

### Prompt 5 · Los ojos del agente: captura sin pantalla (sesión 1, paso 6) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md y @package.json.
>Hazme una herramienta, herramientas/captura.mjs, que abra el juego en Chromium sin pantalla y guarde una captura en capturas/captura.png, para que puedas ver lo que has hecho.
>- Que funcione sola: que arranque ella misma el servidor de Vite, abra la página, espere unos segundos a que se dibuje la escena, haga la captura y lo cierre todo al terminar.
>- Usa Playwright como dependencia de desarrollo.
>- Lanza Chromium con --use-angle=swiftshader, para que dibuje WebGL aunque no haya tarjeta gráfica.
>- Que se ejecute con: node herramientas/captura.mjs
>Antes de instalar nada, dime qué vas a instalar y cuánto ocupa más o menos la descarga de Chromium.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a hacer.

**Orden para ejecutarlo (en build):**
>Hazlo. capturas/ ya está en .gitignore, no hace falta tocarlo.

**Qué hizo:** instaló Playwright como dependencia de desarrollo y descargó su Chromium (unos 457 MB, más de lo que calculó), creó `herramientas/captura.mjs` (arranca Vite, abre el juego en Chromium sin ventana con `--use-angle=swiftshader`, espera, guarda `capturas/captura.png` y lo cierra todo) y la probó con `node herramientas/captura.mjs`.
**Lo que revisé en el diff:** que `package.json` solo añadiera `playwright` en `devDependencies` y que no tocara `.gitignore`, `opencode.json` ni `docs/`. Acepté cada permiso con «Allow once».
**Resultado:** bien. La captura muestra la escena con el cubo, a 7 fps porque sin tarjeta gráfica dibuja el procesador. Después añadí yo en `opencode.json` la regla `"node herramientas/captura.mjs": "allow"` para que el agente pueda hacer capturas sin preguntar.
**Commit:** Herramienta de captura sin pantalla con Playwright (sesión 1, paso 6).

### Prompt 6 · El escenario por guion de Blender (sesión 2, pasos 1 y 2) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md y @docs/diseno.md.
>Escribe un guion de Blender, herramientas/blender/azotea.py (con bpy y bmesh), que construya la azotea flotante del diseño y la exporte a public/modelos/azotea.glb.
>- Piezas: una cubierta octogonal, una tarima central, dos terrazas con rampa, una torre con ascensor, una isla con puente, pilares, cajas, muretes y muelles.
>- Todas las medidas, en constantes arriba del todo del guion (por ejemplo ALTO_TORRE), en metros.
>- Cada objeto que choque lleva la propiedad colision = 1. Los puntos especiales son objetos vacíos (empties) con la propiedad tipo: aparicion (al menos 8, uno por jugador), chispa, turbo, muelle y ascensor.
>- Exporta el GLB con las propiedades personalizadas («extras»), para que lleguen a Three.js en userData.
>- Los colores se escriben en hexadecimal y se convierten a lineal con una función hex_a_rgb, porque Blender trabaja con colores lineales.
>- Crea las coordenadas UV por proyección de cubo (1 unidad de UV = 4 m), para poder poner texturas después.
>- Que se ejecute con: blender --background --python herramientas/blender/azotea.py
>Ten en cuenta que tengo Blender 5.3: si no estás seguro de cómo se llama una función o una opción de exportación en esa versión, compruébalo ejecutando el guion.
>Comentarios del código en español.
>No cambies nada todavía: explícame qué piezas vas a construir, con qué medidas aproximadas y dónde pondrás los puntos especiales.

**Corrección al pasar a build:**
>Hazlo, con un cambio: la tarima central de 0,3 m de alto en vez de 0,6, para que el robot pueda subirla andando (en la sesión 4 el autostep será de 0,35 m).

**Qué hizo:** primero comprobó en mi Blender 5.3.1 cómo se llaman las opciones del exportador GLB (vio que `export_extras` existe pero viene apagada). Después creó `herramientas/blender/azotea.py`, que construye la azotea (cubierta octogonal de radio 12 m, tarima central, dos terrazas con rampa, torre con ascensor, isla con puente, pilares, cajas, muretes y muelles) y la exporta a `public/modelos/azotea.glb` (63 kB). Lo ejecutó y comprobó 35 mallas con `colision = 1` y UV, y 18 puntos especiales: 8 aparicion, 1 chispa, 4 turbo, 3 muelle y 2 ascensor.
**Lo que revisé en el diff:** las medidas del plan y dónde iba cada punto especial; que activara `export_extras` para que lleguen `colision` y `tipo`. Acepté con «Allow once».
**Resultado:** bien. En el plan la tarima medía 0,6 m y la bajé a 0,3 m para que se pueda subir andando.
**Commit:** Azotea por guion de Blender exportada a GLB con colision y tipo (sesión 2, pasos 1 y 2).

### Prompt 7 · Cargar la azotea en el juego (sesión 2, paso 3) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/mundo/escena.ts, @src/main.ts y las constantes de arriba de @herramientas/blender/azotea.py.
>Crea src/mundo/azotea.ts con una función async cargarAzotea(escena) que:
>- Cargue public/modelos/azotea.glb con GLTFLoader. La ruta, con import.meta.env.BASE_URL delante, para que funcione con base: "./".
>- Active castShadow y receiveShadow en todas las mallas.
>- Recorra los objetos y, sin buscarlos por nombre, use userData.tipo para devolver las marcas: apariciones (lista de posiciones), chispa, turbos, muelles y ascensor.
>- Escriba en la consola cuántas marcas de cada tipo ha encontrado, para comprobarlo.
>En src/mundo/escena.ts quita el suelo, la rejilla y el cubo. Aleja la cámara para que se vea la azotea entera (mide unos 24 m de lado a lado) y activa en los OrbitControls la rotación automática (autoRotate), para que la cámara dé vueltas sola.
>En src/main.ts carga la azotea con cargarAzotea y quita el giro del cubo.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Corrección al pasar a build:**
>Hazlo, con un cambio: en src/main.ts no uses await en el nivel superior (top-level await), porque Vite no lo acepta con el target actual. Mete la carga en una función async iniciar() y llámala al final del fichero.

**Qué hizo:** creó `src/mundo/azotea.ts` con `cargarAzotea`, que carga el GLB con GLTFLoader, activa las sombras en todas las mallas y recoge las marcas por `userData.tipo` (sin buscar por nombre). En `escena.ts` quitó el suelo, la rejilla y el cubo, alejó la cámara, activó `autoRotate` y amplió la zona de sombras del sol. En `main.ts` carga la azotea dentro de `iniciar()`. Añadió `src/vite-env.d.ts` para que TypeScript conozca `import.meta.env.BASE_URL`. Lo comprobó con `npm run build` y cargándolo en Chromium.
**Lo que revisé en el diff:** que usara `userData.tipo` y no los nombres, que la ruta del modelo llevara `import.meta.env.BASE_URL` y que no hubiera `await` en el nivel superior. Acepté con «Allow once».
**Resultado:** bien. Se ve la azotea entera girando y la consola dice: apariciones 8, chispa 1, turbos 4, muelles 3, ascensor 2. En el plan iba a usar top-level await y se lo cambié antes de build. Al final borró con `Remove-Item` un fichero temporal suyo: añadí en `opencode.json` las reglas `"Remove-Item *": "deny"` y `"del *": "deny"`, porque `"rm *"` no cubre esas órdenes. En el suelo se ven ondas de «acné de sombra»: lo arreglaré en el paso 6.
**Commit:** Carga la azotea GLB y sus marcas por userData; cámara que gira sola (sesión 2, paso 3).

### Prompt 8 · Texturas de losas en canvas (sesión 2, paso 4) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/mundo/azotea.ts y @herramientas/blender/azotea.py.
>El suelo de la azotea se ve plano.
>Crea src/mundo/texturas.ts que genere con un <canvas> una textura de losas de hormigón de 2 m de lado, con su mapa de color, su mapa de normales y su mapa de rugosidad, los tres sacados del mismo dibujo (las juntas, hundidas y sin brillo).
>Ten en cuenta que en el guion de Blender 1 unidad de UV son 4 m: ajusta la repetición de la textura para que cada losa mida 2 m.
>En src/mundo/azotea.ts aplica la textura a los materiales de las superficies por donde se anda (cubierta, tarima, terrazas, rampas, isla y puente). Busca en el guion cómo se llaman esos materiales.
>Comentarios del código en español.
>No cambies nada todavía: explícame qué materiales vas a texturizar y cómo vas a dibujar las tres capas.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó `src/mundo/texturas.ts`, que dibuja en un canvas de 256 × 256 un mapa de altura de una losa de 2 m y saca de él los mapas de color, normales y rugosidad. En `src/mundo/azotea.ts` los aplica a los materiales Cubierta, Tarima, Terraza, Rampa, Isla y Puente, conservando su color. Repite la textura 2 × 2 porque 1 unidad de UV son 4 m. Lo comprobó con `npm run build` y con la captura.
**Lo que revisé en el diff:** que buscara los materiales por su nombre en el guion, que usara `RepeatWrapping` con `repeat.set(2, 2)` y que la textura de color fuera `SRGBColorSpace`. Acepté con «Allow once».
**Resultado:** bien. Se ven las losas con sus juntas en todas las superficies por donde se anda, y cada losa mide más o menos lo que una caja y media.
**Commit:** Texturas de losas en canvas: color, normales y rugosidad (sesión 2, paso 4).

### Prompt 9 · Cielo, niebla y nubes instanciadas, y panel de rendimiento (sesión 2, paso 5) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/mundo/escena.ts, @src/nucleo/fps.ts y @src/main.ts.
>Crea src/mundo/cielo.ts que añada a la escena:
>- Una cúpula de cielo con degradado: azul intenso arriba y más claro en el horizonte.
>- Niebla (Fog) del mismo color que el horizonte, que empiece después del borde de la azotea (mide unos 24 m), para que no se vea dónde acaba el mundo.
>- 48 nubes alrededor de la azotea, por debajo y por los lados, todas en una sola llamada de dibujo con InstancedMesh, cada una con su posición, tamaño y giro.
>Amplía src/nucleo/fps.ts para que el panel muestre, además de los fps, las llamadas de dibujo y los triángulos de cada fotograma (renderer.info.render.calls y renderer.info.render.triangles), y que se pueda mostrar u ocultar con la tecla F3.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Corrección después de ver el resultado (en build):**
>Dos cambios en src/mundo/cielo.ts:
>1. Las nubes se ven todas iguales. Haz cada nube con tres óvalos: uno central más grande y dos más pequeños a los lados, un poco amontonados, cada uno con su tamaño y su posición algo al azar, y con escala distinta en cada eje. Dale a cada nube un tono un poco distinto (setColorAt). Todos los óvalos en el mismo InstancedMesh, para que siga siendo una sola llamada de dibujo.
>2. Pon parte de las nubes por encima de la azotea, pero lejos, más allá de su borde, para que se vean en lo alto sin tapar nunca el juego desde la cámara. El resto, alrededor y por debajo, como ahora.

**Qué hizo:** creó `src/mundo/cielo.ts` con una cúpula con degradado (BackSide, sin niebla), niebla del color del horizonte desde unos 35 m de la cámara y 48 nubes en un solo InstancedMesh. Amplió `src/nucleo/fps.ts` para que el panel muestre fps, llamadas de dibujo y triángulos, y se oculte con F3. Después de la corrección, cada nube son tres óvalos (144 instancias en 1 llamada), 16 de ellas altas y lejos, a entre 38 y 70 m del centro, fuera de la órbita de la cámara.
**Lo que revisé en el diff:** que las nubes fueran un solo InstancedMesh, que la cúpula no tuviera niebla y que el panel leyera las cifras después de `renderer.render()`. Acepté con «Allow once».
**Resultado:** bien. Al principio todas las nubes tenían la misma forma de óvalo y no había ninguna por encima: le pedí nubes de tres óvalos con tamaños y tonos distintos, y unas pocas altas pero lejos. El panel marca 60 fps, 37 llamadas y 13 580 triángulos, muy por debajo del presupuesto (200 llamadas y 300 000 triángulos).
**Commit:** Cielo con degradado, niebla, 48 nubes de tres óvalos en una llamada y panel F3 (sesión 2, paso 5).

### Prompt 10 · La luz: sol que cubre la azotea, sin acné de sombra, y mapa de entorno (sesión 2, paso 6) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/mundo/escena.ts y @src/mundo/cielo.ts.
>Ajusta la luz en src/mundo/escena.ts:
>- El sol (DirectionalLight) tiene que cubrir con sus sombras toda la azotea (unos 24 m de lado, más la isla), con un mapa de sombras de buena calidad sin pasar de 2048.
>- En el suelo se ven ondas de «acné de sombra»: corrígelo con shadow.bias y shadow.normalBias.
>- Que la luz de relleno (HemisphereLight) sea más suave que el sol, para que no tape las sombras, y que su color de abajo sea más claro, para que las nubes vistas desde abajo no queden tan oscuras.
>- Añade un mapa de entorno (por ejemplo, RoomEnvironment con PMREMGenerator) en scene.environment, para que lo metálico refleje algo. No lo pongas de fondo: el fondo sigue siendo la cúpula del cielo.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué valores vas a cambiar y por qué.

**Añadido al pasar a build:**
>Hazlo, con un añadido: pon scene.environmentIntensity a 0.4, para que el mapa de entorno no aclare las sombras.

**Qué hizo:** en `src/mundo/escena.ts` amplió la zona de sombras del sol a 44 × 44 m (de −22 a 22) con un mapa de 2048, corrigió el acné de sombra con `shadow.bias = -0.0005` y `shadow.normalBias = 0.03`, bajó la luz de relleno a 0,45 con el color de abajo azul pálido (`0xddeeff`) y añadió un mapa de entorno con RoomEnvironment y PMREMGenerator, con `environmentIntensity = 0.4`.
**Lo que revisé en el diff:** que la zona de sombras cubriera la azotea y la isla, que el mapa no pasara de 2048 y que el entorno fuera a `scene.environment` y no al fondo. Acepté con «Allow once».
**Resultado:** bien. Han desaparecido las ondas del suelo, las sombras se siguen viendo oscuras, los colores están más vivos y las nubes ya no salen negras desde abajo.
**Commit:** La luz: sol que cubre la azotea, sin acné de sombra, relleno suave y mapa de entorno (sesión 2, paso 6).

### Prompt 11 · Descargar el robot y mirar qué trae (sesión 3, paso 1) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md y @CREDITOS.md.
>Descarga el robot RobotExpressive del repositorio oficial de three.js en GitHub (examples/models/gltf/RobotExpressive/RobotExpressive.glb) y guárdalo como public/modelos/robot.glb. Antes de descargarlo, dime la dirección exacta y cuánto ocupa.
>Después, sin escribir nada del juego todavía, carga robot.glb y dime qué materiales y qué animaciones trae (sus nombres exactos) y cuántos huesos tiene el esqueleto.
>No cambies CREDITOS.md: lo hago yo.
>No cambies nada todavía: explícame cómo lo vas a descargar y cómo vas a mirar lo que trae.

**Cambio al pasar a build:**
>Hazlo, con un cambio: para mirar lo que trae robot.glb no crees ficheros temporales. Usa Blender sin ventana (blender --background --python-expr), importa el GLB y escribe los nombres de los materiales, de las animaciones y el número de huesos, como hiciste con el exportador en la sesión 2.

**Qué hizo:** comprobó la dirección y el tamaño con `curl.exe -sI` (463 988 bytes), descargó el robot con `curl.exe -L -o public/modelos/robot.glb` desde el repositorio oficial de three.js y lo inspeccionó con Blender sin ventana. Trae 3 materiales (Main, Grey, Black), 14 animaciones (Dance, Death, Idle, Jump, No, Punch, Running, Sitting, Standing, ThumbsUp, Walking, WalkJump, Wave, Yes) y 43 huesos.
**Lo que revisé:** que la dirección fuera la del repositorio oficial (mrdoob/three.js) y el tamaño antes de descargar. Acepté con «Allow once».
**Resultado:** bien. En el plan quería crear un HTML temporal fuera del proyecto y borrarlo después (y borrar está prohibido en mi opencode.json): le pedí que usara Blender, sin ficheros temporales.
**Commit:** Añade el robot RobotExpressive (CC0) y sus créditos (sesión 3, paso 1).

### Prompt 12 · La clase Personaje: clon, color y animaciones (sesión 3, paso 2) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/main.ts y @src/mundo/azotea.ts.
>robot.glb trae los materiales Main, Grey y Black, 14 animaciones (entre ellas Idle, Walking, Running y Jump) y 43 huesos.
>Crea src/jugador/personaje.ts con una clase Personaje que:
>- Clone el modelo con su propio esqueleto, usando SkeletonUtils.clone (no clone()), para que cada robot mueva sus propios huesos.
>- Permita cambiar el color del material Main con una copia propia del material, para que cada robot tenga su color.
>- Tenga su AnimationMixer y un método para pasar de una animación a otra con un fundido de 0,3 s (crossFadeTo). Jump se reproduce una sola vez.
>- Mida 1,8 m de alto: calcula su tamaño con el esqueleto aplicado (SkinnedMesh.computeBoundingBox), porque medida en crudo la caja de un modelo con huesos sale mal.
>- Tenga frustumCulled = false en sus mallas, para que no desaparezca en el borde de la pantalla.
>- Actualice el mixer con el paso fijo del bucle.
>La animación la decidirá el estado del robot (parado, andando, corriendo, saltando), no las teclas.
>En src/main.ts pon un robot de color naranja en el primer punto de aparición, en Idle. De momento, para probar los fundidos, que las teclas 1, 2, 3 y 4 cambien a Idle, Walking, Running y Jump; esto se quitará en el paso 4.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó `src/jugador/personaje.ts` con la clase Personaje: clona el modelo con SkeletonUtils.clone, le da una copia propia del material Main para el color, tiene su AnimationMixer con el método `cambiarAnimacion` (fundidos de 0,3 s, Jump con LoopOnce), mide y escala el robot a 1,8 m con el esqueleto aplicado y pone `frustumCulled = false`. En `src/main.ts` carga el robot, lo pone naranja en el primer punto de aparición en Idle y conecta las teclas 1-4 para probar las animaciones. Lo comprobó con `npm run build` y en Chromium (altura medida: 1,800 m, con los pies en y = 0).
**Lo que revisé en el diff:** que usara SkeletonUtils.clone y no clone(), que copiara el material Main, que el mixer se actualizara con el paso fijo y que midiera el tamaño con el esqueleto. Acepté con «Allow once».
**Resultado:** bien. Se ve el robot naranja en la azotea, más alto que las cajas, y cambia de animación con las teclas 1-4. El robot añade 19 llamadas de dibujo (56 en total), porque está hecho de muchas piezas: con 8 robots habrá que vigilar el presupuesto de 200.
**Commit:** Clase Personaje: clon con esqueleto propio, color, fundidos y 1,8 m de alto (sesión 3, paso 2).

### Prompt 13 · La entrada: teclado, ratón y mando en una sola estructura (sesión 3, paso 3) (29 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @docs/diseno.md (apartado «Los controles») y @src/nucleo/bucle.ts.
>Crea src/nucleo/entrada.ts con una estructura Entrada que sea igual venga de teclado, ratón o mando:
>- mover: dirección en x y z, de -1 a 1 (WASD o flechas; stick izquierdo del mando). En diagonal no debe valer más de 1.
>- girarCamara e inclinarCamara: lo que se mueve la cámara (ratón con el puntero capturado al hacer clic; teclas Q y E para girar; stick derecho del mando).
>- saltar y embestir: pulsaciones que solo valen en el paso de lógica en que se pulsan (Espacio y botón A para saltar; Mayúsculas, clic con el puntero ya capturado y botón X para embestir).
>Que el bucle lea la entrada una vez por paso de lógica y después marque las pulsaciones como usadas.
>De momento, para comprobarlo, escribe en la consola la Entrada solo cuando cambie. Lo quitaremos en el paso 4.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero.

**Cambio al pasar a build:**
>Hazlo, con un cambio: en keydown ignora las repeticiones (e.repeat), para que mantener pulsado Espacio o Mayúsculas no marque el salto o la embestida una y otra vez.

**Corrección después de probarlo (en build):**
>En la consola, mover sale siempre con x: 0 y z: 0, aunque pulse W, A, S o D (Q y E sí cambian girarCamara). Haz dos cosas:
>1. Escribe la entrada en la consola con JSON.stringify, para que se vea el valor de ese momento y no el del objeto cuando lo despliego.
>2. Revisa cómo se calcula mover a partir de WASD y las flechas, y corrígelo si está mal.

**Qué hizo:** creó `src/nucleo/entrada.ts` con la estructura Entrada (mover, girarCamara, inclinarCamara, saltar, embestir): WASD y flechas con la diagonal limitada a 1, Q y E, el ratón con el puntero capturado y el mando con zona muerta de 0,2 y detección de flanco. En `bucle.ts` añadió el callback `alPaso`, que lee la entrada una vez por paso. Tras la corrección: solo lee un mando conectado de verdad e ignora valores no finitos, y escribe la entrada en la consola con JSON.stringify.
**Lo que revisé en el diff:** la diagonal, que saltar y embestir fueran pulsaciones de un paso y que se ignoraran las repeticiones. Acepté con «Allow once».
**Resultado:** al probarlo, el ratón y Q/E funcionaban, pero mover salía siempre a 0. La causa era un «mando fantasma» que Windows anunciaba sin estar conectado: su stick a 0 pisaba el teclado. Además, la consola enseña el objeto como está al desplegarlo, no como estaba al escribirlo. Corregido, todo funciona. Las teclas solo llegan después de hacer clic en el juego (la página necesita el foco).
**Commit:** Entrada: teclado, ratón y mando en una sola estructura; ignora mandos fantasma (sesión 3, paso 3).

### Prompt 14 · El movimiento del robot (sesión 3, paso 4) (30 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/main.ts, @src/nucleo/entrada.ts y @src/jugador/personaje.ts.
>Crea src/jugador/control.ts con el motor del robot: lee la Entrada en cada paso de lógica y mueve el robot sobre un suelo imaginario a la altura 0 (las físicas llegan en la sesión 4, así que de momento atraviesa paredes y cajas).
>- Aceleración e inercia: no arranca a tope de golpe y, al soltar las teclas, frena en un instante pero no en seco.
>- En diagonal corre igual de rápido que en recto.
>- Salto con la pulsación saltar, solo si está en el suelo, y gravedad que lo hace caer.
>- El robot se gira suavemente hacia donde va.
>- El movimiento es relativo a la cámara: W siempre es «hacia donde miras». Quita el autoRotate de la cámara.
>- La animación la decide el estado: parado → Idle, moviéndose despacio → Walking, rápido → Running, en el aire → Jump.
>Crea src/config.ts con todos los números del movimiento (velocidad, aceleración, frenada, giro, fuerza del salto y gravedad), para ajustarlos sin buscar por el código.
>En src/main.ts quita las teclas 1-4 de prueba y la línea que escribe la entrada en la consola.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero y qué valores vas a poner en config.ts.

**Pregunta del agente en plan:** si conectaba ya girarCamara e inclinarCamara a la cámara. Elegí «Solo lo literal del prompt», porque la cámara es el paso 5 y allí cambiará entera.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** creó `src/config.ts` con los números del movimiento (VELOCIDAD_MAXIMA 6 m/s, ACELERACION 24 m/s², FRENADA 30 m/s², VELOCIDAD_GIRO 10 rad/s, FUERZA_SALTO 7 m/s, GRAVEDAD 20 m/s², UMBRAL_ANDAR 0,4 y UMBRAL_CORRER 4,5 m/s) y `src/jugador/control.ts`, que mueve el robot sobre un suelo imaginario a la altura 0, relativo a la cámara, con salto, gravedad, giro suave y animación según su estado. Quitó el autoRotate, las teclas 1-4 de prueba y el registro de la entrada en la consola. Lo comprobó con `npm run build` y con la captura.
**Lo que revisé en el diff:** los números de config.ts, que el salto solo funcionara en el suelo y que la animación dependiera del estado y no de las teclas. Acepté con «Allow once».
**Resultado:** bien. El robot anda, frena, salta y se gira con fluidez, y cambia de animación solo. Todavía atraviesa las cajas y puede andar fuera de la azotea: las físicas son de la sesión 4.
**Commit:** Movimiento del robot: aceleración, frenada, salto, gravedad y animación por estado (sesión 3, paso 4).

### Prompt 15 · La cámara en tercera persona (sesión 3, pasos 5 y 6) (30 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/config.ts, @src/main.ts, @src/mundo/escena.ts, @src/nucleo/entrada.ts y @src/jugador/control.ts.
>Crea src/mundo/camara.ts con una cámara en tercera persona que vaya detrás del robot, un poco por encima, y lo siga:
>- Gira alrededor del robot con girarCamara e inclinarCamara de la Entrada (ratón con el puntero capturado, Q/E y stick derecho). La inclinación tiene un mínimo y un máximo, para que no pase por debajo del suelo ni se ponga justo encima.
>- Sigue al robot con un pequeño retardo, suavizado de forma que vaya igual a 30 fps que a 144 fps.
>- El control del robot sigue usando la dirección de esta cámara, para que W siempre sea «hacia donde miras».
>Quita los OrbitControls de src/mundo/escena.ts y de src/main.ts.
>Pon todos los números de la cámara (distancia, altura, sensibilidad del ratón, velocidad de giro con Q/E y stick, inclinación mínima y máxima, y suavizado) en src/config.ts, junto a los del movimiento.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a escribir en cada fichero y qué valores vas a poner en config.ts.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Corrección después de probarlo (en build):**
>La cámara está demasiado cerca: el robot ocupa casi toda la pantalla, como si estuviera a 1,5 o 2 m, y debería estar a CAMARA_DISTANCIA (6 m). Siempre está a la misma distancia, aunque gire la cámara. Revisa cómo se calcula la posición de la cámara en src/mundo/camara.ts y corrígelo. No hagas la captura con herramientas/captura.mjs, porque con SwiftShader se queda colgada: con npm run build basta, y lo compruebo yo en el navegador.

**Qué hizo:** creó `src/mundo/camara.ts` con una cámara en tercera persona que gira con el ratón, Q/E y el stick, tiene la inclinación limitada y sigue al robot con un suavizado que va igual a cualquier fps (`1 - Math.exp(-CAMARA_SUAVIZADO * paso)`). Quitó los OrbitControls y puso todos los números de la cámara en `src/config.ts`. En la corrección vio que la cámara estaba bien y que el fallo era del robot: medía casi 5,9 m porque la altura se calculaba solo con las manos. Ahora `ajustarAltura` usa todos los vértices con los huesos aplicados, y mide 1,792 m.
**Lo que revisé en el diff:** los números de la cámara en config.ts, los límites de la inclinación y que el suavizado no dependiera de los fps. Acepté con «Allow once».
**Resultado:** bien, después de la corrección. Yo veía el robot enorme desde el paso 2, pero me fié de la medida del agente (1,800 m). La primera vez tardó 34 minutos porque la captura con SwiftShader se quedaba colgada y la CPU iba al máximo: en la corrección le pedí que no la usara.
**Commit:** Cámara en tercera persona con números en config.ts; corrige la altura del robot (sesión 3, pasos 5 y 6).

# Sesión 4 · Físicas y reglas

### Prompt 16 · El mundo físico con Rapier (sesión 4, paso 1) (30 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/config.ts, @src/main.ts, @src/mundo/azotea.ts y @src/jugador/control.ts.
>Añade Rapier (@dimforge/rapier3d-compat, que lleva el WASM dentro y funciona bien con Vite). Antes de instalarlo, dime qué vas a instalar.
>Crea src/fisica/mundo.ts:
>- Funde todas las mallas de la azotea con userData.colision en un solo collider trimesh estático.
>- El robot es una cápsula cinemática de unos 1,8 m de alto, movida con KinematicCharacterController (autostep de 0,35 m y snap-to-ground).
>Cambia src/jugador/control.ts para que el robot se mueva con ese controlador en lugar del suelo imaginario. Ojo: el autostep de Rapier deja de funcionar si en el mismo movimiento se le pide caer mucho; en el suelo basta con -0,02 por paso.
>Si el robot cae por debajo de y = -20, que vuelva a su punto de aparición.
>El ascensor de momento no se mueve: lo haremos después.
>Pon los números nuevos (alto y radio de la cápsula, autostep, altura de caída) en src/config.ts.
>No hagas la captura con herramientas/captura.mjs, porque con SwiftShader se queda colgada: con npm run build basta, y lo compruebo yo en el navegador.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a instalar, qué vas a escribir en cada fichero y qué valores vas a usar.

**Cambios al pasar a build:**
>Hazlo, con dos cambios:
>1. No llames a world.step() dentro de mover(): llámalo una sola vez por paso de lógica desde main.ts, porque en el paso 5 habrá varios robots y cada uno llamará a mover().
>2. Para el trimesh, junta solo las posiciones y los índices de las mallas, no todos sus atributos, para que mergeGeometries no falle si alguna pieza tiene atributos distintos.

**Corrección 1 (el ratón):**
>Las físicas funcionan bien (choca, sube rampas y se cae), pero hay un problema de rendimiento: sin tocar el ratón va a 60 fps, y al hacer clic y mover la cámara con el ratón capturado baja a unos 11 fps. Pasa igual en Firefox y en Chrome, así que es del código. Revisa el manejador de mousemove de src/nucleo/entrada.ts y lo que haga la cámara con el ratón: el mousemove solo debería sumar movementX y movementY, y la cámara y las físicas deberían usarlos una vez por paso de lógica. Comprueba también que no se creen objetos nuevos (Vector3, controladores, colliders) en cada evento ni en cada paso. No hagas la captura: con npm run build basta, y lo pruebo yo.

**Corrección 2 (medir):**
>Sigue bajando a unos 11 fps al mover la cámara, sobre todo si el robot salta, y tarda un rato en recuperarse. Antes de cambiar nada más, quiero medirlo: añade al panel de F3 cuántos milisegundos tarda la lógica (física incluida) en cada fotograma, cuántos milisegundos tarda el dibujo y cuántos pasos de lógica se hacen en cada fotograma. Usa performance.now(). No hagas la captura: con npm run build basta, y lo pruebo yo.

**Corrección 3 (aligerar el dibujo):**
>La medición dice que la lógica va bien (unos 0,6 ms) y que el dibujo sube hasta casi 100 ms al mover la cámara: la gráfica no da abasto. Añade en src/config.ts tres ajustes de rendimiento y úsalos en src/mundo/escena.ts:
>- PIXEL_RATIO_MAX = 1: el renderer usa Math.min(window.devicePixelRatio, PIXEL_RATIO_MAX).
>- SOMBRAS_SUAVES = false: si es false, usa PCFShadowMap en lugar de PCFSoftShadowMap.
>- TAMANO_MAPA_SOMBRAS = 1024.
>No toques nada más. No hagas la captura: con npm run build basta, y lo pruebo yo.

**Corrección 4 (buscar una fuga):**
>Después de un rato jugando, el dibujo vuelve a subir hasta 150 ms. Añade al panel de F3 renderer.info.memory.geometries y renderer.info.memory.textures, para ver si crecen con el tiempo (una fuga de memoria). No cambies nada más. No hagas la captura: con npm run build basta, y lo pruebo yo.

**Qué hizo:** instaló @dimforge/rapier3d-compat y creó `src/fisica/mundo.ts`: junta las posiciones e índices de todas las mallas con `colision` en un solo collider trimesh estático, y el robot es una cápsula cinemática de 1,8 m (halfHeight 0,55 y radio 0,35) movida con KinematicCharacterController (autostep 0,35 m y snap-to-ground). `world.step()` se llama una vez por paso desde `main.ts`. En `control.ts`, el robot baja -0,02 por paso en el suelo, para que funcione el autostep, y si cae por debajo de y = -20 vuelve a su punto de aparición. Después: el ratón solo suma el movimiento y se reutilizan los objetos; el panel de F3 mide la lógica, el dibujo, los pasos por fotograma, las geometrías y las texturas; y en `config.ts` hay tres ajustes de rendimiento (PIXEL_RATIO_MAX, SOMBRAS_SUAVES y TAMANO_MAPA_SOMBRAS).
**Lo que revisé en el diff:** que la cápsula midiera 1,8 m, que `world.step()` fuera una vez por paso y que el trimesh usara solo posiciones e índices. Acepté con «Allow once».
**Resultado:** las físicas funcionan: el robot choca con las cajas y los muretes, sube la tarima y las rampas, se cae por el borde y vuelve a aparecer. Al mover la cámara los fps bajaban a unos 11. Midiendo vi que la lógica tarda menos de 1 ms y que lo que se dispara es el dibujo (hasta 100-150 ms), y que no hay fuga de memoria. Los ajustes de rendimiento lo mejoran, pero después de un rato vuelve a fallar: lo más probable es que el portátil se caliente y baje la velocidad de la gráfica.
**Commit:** Físicas con Rapier: trimesh del escenario y cápsula con KinematicCharacterController; ajustes y medición de rendimiento (sesión 4, paso 1).

### Prompt 17 · Publicar el juego en GitHub Pages (30 dic 2026)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @package.json y @vite.config.ts.
>Quiero publicar el juego en GitHub Pages con GitHub Actions. Crea .github/workflows/publicar.yml que, en cada push a main, instale las dependencias con npm ci, ejecute npm run build y publique la carpeta dist en GitHub Pages con las acciones oficiales (actions/configure-pages, actions/upload-pages-artifact y actions/deploy-pages), en sus versiones actuales.
>El repositorio es github.com/crdelope/chispa, y vite.config.ts ya tiene base: "./".
>No hagas git push: lo hago yo. Dime también qué tengo que activar en la configuración del repositorio en GitHub.
>Comentarios en español.
>No cambies nada todavía: explícame qué vas a escribir en el fichero.

**Orden para ejecutarlo (en build):**
>Hazlo.

**Qué hizo:** comprobó las versiones actuales de las acciones de GitHub y creó `.github/workflows/publicar.yml`, con dos trabajos: `build` (checkout, setup-node con Node 24, npm ci, npm run build y upload-pages-artifact con la carpeta dist) y `deploy` (deploy-pages, solo si el build va bien). Los permisos son solo los justos: leer el repositorio y publicar en Pages.
**Lo que revisé en el diff:** que se disparara con cada push a main, que publicara la carpeta dist y que los permisos fueran solo `contents: read`, `pages: write` e `id-token: write`. Acepté con «Allow once».
**Resultado:** bien. Activé en GitHub Settings → Pages → Source: GitHub Actions antes del push, y la primera publicación salió en verde en 56 s. El juego está en https://crdelope.github.io/chispa/. El agente también me dijo que activara «Read and write permissions» en Settings → Actions, pero no lo hice: la receta ya pide sus propios permisos y no hace falta dar más.
**Commit:** Publica el juego en GitHub Pages con GitHub Actions.

### Prompt 18 · El motor del robot: salto con margen, muelles y embestida (sesión 4, paso 2) (1 ene 2027)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/config.ts, @src/jugador/control.ts, @src/fisica/mundo.ts y @src/mundo/azotea.ts.
>Añade al motor del robot en src/jugador/control.ts:
>- Salto con margen: tiempo coyote (puede saltar un instante después de dejar el suelo) y memoria de salto (si pulsa saltar un instante antes de tocar el suelo, salta al aterrizar).
>- Muelles: usa las marcas muelle que devuelve la azotea; si el robot pisa uno, sale lanzado hacia arriba con fuerza suficiente para llegar a una terraza (unos 3 m).
>- Embestida: con la pulsación embestir, un acelerón corto hacia donde mira el robot, con tiempo de recarga para que no se pueda repetir seguido. Durante la embestida, la animación Punch.
>Pon todos los números nuevos (tiempo coyote, memoria de salto, fuerza y radio de los muelles, velocidad, duración y recarga de la embestida) en src/config.ts.
>El ascensor todavía no: lo haremos en el siguiente prompt.
>No hagas la captura con herramientas/captura.mjs: con npm run build basta, y lo compruebo yo en el navegador.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a hacer y qué valores vas a poner en config.ts.

**Cambio al pasar a build:**
>Hazlo, con un cambio: MUELLE_FUERZA = 12 en lugar de 11, porque con 11 el robot sube 3,02 m y las terrazas están a 3 m; con 12 sube unos 3,6 m y hay margen.

**Qué hizo:** en `src/jugador/control.ts` añadió temporizadores para el tiempo coyote, la memoria de salto y la duración y recarga de la embestida. El robot salta si está en el suelo o dentro del tiempo coyote, y la memoria de salto se usa al aterrizar. Si pisa un muelle (a menos de MUELLE_RADIO de su centro), sale lanzado hacia arriba. La embestida impulsa al robot hacia donde mira durante un instante, bloquea el control normal y pone la animación Punch. En `src/main.ts` pasa las marcas de los muelles al control. Los números van en `src/config.ts`: TIEMPO_COYOTE 0,12 s, MEMORIA_SALTO 0,12 s, MUELLE_FUERZA 12, MUELLE_RADIO 0,7 m, EMBESTIDA_VELOCIDAD 14 m/s, EMBESTIDA_DURACION 0,18 s y EMBESTIDA_RECARGA 0,8 s.
**Lo que revisé en el diff:** los números de config.ts. Hice la cuenta de la altura del muelle (velocidad × velocidad ÷ (2 × gravedad)): con 11 llegaba justo a 3,02 m, y lo subí a 12 para tener margen. Acepté con «Allow once».
**Resultado:** bien. Funcionan el tiempo coyote, la memoria de salto, los muelles (llego a las terrazas) y la embestida con su recarga.
**Commit:** Motor del robot: salto con margen (coyote y memoria), muelles y embestida (sesión 4, paso 2).

### Prompt 19 · El ascensor cinemático (sesión 4, pasos 1 y 2) (1 ene 2027)

Texto redactado con ayuda de Claude

**Agente:** plan (para ver el plan) y luego build
**Modelo:** Big Pickle
**Prompt:**
>Lee @AGENTS.md, @src/config.ts, @src/fisica/mundo.ts, @src/jugador/control.ts, @src/mundo/azotea.ts y @herramientas/blender/azotea.py.
>Haz que la plataforma del ascensor suba y baje sola entre sus dos marcas ascensor (abajo y arriba de la torre), con una pausa arriba y otra abajo.
>- Sácala del collider trimesh estático y dale su propio cuerpo cinemático (kinematicPositionBased) que la mueva.
>- Para encontrarla no la busques por nombre: si en el guion de Blender no tiene una propiedad que la distinga, añádele movil = "ascensor" y vuelve a generar el GLB con blender --background --python herramientas/blender/azotea.py.
>- Si el robot está encima, la plataforma lo lleva con ella: suma al robot el movimiento de la plataforma en ese paso.
>- Si el robot está debajo cuando baja, la plataforma no cuenta como obstáculo para él y lo aparta hacia un lado, para que no lo hunda en el suelo.
>Pon los números (velocidad del ascensor y duración de las pausas) en src/config.ts.
>No hagas la captura con herramientas/captura.mjs: con npm run build basta, y lo compruebo yo en el navegador.
>Comentarios del código en español.
>No cambies nada todavía: explícame en pocas líneas qué vas a hacer en cada fichero.

**Cambio al pasar a build:**
>Hazlo, con tres cambios:
>1. Si el robot está debajo de la plataforma, no lo apartes siempre en X: apártalo hacia el lado más cercano, en la dirección horizontal (X y Z) que va del centro de la plataforma al robot.
>2. En cada paso, mueve primero la plataforma y después el robot con el movimiento de la plataforma.
>3. La actualización del ascensor no debe llamar a world.step: se sigue llamando una sola vez por paso, en mundo.paso(). Y el robot se mueve con su controlador, como ahora, no con setTranslation.

**Corrección tras probarlo (en plan):**
>Al probarlo hay tres problemas:
>1. El ascensor sube y baja solo aunque no haya nadie. Quiero que espere abajo hasta que alguien esté encima; entonces sube, hace la pausa arriba y vuelve a bajar solo.
>2. Si estoy debajo cuando baja, no me aparta: me atraviesa como si fuera transparente.
>3. Si voy encima, al llegar arriba la cabeza del robot choca con el techo, la plataforma sigue subiendo, me atraviesa y me caigo.
>Revisa en herramientas/blender/azotea.py qué hay encima de la marca ascensor de arriba y a qué altura, y compáralo con la altura del robot (CAPSULA_ALTURA). La parada de arriba tiene que dejar la plataforma a la altura del suelo de lo alto de la torre, con sitio para salir. Y si algo impide subir al robot que va encima, la plataforma debe pararse, no atravesarlo.
>Si encima de la parada de arriba hay una pieza, haz en ella un hueco en herramientas/blender/azotea.py del tamaño de la plataforma más un pequeño margen, para que la plataforma y el robot pasen por él, y que la plataforma se pare a ras de ese suelo. Si no hay nada encima, dime qué pieza es la que choca con la cabeza del robot.
>No cambies nada todavía: dime la causa de cada problema y qué vas a cambiar.

**Cambio al pasar a build (segunda vez):**
>Hazlo, con dos cambios: no uses el Raycaster; en azotea.py pon la marca Pto_Ascensor_Cima a y = 6,0 (ras del suelo de arriba) y que la plataforma pare en la marca. Y en corregirAscenso usa una tolerancia de 0,01 m en vez de 0,001.

**Qué hizo:** en `herramientas/blender/azotea.py` marcó la plataforma con `movil = "ascensor"`, cambió la losa `Torre_Cubierta` por 4 piezas que dejan un hueco de 2,2 × 2,2 m y puso la marca `Pto_Ascensor_Cima` a 6,0 m; después volvió a generar `azotea.glb`. En `src/mundo/azotea.ts` encuentra la plataforma por `userData.movil`, no por su nombre. En `src/fisica/mundo.ts` sacó la plataforma del collider fijo y le dio su propio cuerpo cinemático, que funciona por estados: espera abajo, sube cuando hay alguien encima, hace una pausa arriba y baja sola. En `src/jugador/control.ts` el robot que va encima se mueve con la plataforma; si algo le impide subir, la plataforma se para (`corregirAscenso`); y si está debajo, intenta apartarlo hacia el lado más cercano sin que la plataforma cuente como obstáculo. En `src/main.ts`, en cada paso, primero se actualiza el ascensor y después el robot, con un solo `world.step`. En `src/config.ts` añadió ASCENSOR_VELOCIDAD 1,5 m/s, ASCENSOR_PAUSA 1 s y ASCENSOR_EMPUJE_VELOCIDAD 6 m/s.
**Lo que revisé en el plan y en el diff:** en el primer plan, que no apartara al robot siempre en X, porque podía meterlo en la pared o tirarlo de la azotea; el orden dentro del paso; y que no llamara dos veces a `world.step`. Al probarlo encontré tres fallos (se movía sin nadie, me atravesaba por debajo y me chocaba la cabeza con la losa) y le pedí que buscara la causa sin tocar nada. En el segundo plan quité el Raycaster, porque era más sencillo poner la marca a la altura correcta, y subí la tolerancia a 1 cm para que el ascensor no fuera a tirones. Acepté los permisos con «Allow once».
**Resultado:** bien. El ascensor espera abajo, me sube por el hueco, para a ras del suelo de lo alto de la torre, puedo salir andando y después baja solo. Pendiente: si estoy debajo cuando baja, la plataforma todavía me atraviesa en vez de apartarme.
**Commit:** Ascensor: espera a que subas, pasa por un hueco en la losa y para a ras del suelo (sesión 4).
