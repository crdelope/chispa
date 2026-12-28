import { crearEscena } from "./mundo/escena";

const contenedor = document.querySelector<HTMLElement>("#app");
if (!contenedor) {
  throw new Error("No se encontró el contenedor #app");
}

const { renderer, escena, camara, controles, cubo } = crearEscena(contenedor);

renderer.setAnimationLoop(() => {
  cubo.rotation.x += 0.01;
  cubo.rotation.y += 0.01;
  controles.update();
  renderer.render(escena, camara);
});
