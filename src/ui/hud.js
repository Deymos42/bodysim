const REFRESH_MS = 500;

/**
 * HUD con fps y milisegundos de física por frame, promediados cada medio segundo.
 * @param {'webgpu' | 'cpu'} backend
 */
export function createHud(backend) {
  const fps = document.getElementById('hud-fps');
  const physics = document.getElementById('hud-physics');
  document.getElementById('hud-backend').textContent = backend === 'webgpu' ? 'WebGPU' : 'CPU';

  let since = performance.now();
  let frames = 0;
  let physicsSum = 0;

  return {
    /** Se llama una vez por frame, con el instante actual y lo que tardó la física. */
    frame(now, physicsMs) {
      frames += 1;
      physicsSum += physicsMs;
      const elapsed = now - since;
      if (elapsed < REFRESH_MS) return;

      fps.textContent = Math.round((frames * 1000) / elapsed);
      physics.textContent = `${(physicsSum / frames).toFixed(2)} ms`;
      since = now;
      frames = 0;
      physicsSum = 0;
    },
  };
}

export function showError(message) {
  const box = document.getElementById('error');
  box.textContent = message;
  box.hidden = false;
}
