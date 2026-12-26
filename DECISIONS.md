# Decisiones

Ambigüedades resueltas con la opción más simple.

1. **Carpeta propia.** El repo vive en `bodysim/`, porque la carpeta de trabajo ya
   contenía otros proyectos que no deben publicarse.
2. **Autoría de los commits.** No había identidad de git configurada. Se usa el correo
   `noreply` de GitHub, solo en este repo, para no publicar un correo personal.
3. **JavaScript, no TypeScript**, porque se pide `src/main.js`.
4. **Un solo renderer.** `WebGPURenderer` de three para todo: usa WebGPU si existe y
   WebGL2 si no. Así la física en GPU podrá compartir buffers con el render sin copias.
5. **"Fallback CPU" se refiere a la física.** Sin WebGPU, la física irá en CPU y el
   dibujo en WebGL2. El HUD muestra el modo activo y `?backend=cpu` lo fuerza.
6. **Cámara en órbita.** Gira sola hasta la primera interacción; después la controla el
   usuario con ratón o dedo.
7. **Física vacía pero medida.** `world.step()` no hace nada en M0, pero el HUD ya mide
   su tiempo real, así que marca prácticamente 0 ms.
8. **Cubo de referencia de 0,5 m** apoyado en y = 0, junto al maniquí.
9. **Tarea 1 sin empezar.** La tecla G y la rejilla no están en M0: la tarea sigue TODO.
10. **Aspecto visual provisional.** Proporciones, material, luz y ropa son neutros y
    están preguntados en `QUESTIONS.md`.
11. **Rutas relativas en vite** (`base: './'`), para que el build sirva en Pages y en
    local sin depender del nombre del repo.
12. **Pages activado por la API de GitHub** antes de subir el workflow, para que el
    primer despliegue no falle.
13. **Solo PC con WebGPU** (2026-12-26, decisión del usuario). Anula el punto 5 y la parte
    de WebGL2 del punto 4. El código de M0 todavía acepta `?backend=cpu` y arranca sin
    WebGPU; se corrige en la tarea 3, porque este encargo no tocaba `src/`.
14. **Se conserva "menos de 8 ms de CPU por frame"**, que el usuario no mencionó. Con la
    física en GPU no choca con el tope de partículas.
15. **El tope de 6000 partículas es para todo**: tela, tejido blando y cuerdas juntos.
16. **`hotspots.json` no se toca.** Lo que le falta al motor (posición de cada zona,
    umbrales del medidor) vive en `girls/<id>.json` y `modes.json`.
