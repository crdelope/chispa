# Diario del proyecto · Chispa «juego 3D con IA»

## Paso 0 · Preparar la carpeta y el repositorio (13 dic 2026)

**Qué hice:** creé la carpeta del juego, la convertí en repositorio git con su `.gitignore` y la subí a un repositorio público de GitHub (crdelope/chispa).

**Órdenes:**
```powershell
cd ~
mkdir chispa
cd chispa
git init
mkdir docs
notepad .gitignore
git add .gitignore
git commit -m "Añade .gitignore: librerías, compilado, claves y capturas fuera del repo"
git remote add origin https://github.com/crdelope/chispa.git
git branch -M main
git push -u origin main
```

**Qué aprendí:** el `.gitignore` es la lista de ficheros y carpetas que git no guarda en los commits ni sube a GitHub, como `node_modules/` (las librerías, que se pueden volver a descargar) o `.env` (las claves, que nunca deben subirse). El repositorio local está en mi ordenador y es donde hago los commits; el de GitHub es una copia en internet que se actualiza cuando hago `git push`, y como es público, el profesor puede ver todo mi trabajo.

**Problemas y cómo los resolví:**
- Escribí `code docs/diseño.md` con ñ: los nombres de ficheros van sin ñ ni tildes, así que el fichero se llama `diseno.md`.
- VS Code avisó de ficheros «no confiables»: cancelé, abrí la carpeta entera con `code .` y elegí «Yes, I trust the authors».

## Paso 1 · El diseño en una página (13 y 28 dic 2026)

**Qué hice:** escribí `docs/diseno.md` con la idea, el escenario, el bucle de juego, las reglas, los controles y el filtro de alcance (mínimo jugable, versión 1.0 y fuera).

**Órdenes:**
```powershell
code .
git add docs/diseno.md
git commit -m "Empieza el diseño: Idea, Escenario y Bucle del juego"
git push
```

**Qué aprendí:** antes de programar hay que tener el juego escrito en una página: la idea, las reglas, los controles y, sobre todo, el filtro de alcance. El filtro decide desde el primer día qué entra en el mínimo jugable, qué entra en la versión 1.0 y qué se queda fuera; así el juego se puede terminar, porque no voy añadiendo cosas sin parar. También aprendí a usar en Markdown títulos (`#`, `##`, `###`), listas (`-` y `1.`) y negrita (`**texto**`).

**Problemas y cómo los resolví:**
- Al principio cambié una regla (volver a un puesto de carga) y eso obligaba a adaptar todas las sesiones: decidí seguir la regla original de Chispa.
- En Markdown, las líneas seguidas se juntan en un párrafo: usé listas (`1.` y `-`) para que cada cosa saliera en su línea.

## Paso 2 · Permisos del agente (28 dic 2026)

**Qué hice:** copié el `opencode.json` de la CLI y cambié las órdenes de `uv` por `npm run build`. También copié `prompts.md` y `diario.md` y los dejé solo con la estructura.

**Órdenes:**
```powershell
node --version
npm --version
Copy-Item ../cli-tareas/opencode.json opencode.json
Copy-Item ../cli-tareas/docs/prompts.md docs/prompts.md
git add opencode.json docs/diseno.md
git commit -m "Añade opencode.json con los permisos del agente y completa los controles del diseño"
git push
```

**Qué aprendí:** el `opencode.json` del proyecto dice qué puede hacer el agente solo (`allow`), qué tiene que preguntarme antes (`ask`) y qué tiene prohibido (`deny`). `npm run build` va en `allow` porque solo comprueba que el juego compila y no rompe nada. `npm install` va en `ask` porque descarga librerías de internet y cambia el proyecto, y quiero saber qué entra. `npm run dev` también va en `ask` porque arranca el servidor del juego y no termina nunca: esa orden la ejecuto yo en mi terminal.

**Problemas y cómo los resolví:** ninguno.

## Paso 2b · Montar el proyecto con OpenCode (28 dic 2026)

**Qué hice:** con OpenCode (Big Pickle), primero en modo plan y luego en build, monté el proyecto Vite + TypeScript estricto + Three.js. El agente creó `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html` y `src/main.ts`, instaló las librerías con `npm install` y comprobó con `npm run build` que compila. Yo revisé y aprobé cada diff, y después lo probé con `npm run dev`: en la consola del navegador (F12) salió la escena de Three.js.

**Órdenes:**
```powershell
opencode
npm run dev
git status
git add index.html package-lock.json package.json src tsconfig.json vite.config.ts
git commit -m "Monta el proyecto Vite + TypeScript estricto + Three.js (sesión 1, paso 2)"
git push
```

**Qué aprendí:** antes de dejar que el agente haga algo, hay que leer su plan, porque se le puede olvidar algo: en este caso faltaba `@types/three`, que TypeScript necesita para entender Three.js, y se lo pedí antes de pasar a build. En cada permiso hay que elegir «Allow once» y no «Allow always», para que siga preguntándome la próxima vez. `package.json` dice qué librerías y órdenes tiene el proyecto; `node_modules/` guarda las librerías y no se sube a GitHub, pero `package-lock.json` sí, porque guarda las versiones exactas. `npm run build` comprueba que el juego compila; `npm run dev` lo abre en el navegador y no termina hasta que lo paro.

**Problemas y cómo los resolví:**
- En el plan faltaba `@types/three`: se lo pedí al agente en un segundo mensaje antes de pasar a build.
- En un permiso estaba marcado «Allow always» por defecto: lo cambié a «Allow once» con la flecha del teclado.
- Con Vite en marcha, la ventana de PowerShell no me dejaba escribir órdenes: lo que escribía le llegaba a Vite. Lo paré con `q` + Intro (o Ctrl + C) y volvió a salir `PS C:\Users\crdel\chispa>`.

## Paso 3 · Instrucciones para el agente: AGENTS.md (28 dic 2026)

**Qué hice:** escribí el Prompt 2 en `prompts.md` y le pedí a OpenCode que lo leyera y lo ejecutara. En plan me propuso el `AGENTS.md`; le pedí que añadiera el nombre del proyecto en el título y, en build, lo creó en la raíz del proyecto con cuatro apartados: stack, organización de carpetas, órdenes y normas.

**Órdenes:**
```powershell
opencode
git add AGENTS.md docs/prompts.md
git commit -m "Añade AGENTS.md y el Prompt 2 (sesión 1, paso 3)"
git push
```

**Qué aprendí:** el modelo no recuerda nada de una sesión a otra, así que `AGENTS.md` es su memoria del proyecto: OpenCode lo lee solo al empezar cada sesión y así sabe qué juego es, con qué está hecho, dónde va cada cosa y qué no puede tocar. Por eso, después de crearlo, hay que abrir una sesión nueva (`/new` o volver a abrir OpenCode) para que lo lea. También aprendí a escribir primero el prompt en `prompts.md` y decirle al agente «lee el Prompt 2 y haz solo lo que dice»: así lo que lee el agente es exactamente lo que tengo apuntado.

**Problemas y cómo los resolví:**
- A la propuesta le faltaba decir de qué proyecto era (el título era solo «AGENTS.md»): se lo pedí al pasar a build.

## Paso 4 · La escena (28 dic 2026)

**Qué hice:** escribí el Prompt 3 en `prompts.md` y, en una sesión nueva de OpenCode (`/new`, para que leyera el `AGENTS.md`), le pedí que lo ejecutara. En plan me explicó qué haría y en build creó `src/mundo/escena.ts` con la función `crearEscena`, cambió `src/main.ts` para usarla y añadió en `index.html` un estilo para que el lienzo ocupe toda la ventana. Lo probé con `npm run dev`: se ve un cubo azul que gira sobre un suelo con rejilla, con su sombra, y la cámara se mueve con el ratón.

**Órdenes:**
```powershell
npm run dev
npm run dev -- --force
git status
git add index.html src
git commit -m "La escena: suelo con rejilla, cubo con sombra, luces y cámara con ratón (sesión 1, paso 4)"
git push
```

**Qué aprendí:** cualquier escena de Three.js necesita cuatro piezas para verse: el renderer, que dibuja la escena en el lienzo; la cámara en perspectiva, que dice desde dónde se mira; la luz de relleno, para que nada quede negro; y el sol, que da volumen y sombras. Todo objeto visible es una malla (`Mesh`), que junta una forma (la geometría, como `BoxGeometry`) y un material (de qué está hecho y de qué color). Para que haya sombras hacen falta tres cosas: activarlas en el renderer, que la luz y el cubo las proyecten (`castShadow`) y que el suelo las reciba (`receiveShadow`). La posición de cada objeto son tres números (x, y, z), y en Three.js la altura es la y: por eso el cubo, que mide 1 m, se sube 0,5 m para que quede apoyado en el suelo.

**Problemas y cómo los resolví:**
- En la consola salió «Multiple instances of Three.js being imported»: Three.js se cargaba dos veces porque Vite tenía guardada una copia vieja de las librerías de cuando solo usaba `three`. Lo arreglé parando Vite y arrancándolo con `npm run dev -- --force`, y recargando el navegador con Ctrl + F5.

## Paso 5 · El bucle a paso fijo (29 dic 2026)

**Qué hice:** con el Prompt 4, OpenCode creó `src/nucleo/bucle.ts` con el bucle del juego, `src/nucleo/fps.ts` con un contador de fps y cambió `src/main.ts` para usarlos. Lo probé con `npm run dev`: el cubo gira a velocidad constante y arriba a la izquierda sale «60 fps».

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Bucle a paso fijo de 1/60 s y contador de fps (sesión 1, paso 5)"
git push
```

**Qué aprendí:** cada ordenador dibuja un número distinto de fotogramas por segundo; si el cubo girara un poco en cada fotograma, en un ordenador rápido giraría más deprisa que en uno lento. Por eso el bucle separa la lógica del dibujo: la lógica avanza siempre en pasos iguales de 1/60 s (con un acumulador de tiempo que guarda lo que ha pasado y hace un paso por cada 1/60 s acumulado) y el dibujo pinta lo que hay cuando puede. Así el juego va igual en todos los ordenadores. El acumulador tiene un tope de 0,25 s para que, al volver de otra pestaña, no se hagan cientos de pasos de golpe. El contador de fps mide la parte del dibujo.

**Problemas y cómo los resolví:**
- En la consola salió un error 404 de `favicon.ico`: es el icono de la pestaña, que el navegador busca solo. No afecta al juego.

## Paso 6 · Los ojos del agente (29 dic 2026)

**Qué hice:** con el Prompt 5, OpenCode instaló Playwright y su Chromium y creó `herramientas/captura.mjs`, que abre el juego en un navegador sin ventana y guarda una imagen en `capturas/captura.png`. Añadí en `opencode.json` la regla para que el agente la pueda ejecutar sin preguntar.

**Órdenes:**
```powershell
node herramientas/captura.mjs
start capturas/captura.png
git add package.json package-lock.json herramientas opencode.json
git commit -m "Herramienta de captura sin pantalla con Playwright (sesión 1, paso 6)"
git push
```

**Qué aprendí:** el agente no ve el juego: solo sabe si compila. Con la captura puede comprobar cómo se ve lo que ha hecho, en vez de suponerlo. La herramienta arranca Vite ella sola, abre Chromium sin ventana (headless) y lo cierra todo al terminar. Con `--use-angle=swiftshader` dibuja aunque no haya tarjeta gráfica, pero va lento: en la captura salen 7 fps. Aun así el cubo gira a la misma velocidad, porque la lógica va a paso fijo de 1/60 s (lo del paso 5).

**Problemas y cómo los resolví:**
- La descarga de Chromium fue de unos 457 MB, mucho más de lo que dijo el agente: se guarda una sola vez en una carpeta de Playwright, no en el proyecto.
- Un `git push` falló con «fatal error in commit_refs_rules»: era un fallo momentáneo de GitHub. Lo repetí y funcionó; el commit no se pierde.

## Paso 7 · Publicado (29 dic 2026)

No es mío: `npm run desplegar` publica en el servidor del centro con el acceso del profesor. Lo que cuenta es mi repositorio de GitHub.

## Fin de la sesión 1

Cierro la sesión con la etiqueta de git `sesion-01`. Resultado: un cubo que gira sobre una rejilla, con sombra, cámara que se mueve con el ratón y contador de fps. Compruebo que el cubo gira igual aunque bajen los fps (en la captura, a 7 fps) y que la imagen no se deforma al cambiar el tamaño de la ventana.

# Sesión 2 · El mundo

## Pasos 1 y 2 · El escenario por guion y el convenio con el juego (29 dic 2026)

**Qué hice:** añadí la carpeta de Blender al PATH para poder usarlo desde PowerShell. Con el Prompt 6, OpenCode escribió `herramientas/blender/azotea.py`, un guion de Python que construye la azotea en Blender y la exporta a `public/modelos/azotea.glb`. Cada pieza que choca lleva la propiedad `colision = 1` y los puntos especiales (apariciones, chispa, turbos, muelles y ascensor) son objetos vacíos con la propiedad `tipo`.

**Órdenes:**
```powershell
blender --version
Get-ChildItem "C:/Program Files/Blender Foundation"
$actual = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$actual;C:\Program Files\Blender Foundation\Blender 5.3", "User")
blender --background --python herramientas/blender/azotea.py
Get-Item public/modelos/azotea.glb | Select-Object Name, Length
git add herramientas public
git commit -m "Azotea por guion de Blender exportada a GLB con colision y tipo (sesión 2, pasos 1 y 2)"
git push
```

**Qué aprendí:** el escenario no se dibuja a mano: lo construye un guion. El agente no puede mover vértices con el ratón, pero sí escribir y corregir código; las medidas están en constantes arriba del guion y, si cambio una (por ejemplo `ALTO_TORRE`), vuelvo a ejecutarlo y el `.glb` se regenera. El juego reconocerá cada pieza por sus propiedades (`colision` y `tipo`), que llegan a Three.js en `userData`, y no por su nombre, porque Blender renombra las copias solo (`caja.001`). Blender usa Z hacia arriba y Three.js Y, pero el exportador lo convierte solo.

**Problemas y cómo los resolví:**
- PowerShell no encontraba `blender`: la carpeta de Blender no estaba en el PATH. La añadí al PATH de mi usuario con `SetEnvironmentVariable` (sin `setx`, que puede cortar el PATH) y abrí una terminal nueva, porque las que ya estaban abiertas no ven el cambio.
- En el plan, la tarima medía 0,6 m, y el robot solo podrá subir escalones de hasta 0,35 m: la bajé a 0,3 m.
- El `.glb` ocupa 63 kB y el de Chispa unos 350 kB: mi azotea tiene menos piezas de decorado, y no es un problema.

## Paso 3 · La carga del GLB (29 dic 2026)

**Qué hice:** con el Prompt 7, OpenCode creó `src/mundo/azotea.ts`, que carga `azotea.glb` en el juego y devuelve las marcas (apariciones, chispa, turbos, muelles y ascensor). Quitó el cubo, el suelo y la rejilla de la sesión 1 y puso la cámara a dar vueltas sola. Ahora en el navegador se ve mi azotea entera.

**Órdenes:**
```powershell
npm run dev
git add src opencode.json
git commit -m "Carga la azotea GLB y sus marcas por userData; cámara que gira sola (sesión 2, paso 3)"
git push
```

**Qué aprendí:** `GLTFLoader` lee el `.glb` y, con `traverse`, se recorren todos sus objetos uno a uno. Las propiedades que puse en Blender (`colision` y `tipo`) llegan a Three.js en `userData`, y así el juego encuentra las marcas sin depender de los nombres. La posición de una marca se toma con `getWorldPosition`, porque si está colgada de otro objeto su `position` es respecto a su padre, no al mundo. Cargar un modelo tarda, así que la función es `async` y hay que esperarla con `await` dentro de otra función `async`.

**Problemas y cómo los resolví:**
- El plan usaba `await` fuera de una función (top-level await), que Vite no acepta con mi configuración: le pedí meterlo en una función `iniciar()`.
- TypeScript no conocía `import.meta.env.BASE_URL`: el agente añadió `src/vite-env.d.ts`, que le explica lo que añade Vite.
- La regla `"rm *": "deny"` no impide borrar con `Remove-Item` ni con `del`: añadí esas dos reglas en `opencode.json` y reinicié OpenCode para que las lea.
- En el suelo salen unas ondas: es el «acné de sombra», cuando una superficie se hace sombra a sí misma. Se arregla con `shadow.bias` en el paso 6.
- Big Pickle no puede ver imágenes: las capturas las reviso yo.

## Paso 4 · Texturas sin descargar nada (29 dic 2026)

**Qué hice:** con el Prompt 8, OpenCode creó `src/mundo/texturas.ts`, que dibuja con código unas losas de hormigón en un canvas, y las aplicó a las superficies por donde se anda. Ahora el suelo tiene losas con juntas, en vez de un gris liso.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Texturas de losas en canvas: color, normales y rugosidad (sesión 2, paso 4)"
git push
```

**Qué aprendí:** una textura es una imagen que se pega sobre una malla, y las coordenadas UV dicen dónde va cada punto de la imagen. Del mismo dibujo salen tres capas: el mapa de color (cómo se ve), el mapa de normales (un relieve falso, para que la luz reaccione como si las juntas estuvieran hundidas) y el mapa de rugosidad (qué brilla y qué no). Todo sale de un mapa de altura, donde lo claro está alto y lo oscuro bajo. Como la textura se dibuja con código, no hay que descargar ninguna imagen ni apuntar su licencia.

**Problemas y cómo los resolví:**
- Para que OpenCode leyera las reglas nuevas de `opencode.json`, no bastaba con `/new`: tuve que cerrarlo con Ctrl + C y volver a abrirlo.

## Paso 5 · Cielo y ambiente (29 dic 2026)

**Qué hice:** con el Prompt 9, OpenCode creó `src/mundo/cielo.ts` (cúpula con degradado, niebla y nubes) y amplió el panel de fps para que muestre también las llamadas de dibujo y los triángulos, y se oculte con F3. Al ver el resultado, le pedí que cada nube tuviera tres óvalos con tamaños y tonos distintos, y que hubiera nubes altas, pero lejos de la azotea.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Cielo con degradado, niebla, 48 nubes de tres óvalos en una llamada y panel F3 (sesión 2, paso 5)"
git push
```

**Qué aprendí:** cada objeto distinto es una orden a la tarjeta gráfica (una llamada de dibujo) en cada fotograma. Si muchos objetos son copias de la misma forma, una malla instanciada (`InstancedMesh`) los dibuja todos en una sola llamada: se manda la forma una vez y la lista de posiciones. Las copias no tienen por qué parecer iguales: a cada una se le puede dar su tamaño, su giro y su color. El presupuesto de un juego web es de menos de 200 llamadas y unos 300 000 triángulos, y lo controlo con el panel de F3. La cúpula del cielo se dibuja por dentro (`BackSide`) porque la cámara está dentro de ella, y la niebla se mide desde la cámara, no desde el centro.

**Problemas y cómo los resolví:**
- Las 48 nubes eran el mismo óvalo y se veían raras: hice cada nube con tres óvalos al azar, sin perder la llamada única (144 instancias, 37 llamadas en total).
- No había nubes por encima, pero una nube justo encima taparía la cámara del juego: las puse altas y lejos, fuera de la órbita de la cámara.
- Vistas desde abajo, algunas nubes salen muy oscuras, por la luz de relleno gris que viene de abajo. Desde la cámara del juego casi no se ve.

## Paso 6 · La luz (29 dic 2026)

**Qué hice:** con el Prompt 10, OpenCode ajustó la luz en `src/mundo/escena.ts`: el sol ahora cubre con sus sombras toda la azotea, desaparecieron las ondas del suelo, la luz de relleno es más suave y hay un mapa de entorno para que lo metálico refleje algo.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "La luz: sol que cubre la azotea, sin acné de sombra, relleno suave y mapa de entorno (sesión 2, paso 6)"
git push
```

**Qué aprendí:** el sol calcula sus sombras solo dentro de una zona (su cámara de sombras): si la zona es pequeña, las sombras se cortan en los bordes, y si es grande, hace falta un mapa de sombras con más resolución. El «acné de sombra» son ondas que salen cuando una superficie se hace sombra a sí misma, y se corrige alejando un poco la sombra con `shadow.bias` y `shadow.normalBias`. Si la luz de relleno es muy fuerte, tapa las sombras: menos relleno y más sol. El mapa de entorno es una «foto» invisible de alrededor que da reflejos a lo metálico, pero también ilumina, por eso se controla con `environmentIntensity`.

**Problemas y cómo los resolví:**
- El mapa de entorno puede aclarar las sombras: lo dejé en `environmentIntensity = 0.4` desde el principio.

## Paso 7 · Créditos (29 dic 2026)

**Qué hice:** escribí `CREDITOS.md` en la raíz del proyecto: lo que he hecho yo (la azotea, las texturas, el cielo y las nubes, todo generado con código) y las librerías y herramientas que uso, con su licencia.

**Qué aprendí:** cada cosa que usa un juego tiene un autor y una licencia, que dice cómo se puede usar. Hay que llevar la lista desde el principio, no al final. Como mis texturas y mi escenario se generan con código, no tengo que dar créditos de imágenes ni de modelos descargados.

## Fin de la sesión 2

Cierro la sesión con la etiqueta `sesion-02`. Resultado: mi azotea flotante completa, con losas, cielo con degradado, niebla y 48 nubes, y la cámara dando vueltas alrededor. Comprobaciones: el panel marca 37 llamadas de dibujo y 13 580 triángulos (el presupuesto es de 200 y 300 000). Cambié `ALTO_TORRE` en el guion, lo volví a ejecutar y la torre creció sin abrir Blender.

# Sesión 3 · El protagonista

## Paso 1 · El modelo del robot (29 dic 2026)

**Qué hice:** con el Prompt 11, OpenCode descargó el robot RobotExpressive del repositorio oficial de three.js a `public/modelos/robot.glb` (464 kB) y lo inspeccionó con Blender sin ventana: trae 3 materiales (Main, Grey, Black), 14 animaciones (entre ellas Idle, Walking, Running y Jump) y 43 huesos. Añadí el robot a `CREDITOS.md`, con su autor y su licencia CC0.

**Órdenes:**
```powershell
git add public/modelos/robot.glb CREDITOS.md docs/prompts.md
git commit -m "Añade el robot RobotExpressive (CC0) y sus créditos (sesión 3, paso 1)"
git push
```

**Qué aprendí:** antes de escribir código con un modelo, hay que mirar qué trae (materiales, animaciones y huesos) para que el agente use los nombres de verdad y no se los invente. Un modelo con licencia CC0 se puede usar, cambiar y repartir sin pedir permiso, pero igualmente lo apunto en los créditos.

**Problemas y cómo los resolví:**
- Para mirar el modelo, el agente quería crear un fichero temporal fuera del proyecto y borrarlo después (y borrar está prohibido en mi `opencode.json`): le pedí que usara Blender, sin ficheros temporales.

## Paso 2 · El personaje (29 dic 2026)

**Qué hice:** con el Prompt 12, OpenCode creó `src/jugador/personaje.ts` con la clase Personaje, y puso un robot naranja en el primer punto de aparición. Con las teclas 1, 2, 3 y 4 cambia entre Idle, Walking, Running y Jump, con un fundido suave.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Clase Personaje: clon con esqueleto propio, color, fundidos y 1,8 m de alto (sesión 3, paso 2)"
git push
```

**Qué aprendí:** un personaje se anima moviendo los huesos de su esqueleto, y cada animación (Idle, Running…) es un clip con nombre. Para tener varios robots, cada uno necesita su propio esqueleto (`SkeletonUtils.clone`, no `clone()`) y su propia copia del material Main, para tener su color. El AnimationMixer reproduce los clips, y `crossFadeTo` mezcla uno con otro durante 0,3 s para que no se corte en seco. La animación la decidirá el estado del robot, no las teclas, para que sirva igual para mí, para los rivales y para los robots de la red.

**Problemas y cómo los resolví:**
- Ninguno. Metí en el prompt los fallos que cuenta la sesión 3 (robot diminuto, clones que comparten huesos, robot que desaparece en el borde) y no aparecieron.
- El robot añade 19 llamadas de dibujo (56 en total), porque está hecho de muchas piezas. Con 8 robots habrá que vigilar el límite de 200.

## Paso 3 · La entrada (29 dic 2026)

**Qué hice:** con el Prompt 13, OpenCode creó `src/nucleo/entrada.ts`, que junta teclado, ratón y mando en una sola estructura (Entrada), y la conectó al bucle para leerla una vez por paso de lógica. De momento la escribe en la consola; el robot todavía no se mueve.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Entrada: teclado, ratón y mando en una sola estructura; ignora mandos fantasma (sesión 3, paso 3)"
git push
```

**Qué aprendí:** si teclado, ratón y mando acaban en la misma estructura, el resto del juego no necesita saber qué dispositivo hay, y los rivales del ordenador podrán producir la misma Entrada que yo. Saltar y embestir son pulsaciones: solo valen en el paso en que se pulsan, y hay que ignorar las repeticiones del teclado al mantener una tecla. En diagonal, la dirección se corrige para que no valga más de 1. Las teclas solo llegan a la página cuando tiene el foco, por eso hay que hacer clic en el juego primero.

**Problemas y cómo los resolví:**
- Al probarlo, el ratón y Q/E funcionaban, pero `mover` salía siempre a 0 al pulsar WASD. Era un «mando fantasma»: Windows anunciaba un mando que no estaba conectado, y su stick a 0 pisaba el teclado. Se lo expliqué al agente y ahora solo lee un mando conectado de verdad.
- La consola me engañaba: al desplegar un objeto, enseña cómo está en ese momento, no cómo estaba cuando se escribió. Se arregla escribiéndolo como texto con `JSON.stringify`.

## Paso 4 · El movimiento (30 dic 2026)

**Qué hice:** con el Prompt 14, OpenCode creó `src/jugador/control.ts`, el motor del robot, y `src/config.ts`, con todos los números del movimiento. Ahora llevo el robot por la azotea con WASD o las flechas: arranca y frena con suavidad, salta con Espacio, se gira hacia donde va y cambia de animación solo. La cámara se queda quieta hasta el paso 5.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Movimiento del robot: aceleración, frenada, salto, gravedad y animación por estado (sesión 3, paso 4)"
git push
```

**Qué aprendí:** lo que hace que un movimiento se sienta de juego son la aceleración y la frenada: el robot no arranca ni se para de golpe, sino que llega a su velocidad en 0,25 s y frena en 0,2 s. El salto es una velocidad hacia arriba que la gravedad va restando cada paso, y con 7 m/s y una gravedad de 20 llega a 1,22 m de alto. La animación la elige el estado del robot (parado, andando, corriendo o en el aire), no las teclas. Con todos los números en `config.ts`, ajustar cómo se siente el robot es cambiar un número.

**Problemas y cómo los resolví:**
- En plan, el agente me preguntó si conectaba ya la cámara al ratón y a Q/E. Le dije que no: la cámara es el paso 5 y allí cambiará entera, y así cada paso hace una sola cosa.
- El robot atraviesa las cajas y puede andar por el aire fuera de la azotea: es normal, porque las físicas son de la sesión 4.

## Pasos 5 y 6 · La cámara en tercera persona y los números juntos (30 dic 2026)

**Qué hice:** con el Prompt 15, OpenCode creó `src/mundo/camara.ts`, una cámara que va detrás del robot y lo sigue con un poco de retardo. Gira alrededor del robot con el ratón, Q/E o el stick, y W siempre va hacia donde miro. Quitó los OrbitControls y puso todos los números de la cámara en `src/config.ts`, junto a los del movimiento (eso es el paso 6).

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Cámara en tercera persona con números en config.ts; corrige la altura del robot (sesión 3, pasos 5 y 6)"
git push
```

**Qué aprendí:** una cámara en tercera persona se describe con dos ángulos (cuánto gira alrededor del robot y cuánto se inclina) y una distancia, y la inclinación se limita para que no pase por debajo del suelo. Para que siga al robot con suavidad sin depender de los fps, se usa `1 - Math.exp(-suavizado * paso)`: con la misma fórmula va igual a 30 que a 144 fps. Con todos los números en `config.ts`, para cambiar cómo se siente el juego basta con tocar un número.

**Problemas y cómo los resolví:**
- La primera vez el agente tardó 34 minutos: la captura con SwiftShader se quedaba colgada y la CPU iba al máximo. En la corrección le pedí que no la usara y lo comprobé yo en el navegador.
- El robot se veía enorme, como si la cámara estuviera muy cerca. La cámara estaba bien: el robot medía casi 5,9 m, porque su altura se calculaba solo con las manos. Ahora se mide con todos los vértices y los huesos, y mide 1,792 m. Yo lo veía grande desde el paso 2, pero me fié de la medida que dio el agente. Lección: lo que veo al probar el juego vale más que lo que dice el agente, y una cuenta sencilla (cuánto debería ocupar en la pantalla) sirve para comprobarlo.

## Fin de la sesión 3

Cierro la sesión con la etiqueta `sesion-03`. Resultado: un robot que corre y salta por la azotea con la cámara detrás. Todavía atraviesa las paredes: las físicas son de la sesión 4. Comprobaciones: en diagonal corre igual de rápido que en recto, y al soltar las teclas frena en un instante, no en seco.

# Sesión 4 · Físicas y reglas

## Paso 1 · El mundo físico (30 dic 2026)

**Qué hice:** con el Prompt 16, OpenCode añadió Rapier, el motor de físicas. Todas las piezas de la azotea con `colision` forman un solo collider de malla de triángulos, y el robot es una cápsula movida por el controlador de personaje de Rapier. Ahora el robot choca con las cosas, sube la tarima y las rampas, se cae por el borde y vuelve a su punto de aparición. Después tuve un problema de rendimiento y lo investigué midiendo.

**Órdenes:**
```powershell
npm run dev
git add package.json package-lock.json src
git commit -m "Físicas con Rapier: trimesh del escenario y cápsula con KinematicCharacterController; ajustes y medición de rendimiento (sesión 4, paso 1)"
git push
```

**Qué aprendí:** un motor de físicas tiene tres clases de cuerpos: estáticos (el escenario, que nunca se mueve), dinámicos (los mueve la gravedad) y cinemáticos (los mueve mi código, como el robot y el ascensor). Las físicas no chocan con lo que se ve, sino con una forma que yo elijo: el escenario es una malla de triángulos exacta, y el robot, una cápsula, que es redonda por abajo y sube escalones sin engancharse. El controlador de personaje sube escalones de hasta 0,35 m (por eso la tarima mide 0,3 m), pero deja de hacerlo si en el mismo movimiento se le pide caer mucho. El mundo físico avanza con `world.step()`, una sola vez por paso, aunque haya varios robots. Y lo más importante de hoy: antes de cambiar código por un problema de rendimiento, hay que medir. El panel de F3 me dijo que la lógica tardaba menos de 1 ms y que lo que se disparaba era el dibujo.

**Problemas y cómo los resolví:**
- Al mover la cámara con el ratón, los fps bajaban de 60 a unos 11. Primero pensamos que era el código del ratón y lo revisamos, pero siguió igual (también en Chrome).
- Añadí al panel cuánto tarda la lógica y cuánto el dibujo: la lógica iba bien y el dibujo llegaba a 100 ms. La gráfica no daba abasto.
- Bajé la resolución interna (`PIXEL_RATIO_MAX = 1`), quité las sombras suaves y puse el mapa de sombras a 1024. Mejoró un rato, pero luego volvió a fallar (hasta 150 ms).
- Añadí al panel las geometrías y texturas cargadas: no crecen, así que no hay fuga de memoria. Lo más probable es que el portátil se caliente y baje la velocidad de la gráfica. Para probar: jugar con el cargador enchufado y en modo de máximo rendimiento.

## Extra · Publicar el juego en GitHub Pages (31 dic 2026)

**Qué hice:** con el Prompt 17, OpenCode creó una receta de GitHub Actions (`.github/workflows/publicar.yml`) que, en cada `git push`, compila el juego y lo publica en GitHub Pages. Activé en GitHub Settings → Pages → Source: GitHub Actions. Ahora el juego está en https://crdelope.github.io/chispa/ y se puede jugar desde cualquier ordenador, sin instalar nada.

**Órdenes:**
```powershell
git add .github docs/prompts.md
git commit -m "Publica el juego en GitHub Pages con GitHub Actions"
git push
```

**Qué aprendí:** GitHub Actions es una receta que GitHub sigue solo en un ordenador suyo cada vez que hago `git push`: descarga el proyecto, instala las librerías con `npm ci` (las versiones exactas de `package-lock.json`), compila con `npm run build` y publica la carpeta `dist`. Si el juego no compila, no se publica. El `base: "./"` de la sesión 1 es lo que hace que funcione en una subcarpeta como `/chispa/`. Hay que dar solo los permisos necesarios, como en `opencode.json`.

**Problemas y cómo los resolví:**
- Activé GitHub Pages antes del push, para que la primera publicación no fallara.
- El agente me propuso dar a GitHub Actions permisos de escritura en todo el repositorio, pero no hacía falta: la receta ya pide sus propios permisos.

**Prueba de rendimiento en otro ordenador:** con la dirección de GitHub Pages probé el juego en el ordenador del trabajo, que es más potente. Va a 60 fps y a veces baja a unos 45 fps, y casi no se nota. En mi portátil bajaba hasta 11 fps. Eso confirma que el problema del paso 1 era sobre todo la potencia de mi portátil, no un fallo del código. Las bajadas pequeñas son normales (la gráfica prepara cada cosa la primera vez que sale en pantalla, y el navegador limpia la memoria de vez en cuando), y el juego se aligerará en la sesión 7, juntando mallas.

## Paso 2 · El motor del robot (1 ene 2027)

**Qué hice:** con el Prompt 18, OpenCode añadió al control del robot el salto con margen (tiempo coyote y memoria de salto), los muelles y la embestida, con todos sus números en `config.ts`. Lo probé y todo funciona.

**Órdenes:**
```powershell
npm run dev
git add src
git commit -m "Motor del robot: salto con margen (coyote y memoria), muelles y embestida (sesión 4, paso 2)"
git push
```

**Qué aprendí:** los juegos de plataformas hacen trampas a favor del jugador: el tiempo coyote deja saltar un instante después de salirse del borde, y la memoria de salto se acuerda de una pulsación hecha un poco antes de aterrizar. Así el juego parece justo aunque no pulses en el momento exacto. La altura de un salto se calcula con velocidad × velocidad ÷ (2 × gravedad): con eso comprobé que el muelle llega a las terrazas. La embestida es un acelerón corto con un tiempo de recarga, para que no se pueda repetir sin parar.

**Problemas y cómo los resolví:**
- La fuerza del muelle que propuso el agente (11) hacía subir al robot 3,02 m, justo la altura de las terrazas: la subí a 12 (unos 3,6 m) para que hubiera margen.

## El ascensor (1 ene 2027)

**Qué hice:** con el Prompt 19, OpenCode hizo que la plataforma de la torre funcione como un ascensor: espera abajo, sube cuando me pongo encima, pasa por un hueco en la losa de arriba, para a ras del suelo y después baja sola. Así se puede llegar a lo alto de la torre, que mide 6 m y no se alcanza ni con un muelle (unos 3,6 m).

**Órdenes:**
```powershell
npm run dev
git add src herramientas public
git commit -m "Ascensor: espera a que subas, pasa por un hueco en la losa y para a ras del suelo (sesión 4)"
git push
```

**Qué aprendí:** un cuerpo cinemático es uno que mueve el código, no la física. La plataforma estaba dentro del collider fijo del escenario, que no se mueve nunca, y hubo que sacarla y darle su propio cuerpo. El controlador del robot no se mueve solo con la plataforma: hay que sumarle el movimiento de la plataforma en cada paso, y primero se mueve la plataforma y después el robot. Cuando algo no funciona, es mejor pedirle al agente que busque la causa sin tocar nada, y revisar su explicación antes de dejarle cambiar el código. Y que una marca del escenario tiene que estar donde dice lo que significa: la de arriba estaba medio metro por encima del suelo, y la bajé a 6,0 m para que indicara dónde se para el ascensor.

**Problemas y cómo los resolví:**
- El ascensor subía y bajaba aunque no hubiera nadie: le pedí que esperara abajo hasta que alguien se subiera.
- Al llegar arriba, la cabeza del robot chocaba con la losa de la torre y la plataforma me atravesaba: se me ocurrió que un ascensor creíble necesita un hueco por el que pasar. El agente comprobó que encima había una losa maciza, hizo el hueco en el guion de Blender y la plataforma ahora para a ras del suelo.
- En el plan quería usar un Raycaster para buscar dónde parar: le pedí que pusiera la marca a la altura correcta, que es más sencillo.
- No podía pegar texto en OpenCode: escribí la corrección a mano y la copié después en `prompts.md`.
- Pendiente: si estoy debajo cuando baja, la plataforma todavía me atraviesa en vez de apartarme.

