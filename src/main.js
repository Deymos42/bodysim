import { detectBackend } from './physics/backend.js';
import { createWorld } from './physics/world.js';
import { createView } from './scene/view.js';
import { createHud, showError } from './ui/hud.js';

async function start() {
  const detected = await detectBackend();
  const view = await createView(document.getElementById('view'), detected);
  // three puede caer a WebGL2 aunque haya adaptador: manda lo que se haya iniciado.
  const backend = view.usesWebGPU ? 'webgpu' : 'cpu';
  const world = createWorld(backend);
  const hud = createHud(backend);

  let last = performance.now();
  view.renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;

    world.step(dt);
    const physicsMs = performance.now() - now;

    view.render(dt);
    hud.frame(now, physicsMs);
  });
}

start().catch((error) => {
  console.error(error);
  showError('No se pudo iniciar el visor. Hace falta un navegador con WebGPU o WebGL2.');
});
