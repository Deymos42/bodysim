# bodysim

Simulador de física en tiempo real (tela, carne y cuerdas) en el navegador.

## Stack (fijado)

- vite + three, con versiones exactas en `package.json`. JavaScript con módulos ES.
- Solver XPBD propio. Nada de motores de física externos.
- Cómputo en WebGPU con **fallback a CPU obligatorio**: toda función de física debe
  funcionar en CPU; WebGPU es una aceleración, nunca un requisito.
- Render con `WebGPURenderer` de `three/webgpu`, que usa WebGL2 si no hay WebGPU.

## Arquitectura de carpetas

```
index.html             canvas a pantalla completa y HUD
src/main.js            arranque y bucle; solo une módulos, sin lógica propia
src/scene/             escena, cámara, luces, maniquí (todo lo que usa three)
src/physics/           simulación; no importa nada de src/scene ni de src/ui
src/physics/cpu/       solver XPBD en CPU (futuro)
src/physics/webgpu/    solver XPBD en WGSL (futuro)
src/ui/                HUD y controles
.github/workflows/     despliegue a GitHub Pages
```

`src/scene/capsules.js` contiene las cápsulas del maniquí como datos puros: el render
las dibuja y la física las usará como colisionadores.

## Comandos

- `npm run dev`: desarrollo
- `npm run build`: genera `dist/`; debe pasar antes de cada push
- `npm run preview`: sirve `dist/`
- `?backend=cpu` en la URL fuerza el fallback

Un push a `main` despliega en https://deymos42.github.io/bodysim/

## Presupuesto de rendimiento

- 60 fps en un Android de 2023.
- Menos de 8 ms de CPU por frame.
- Máximo 6000 partículas de tela.

Si un cambio rompe el presupuesto, no se da por terminado.

## Convenciones

- Unidades SI: metros, kilogramos, segundos. Eje Y hacia arriba, suelo en y = 0.
- Código e identificadores en inglés; documentos, comentarios y textos de la interfaz
  en español.
- Sin reservas de memoria dentro del bucle por frame: reutiliza vectores y buffers.
- Datos de simulación en `Float32Array` / `Uint32Array`, no en arrays de objetos.
- Commits pequeños, con mensaje en imperativo.
- Las tareas se siguen en `TASKS.md`. Una tarea pasa a DONE solo si se ha medido su
  criterio de aceptación; si no se puede medir, BLOCKED con el motivo en la nota.
- Las ambigüedades técnicas se resuelven con lo más simple y se anotan en `DECISIONS.md`.

## Prohibiciones

- Sin dependencias nuevas sin pedirlo antes.
- Ningún secreto commiteado. Los secretos van en `.env`; `.env.example` solo lleva nombres.
- Ningún fichero de 2000 líneas. Divide mucho antes de llegar.

## Relevo

Ante cualquier duda de aspecto visual (proporciones, material, ropa, iluminación),
**NO improvises**:

1. Escribe la pregunta numerada en `QUESTIONS.md` con la etiqueta `PENDIENTE`.
2. Sigue con otra cosa.
3. El usuario pegará la respuesta como `ANSWER:` bajo la pregunta.
4. Impleméntala y cambia la etiqueta a `RESUELTA`.

Nunca borres el historial de `QUESTIONS.md`: las preguntas y respuestas anteriores se
conservan siempre.
