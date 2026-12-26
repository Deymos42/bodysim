# bodysim

Simulador de física en tiempo real (tela, carne y cuerdas) en el navegador, con
three.js, XPBD propio y WebGPU con fallback a CPU.

- Demo: https://deymos42.github.io/bodysim/
- Repo: https://github.com/Deymos42/bodysim

## Uso

Requiere Node 22.12 o superior.

```sh
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera dist/
npm run preview  # sirve dist/ en local
```

Arrastra para orbitar y usa la rueda (o pellizca) para acercar. Añade
`?backend=cpu` a la URL para forzar el fallback.

## Estado

M0: escena, cámara, maniquí de cápsulas y HUD. Todavía no hay física.
Ver [TASKS.md](TASKS.md), [DECISIONS.md](DECISIONS.md) y [QUESTIONS.md](QUESTIONS.md).
