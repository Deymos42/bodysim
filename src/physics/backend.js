/**
 * Elige dónde se calculará la física. `?backend=cpu` fuerza el fallback.
 * @returns {Promise<'webgpu' | 'cpu'>}
 */
export async function detectBackend() {
  const forced = new URLSearchParams(location.search).get('backend');
  if (forced === 'cpu' || !navigator.gpu) return 'cpu';

  try {
    return (await navigator.gpu.requestAdapter()) ? 'webgpu' : 'cpu';
  } catch (error) {
    console.warn('WebGPU no disponible, se usa CPU:', error);
    return 'cpu';
  }
}
