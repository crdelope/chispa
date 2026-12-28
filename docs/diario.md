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
