/**
 * Mundo físico. En M0 está vacío: solo fija la interfaz que usará el solver XPBD.
 * @param {'webgpu' | 'cpu'} backend
 */
export function createWorld(backend) {
  return {
    backend,
    /** Avanza la simulación `dt` segundos. */
    step(dt) {},
  };
}
