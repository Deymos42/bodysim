# Investigación previa: ¿fork o solver propio?

Fecha: 2026-12-26. 16 repos clonados en `refs/` (no se sube). Todo lo de abajo sale de leer o
ejecutar el código; lo que solo afirma un README está marcado como tal.

## RECOMENDACIÓN

**Solver XPBD propio y mínimo, sin fork.**
1. Los tres más parecidos a lo que queremos (JiggleLab, cell-engine, Jelly) no tienen licencia: no se puede copiar nada.
2. De los reutilizables, ninguno junta tela, tejido blando y cuerdas, ni hace contacto con un cuerpo blando.
3. webcloth2, el fork obvio por stack y licencia, tiene el solver mal: la fricción no hace nada y la rigidez cambia con las iteraciones.
4. ThreadFit es el mejor solver de tela reutilizable, pero es C++ (exige Zig), sin GPU y su módulo de corte solo choca con suelo y una barra.
5. Se copian piezas sueltas con su aviso de licencia: `jspdown/cloth` → `src/physic/constraints.ts` (`color()`); `webcloth2` → `src/lib/cloth/ClothBuilder.ts`; `three-drape` → `src/cut.ts`.
6. Se portan a JS, con atribución: contacto y fricción de `ThreadFit/cut/Solver.inl` (`candidate`, `contactSolve`, `fixedContacts`) y rasgado y roce con piel de `pose-cloth-studio/src/knit/stocking.js`.

## Tabla

Calidad: B = baja, M = media, A = alta. Estrellas a 2026-12-26.

| repo | licencia (fichero) | ★ / último commit | qué resuelve exactamente | calidad | cuánto reusaríamos | coste de integrar |
|---|---|---|---|---|---|---|
| [dubiousvibecoder/JiggleLab](https://github.com/dubiousvibecoder/JiggleLab) | **ninguna** | 2 / 2026-12-21 | Pecho y glúteo: malla XPBD de aristas + volumen, más 3 modos amortiguados globales (híbrido, no FEM). Mano de 5 dedos que empuja y agarra. Prendas con autocontacto. Quitarse la ropa es una animación por progreso, no física | A | 0 (legal). Solo ideas | – |
| [ketaevweb/webcloth2](https://github.com/ketaevweb/webcloth2) | MIT | 1 / 2026-10-20 | Tela CPU + WebGPU, 16 colisionadores, rotura de aristas | M (B el solver) | `ClothBuilder.ts` (301 líneas) | Bajo la pieza; alto el motor, hay que rehacer el solver |
| [jspdown/cloth](https://github.com/jspdown/cloth) | MIT | 23 / 2023-05-05 | Tela XPBD de pasos pequeños en WebGPU con coloreado de grafo. Sin colisiones, fricción ni CPU | A, abandonado | `color()` y la estructura de los 4 shaders | Bajo |
| [serdarozturk/three-drape](https://github.com/serdarozturk/three-drape) | Apache-2.0 + NOTICE | 28 / 2026-12-12 | Tela con optimizador **neuronal** (NeDO), no XPBD. Choca con mallas animadas, autocontacto, corte | A | `src/cut.ts` | Bajo la pieza; el motor no vale: su CPU no es tiempo real |
| [rubenvieira/fray](https://github.com/rubenvieira/fray) | **GPL-3.0** | 0 / 2026-12-20 | Tela hilo a hilo que se deshilacha, solo WebGPU | B (`worker.js`: 17.438 líneas) | 0 (obligaría a publicar bodysim en GPL) | – |
| [feldaher/cell-engine](https://github.com/feldaher/cell-engine) | **ninguna** | 0 / 2026-11-27 | Tetraedros corrotacionales + volumen, contacto entre piezas, agarre, corte por plano | A | 0 (legal) | – |
| [xj85770/Jelly](https://github.com/xj85770/Jelly) | **ninguna**; es fork de scottstts/Jelly-Baby (hoy GPL-3.0) | 0 / 2026-09-06 | Gelatina neo-Hookean XPBD, contacto con suelo, WASM con alternativa JS. El mejor modelo de tejido visto | A | 0 (legal) | – |
| [ycwdjb599-hub/ThreadFit](https://github.com/ycwdjb599-hub/ThreadFit) *(nuevo)* | MIT el código; la ropa y el movimiento de ejemplo, **no** | 380 / 2026-12-24 | `cut/`: tela XPBD con λ, corte libre, autocontacto, fricción, reposo. `runtime/`: ropa por capas sobre un cuerpo, con datos preparados a mano | A (denso, muchos ajustes finos) | Contacto, fricción y corte como referencia o port | Medio portar; alto adoptarlo (Zig, WASM) |
| [w3ng-git/pose-cloth-studio](https://github.com/w3ng-git/pose-cloth-studio) *(nuevo)* | MIT | 1 / 2026-12-16 | Media tubular XPBD que se rasga, con fricción estática y dinámica sobre la piel. Falda con Verlet | M (atado a su pierna) | Ideas de `stocking.js` (906 líneas) | Medio |
| [zalo/Tetrament](https://github.com/zalo/Tetrament) *(nuevo)* | MIT | 16 / 2026-07-28 | Tetraedros FEM en GPU y generador de tetraedros | A | `lib/tetrahedralize/` para preparar mallas | Medio (pide three ≥ 0.185) |
| [5umm3r/softserve-physics](https://github.com/5umm3r/softserve-physics) *(nuevo)* | MIT | 1 / 2026-12-25 | Hebra XPBD con flexión, autocontacto y fricción. Es helado, no cuerda | A | Contacto hebra-hebra de `src/cream.js`, como referencia | Medio |
| [SlimeCodex/Booboink](https://github.com/SlimeCodex/Booboink) *(nuevo)* | MIT | 201 / 2026-12-26 | Dos muelles amortiguados que mueven huesos | M | Idea de plan B muy barato | Bajo |
| [xloveee/jiggle-physics](https://github.com/xloveee/jiggle-physics) *(nuevo)* | BSD-3 | 46 / 2026-09-07 | Muelle exacto por hueso con esferas y cápsulas | M | Lo mismo | Bajo |
| [markeasting/THREE-XPBD](https://github.com/markeasting/THREE-XPBD) *(nuevo)* | MIT | 67 / 2026-10-12 | Cuerpos rígidos y uniones. Su "cuerda" son 30 cajas enganchadas | M (solo hojeado) | 0 | – |
| [zalo/TetSim](https://github.com/zalo/TetSim) *(nuevo)* | **ninguna** | 79 / 2023-12-28 | Tetraedros neo-Hookean en CPU y GPU | M | 0 (legal) | – |
| [aronhy/clothlab-3d](https://github.com/aronhy/clothlab-3d) *(nuevo)* | **propietaria** | 127 / 2026-12-21 | No leído a propósito, por la licencia | – | 0 | – |

## Qué NO tiene

✗ = no lo tiene. Los que no se pueden usar por licencia van igual, para saber si existe solución.

| repo | manos | cuerdas con fricción | marcas en la piel | prendas que se quitan | soporte móvil |
|---|---|---|---|---|---|
| JiggleLab | sí (cinemática) | ✗ | ✗ | animado, no físico | sí (táctil, giroscopio) |
| webcloth2 | ✗ | ✗ | ✗ | ✗ | solo la interfaz |
| jspdown/cloth | ✗ | ✗ | ✗ | ✗ | ✗ |
| three-drape | ✗ | ✗ | ✗ | ✗ | ✗ (WebGPU obligatorio) |
| fray | herramienta, no mano articulada | ✗ | ✗ | ✗ | táctil, pero pide 10 buffers por shader (lo garantizado son 8) |
| cell-engine | ✗ | ✗ | ✗ | ✗ | ✗ |
| Jelly | ✗ | ✗ | ✗ | ✗ | táctil (WebGPU obligatorio) |
| ThreadFit | ✗ (agarre por punto) | ✗ | ✗ | ✗ | táctil; optimización móvil no vista |
| pose-cloth-studio | ✗ (agarre por punto) | ✗ | ✗ (solo huellas en el suelo) | solo los zapatos | táctil y calidad baja |
| Tetrament | ✗ | ✗ | ✗ | ✗ | ✗ (WebGPU obligatorio) |
| softserve | ✗ | parcial: hebra contra hebra y cono | ✗ | ✗ | ✗ |
| Booboink / jiggle-physics | ✗ | ✗ | ✗ | ✗ | Booboink sí / ✗ |
| THREE-XPBD / TetSim | ✗ | ✗ | ✗ | ✗ | ✗ / solo lo dice su README |
| **¿Hay algo reutilizable?** | **no** | **no alrededor de un cuerpo** | **no, nadie** | **no** | **a medias** |

## Qué se ejecutó

Coste por frame de 60 Hz, en Node sobre un Ryzen 7 5800X3D. **No es un móvil**, y no se midieron fps.

| prueba | resultado |
|---|---|
| webcloth2, partícula a 1 m/s sobre un plano con fricción 0 / 0,35 / 1 | recorre 1,0000 m en los tres casos: **la fricción no actúa** |
| webcloth2, mismo muelle con 1 / 8 / 32 iteraciones | se estira 0,196 / 0,024 / 0,006 m; lo correcto es 0,196 siempre |
| webcloth2, dos partículas solapadas | solo se mueve una: autocolisión asimétrica |
| webcloth2, 6.006 partículas, 2 subpasos × 8 iteraciones | 10,4 ms |
| ThreadFit `cut/` (WASM), 525 / 1.886 / 6.006 partículas, 5 × 5 | 0,8 / 3,2 / **10,2 ms** |
| Bucle XPBD mínimo desechable, 6.006 partículas, 17 cápsulas, sin autocontacto | 4 subpasos 4,7 ms; 8 subpasos **9,3 ms** |
| cell-engine, tejido de 2.421 / 5.460 tetraedros, 8 subpasos | 3,8 / 8,4 ms |
| JiggleLab, dos lados de 648 tetraedros | 0,6 ms |
| pose-cloth-studio, 11.176 partículas (su propia prueba) | 27 ms |

**Lectura:** 6.000 partículas en CPU no caben en 8 ms ni en este PC. Si un móvil fuera de 3 a 5
veces más lento (suposición sin medir), cabrían unas 1.000-1.700 a 8 subpasos, sin contar tejido.

**Pruebas de los propios repos.** Pasan enteras: JiggleLab (110), cell-engine (236), Jelly
(`test:physics`), three-drape (lanzando sus grupos por separado; con su comando conjunto fallaron 2 de 4
procesos en este PC, causa sin aclarar), y las que lancé de ThreadFit (4) y pose-cloth-studio (4).
softserve: 130 pasan y 2 fallan porque comparan rutas con `/` en Windows, no por la física.

**Demos** (cargan y dibujan, sin errores propios en consola): JiggleLab, three-drape, fray, Jelly,
ThreadFit (corte y ropa) y pose-cloth-studio, comprobadas en captura. Booboink, jiggle-physics, Tetrament,
softserve y TetSim cargan sin errores, sin revisar la imagen. webcloth2 carga, pero no llegué a ver
su demo en pantalla. jspdown está **rota** en Chrome actual (`requestAdapterInfo` ya no existe) y no compila
con las dependencias de hoy; con un parche temporal vuelve a simular. No probados: THREE-XPBD y clothlab-3d.

## Riesgos principales

1. **Presupuesto de CPU.** El límite de 6.000 partículas solo es realista en GPU. El modo CPU necesita
   su propio límite, bastante menor, y medirlo en un móvil real antes de M5.
2. **Lo más distintivo no existe hecho.** Cuerda con fricción alrededor del cuerpo, mano contra prenda y
   piel, marcas y quitar prendas por física: habrá que diseñarlo, y es donde el plazo puede fallar.
3. **Contaminación de licencias.** Los mejores ejemplos de tejido no tienen licencia o vienen de GPL. No
   deben usarse como plantilla. El tejido se implementa desde los artículos de XPBD y neo-Hookean, y cada
   pieza copiada lleva su aviso MIT o Apache.

## Límites de esta investigación

- De fray se hojeó la estructura, no su solver completo; de ThreadFit se leyó `cut/`, y de `runtime/` solo la API y parte del código.
- Búsquedas: GitHub y web con "xpbd", "soft body", "cloth tearing", "webgpu cloth" y "breast physics js". Que no
  apareciera una cuerda con fricción o marcas en la piel no demuestra que no exista.
