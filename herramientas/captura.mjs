// Herramienta de captura: arranca Vite, abre el juego en Chromium sin pantalla y guarda una imagen.
// Uso: node herramientas/captura.mjs

import { createServer } from "vite";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(__dirname, "..");
const rutaCaptura = resolve(raiz, "capturas", "captura.png");

async function main() {
  // Arranca el servidor de Vite en modo desarrollo para servir el juego.
  const servidor = await createServer({
    root: raiz,
    configFile: resolve(raiz, "vite.config.ts"),
    server: { host: "127.0.0.1", port: 0 },
  });
  await servidor.listen();
  const direccion = servidor.resolvedUrls?.local?.[0];
  if (!direccion) {
    throw new Error("No se pudo obtener la URL del servidor de Vite.");
  }

  let navegador;
  try {
    // Lanza Chromium sin pantalla con SwiftShader para dibujar WebGL sin GPU.
    navegador = await chromium.launch({
      args: ["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
    });
    const contexto = await navegador.newContext({ viewport: { width: 1280, height: 720 } });
    const pagina = await contexto.newPage();

    await pagina.goto(direccion, { waitUntil: "networkidle" });
    // Espera unos segundos para que la escena se dibuje y el cubo rote un poco.
    await pagina.waitForTimeout(3000);

    await mkdir(resolve(raiz, "capturas"), { recursive: true });
    await pagina.screenshot({ path: rutaCaptura });

    console.log(`Captura guardada en: ${rutaCaptura}`);
  } finally {
    // Cierra todo aunque falle algo.
    if (navegador) {
      await navegador.close();
    }
    await servidor.close();
  }
}

main().catch((error) => {
  console.error("Error al generar la captura:", error);
  process.exit(1);
});
