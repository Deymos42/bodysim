# Notas sobre Touch The Girl!

Fecha: 2026-12-26. Fuentes: web oficial, manual (japonés e inglés), FAQ, historial de versiones,
beta móvil y ficha de itch.io. **No se ha jugado**: todo sale de documentos del autor.
Los números entre corchetes remiten a la lista del final.

## Qué es

- Simulador de tocar, en 2D y para adultos, de Sawatex. Título japonés: おさわりガール. Salió el 21-12-2020 [4].
- Es la nueva versión de *Feel the Flash Hardcore*, publicado en 2004 y retirado en 2016 [1].
- Solo Windows. Hay una beta para navegador móvil que usa Ruffle, un emulador de Flash [6]. El juego se distribuye con ficheros SWF [1].
- Última versión de PC: V1.14, del 15-09-2026, que añadió el armario [1][5].
- Demo gratuita, versión de pago desde 23 USD, versión completa en Patreon y trajes sueltos [1][4].
- 4,3 sobre 5 con 75 valoraciones; la sesión media es de "unos pocos minutos" [4].

## Cómo se juega

| Sistema | Qué hace | Fuente |
|---|---|---|
| Guía de toque | Al pasar el cursor, muestra con iconos qué se puede hacer ahí. Lo imposible sale translúcido | [2] |
| Entradas | Clic, doble clic, mantener, arrastrar (libre, con dirección, largo, desde fuera) y rueda, con variante rápida | [2] |
| Modos de toque | Normal, mantener y automático. El automático tiene velocidad y 8 patrones | [2] |
| Modo doble | Dos manos coordinadas en zonas pares: espejo, copia, invertido, opuesto y aleatorio | [2] |
| Estilo de mano | Mano, lengua y labios; mano dibujada o realista, con color ajustable | [2][5] |
| Ánimo | Tres estados que cambian caras y reacciones: Lovers, Ecstasy y Reject | [2] |
| Ropa | Se puede quitar; el armario guarda lo quitado y desde ahí se vuelve a poner. Color y piezas por traje | [2][5][6] |
| Aspecto | Pelo, cara, ojos, piel, cuerpo; se guarda por traje | [2] |
| Voz | Actriz de voz, sincronía de labios, subtítulos, mezcla de japonés e inglés, estéreo según la cara | [2] |
| Ampliación | Trajes descargables y mods | [1][3] |

### Dos matices sobre lo que "no tiene"

- **Sí tiene ataduras, pero de decorado.** Se eligen junto al fondo, con tipo y transparencia. No consta que afecten al juego [2].
- **Sí tiene un principio de marcas:** los azotes hinchan la zona según un porcentaje ajustable [2]. No constan marcas de mano, dientes o cuerda.

Lo que sí falta con seguridad es el multitáctil: el manual dice que no está soportado [2]. Tampoco
menciona simulación física, y es una obra 2D en Flash, así que lo razonable es que todo sea animación dibujada.

## Por qué engancha

**Es interpretación mía.** Busqué reseñas en inglés y japonés y no encontré ninguna fiable.

1. **Nunca te quedas sin saber qué hacer.** La guía responde antes de tocar.
2. **Respuesta inmediata.** Cada gesto cambia cara, voz y cuerpo a la vez.
3. **Muchas combinaciones con pocas piezas.** Zona × gesto × modo × ánimo × ropa.
4. **Se hace tuyo.** Aspecto y ropa se personalizan y se guardan.
5. **Cabe en un rato corto.** Encaja con la sesión media de pocos minutos.
6. **Sigue vivo.** Dos décadas de la misma idea, con trajes y mods nuevos.

## Infraestructura y arte

| Infraestructura (se puede construir con código) | Arte (hay que crearlo o encargarlo) |
|---|---|
| Zonas sensibles, prioridad y requisitos | Cuerpo, cara y su acabado |
| Reconocer gestos con ratón | Iconos de la guía |
| Modos normal, mantener, automático y doble | Dibujo o modelo de las manos |
| Elegir reacción, cooldown, medidores | Líneas de texto y actuación de voz |
| Capas de ropa y armario | Diseño y patrón de cada prenda |
| Ajustes, guardado y subtítulos | Expresiones y poses |
| Carga de contenido por ficheros | Fondos y música |

En el original, la respuesta del cuerpo parece ser arte dibujado. En bodysim pasa a ser infraestructura: la
calcula el solver. Es la mayor diferencia y también el mayor riesgo técnico.

## Qué no nos llevamos

- **Personajes.** El manual presenta a tres hermanas y no indica su edad; la menor se describe como inocente e
  ingenua [2]. En bodysim todas las protagonistas son originales, adultas y con aspecto adulto.
- **Nombre, dibujos, voces, textos ni ficheros.** Las ideas de juego se pueden reinterpretar; la obra, no.
- **El ánimo Reject.** Las 32 reacciones de `hotspots.json` son de deseo o de juego; un modo de rechazo no encaja.

## Fuentes

1. Web oficial: https://sawatex.x0.com/index2.htm
2. Manual: https://stx.sakura.ne.jp/sawatex/manual_jpn.html y, en inglés, https://sawatex.x0.com/manual_eng.html
3. FAQ: https://sawatex.x0.com/faq.htm
4. Ficha de itch.io: https://sawatex.itch.io/touch-the-girl-hard-version
5. Historial de versiones: https://sawatex.x0.com/upgrade.htm
6. Beta móvil: https://sawatex.x0.com/mobile/index.html
