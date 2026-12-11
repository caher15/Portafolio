---
name: veria-intro-logo
description: >-
  Recrea la intro de VERIA: overlay a pantalla completa con solo el escudo,
  el nombre letra por letra y una frase corta sobre lavanda, anillos y tres
  orbes de semáforo. Al clic o una tecla se desvanece y aparece la página
  que ya estaba debajo. Úsala al pedir la pantalla del logo, la intro, el
  splash, la presentación de entrada, o al pasar ese diseño a otro proyecto.
---

# Intro del logo (VERIA)

Overlay fijo encima de la página real. No es una ruta distinta: el home ya está en el DOM. La intro se reproduce una vez por sesión, se queda en bucle suave y solo se va con un clic o una tecla.

Sustituye marca, letras del wordmark, frase y `aria-label`. Conserva la coreografía, los tiempos y la paleta.

## Tokens

```css
--intro-primary: #3b2fb6;
--intro-primary-dark: #2a2184;
--intro-green: #1f7a4d;
--intro-yellow: #8a5a10;
--intro-red: #9d3418;
--intro-muted: #5a5366;
--intro-star: #f6e27a;
--intro-spark: #c4b5ff;
--intro-display: "Fredoka", system-ui, sans-serif;          /* wordmark, 700 */
--intro-font: "Plus Jakarta Sans", system-ui, sans-serif;   /* frase, 600 */
```

Fondo del overlay, centrado y más claro arriba:

`radial-gradient(circle at 50% 38%, #fff 0%, #f0ecff 38%, #e4dff8 72%, #d8d2f0 100%)`

Escudo: degradado `#5a4fd4` → `#3b2fb6` (55%) → `#2a2184`. Palomita blanca.

## Capas

Todo bajo un solo root `#intro` (o `.intro`), `position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; overflow: hidden`. Hasta que arranca, `pointer-events: none`. Con `.is-playing`, `pointer-events: auto` y `cursor: pointer`.

De atrás hacia adelante:

1. **Glow.** Disco `min(78vw, 480px)`, `radial-gradient` del primario al 42% hacia transparente. `filter: blur(2px)`.
2. **Chispas.** 18 puntos en un origen a `left: 50%; top: 42%`. Cada una: `--a` (grados, cada ~20°), `--d` (90–170px), `--delay` (0–0.16s), `--sz` (4–8px). Fondo `#fff` → `#c4b5ff` → primario. Una ráfaga y se apagan.
3. **Escenario.** Columna centrada, `gap: 14px`, `z-index: 1`. Adentro, en este orden: tres anillos, tres orbes, estrellas, escudo, wordmark, frase.
4. **Anillos**, centrados con `translate(-50%, -58%)` para quedar sobre el escudo, no sobre el texto:
   - A: 168px, sólido, primario al 32%.
   - B: 210px, dashed, verde al 40%.
   - C: 250px, dotted, 1px, amarillo al 38%.
5. **Orbes.** 13px, halo `0 0 0 4px` del propio color al 22%. Verde `--orb-start: 0deg`, amarillo `120deg`, rojo `240deg`. Orbitan a ~94px del centro.
6. **Estrellas.** 16, clip-path de estrella de 5 puntas, 12px, `#f6e27a`, halo amarillo. Origen igual que las chispas. Cada una: `--sx`, `--sy` (±170px), `--ss` (0.4–0.7), `--sd` (1.6–4.3s).
7. **Escudo** 128×128, `drop-shadow` índigo. Un rectángulo blanco en `soft-light`, recortado al escudo, cruza como brillo. La palomita nace con `stroke-dasharray: 48; stroke-dashoffset: 48` y se dibuja.
8. **Wordmark.** Fredoka 700, `clamp(2.25rem, 5.4vw, 3.1rem)`, `letter-spacing: 0.06em`, color primario, una sombra clara abajo y otra índigo difusa. Cada letra es un `span` con `--i: 0…n`.
9. **Frase.** 0.98rem, peso 600, color muted. En VERIA: «Revisa antes de comprar».

El escudo de referencia, viewBox `0 0 64 64`:

```svg
<path class="intro__shield" d="M32 4l22 8v18c0 14-8 24-22 30C18 54 10 44 10 30V12z"/>
<path class="intro__check" d="M22 33l7 7 14-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
```

Si el otro proyecto ya tiene marca, cambia el dibujo y conserva el tamaño, la palomita dibujada y el barrido de brillo.

## Coreografía

Añade `.is-playing` al montar. Los hijos empiezan en `opacity: 0`. Curva de entrada: `cubic-bezier(0.22, 1.4, 0.36, 1)` en logo y letras; el resto, `ease`.

| Tiempo | Qué pasa |
| --- | --- |
| 0.00 | El fondo sube saturación y brillo (6.12s) y vuelve a normal |
| 0.05 | El glow escala de 0.55 a 1.12 y se asienta ~0.45 de opacidad (5.4s) |
| 0.15 | El escudo entra desde abajo: `translateY(28px) scale(0.2) rotate(-8deg)` → overshoot 1.14 → reposo (1.15s) |
| 0.20 | El path del escudo escala 0.82 → 1.08 → 1. Entra el anillo A |
| 0.35 / 0.50 | Anillos B y C. Tras entrar, A y C giran +120° en 4.2–5s; B gira −140° |
| 0.00–0.16 | Chispas salen por `--a` hasta `--d` y se apagan (1.15s) |
| 0.55 | El brillo cruza el escudo, sesgado −18°, y desaparece (1.1s) |
| 0.65 / 0.85 / 1.05 | Orbes verde, amarillo y rojo entran a la órbita (3.8s) y recorren ~300° |
| 0.95 | La palomita se dibuja (0.85s) |
| 1.65–4.3 | Estrellas: aparecen, giran un poco y se apagan (1.7s cada una, delay `--sd`) |
| 1.85 + `0.09s * --i` | Cada letra sube con blur y un giro de −12° a +3° y cae en su sitio (0.7s) |
| 2.90 | La frase sube 14px, pierde blur (0.75s) |
| 3.80 | Pasa a `.is-holding` |

En holding no se reinicia la entrada. Solo bucles:

- Glow: opacidad 0.42 ↔ 0.78, escala 1.02 ↔ 1.12, 2.8s.
- Escenario: escala 1 ↔ 1.035, 2.2s.
- Anillos: A 8s, B 10s al revés, C 12s. Opacidad ~0.32–0.40.
- Orbes: una vuelta completa cada 6.5s, radio 94px, opacidad 0.9.

No avances solo al home. Holding dura hasta el gesto.

## Salida

Cualquier `pointerdown`, o `keydown` que no sea Tab:

1. `preventDefault` para que el clic no active lo que hay debajo.
2. Quita `.is-holding`, añade `.is-out`.
3. Fundido de opacidad 1 → 0 en **280ms**.
4. `hidden`, `aria-hidden="true"`, quita `role` y `aria-label`, clase `--done` con `display: none`.
5. Corta el audio si sonaba.
6. Guarda en `sessionStorage` una clave propia (`intro-visto = 1`).

Mientras está en pantalla es `role="dialog"` y `aria-label="Presentación {marca}"`. Al inicio del HTML va `aria-hidden="true"` hasta que el script le pone `.is-playing`.

## Cuándo no mostrarla

- `prefers-reduced-motion: reduce`: no añadas `.is-playing`. Oculta el overlay en el CSS (`display: none`) y enseña la página quieta.
- Si la clave de sesión ya es `1`, ocúltala sin animar y sin volver a marcar la clave.
- Un query `?intro=1` borra la clave y fuerza la intro. Sirve para revisarla.

El audio es opcional: un chime corto, volumen entre 0.2 y 0.35, sin loop. Si el navegador bloquea el autoplay, la intro sigue igual.

## Al implementarlo

- Aísla el CSS bajo el root. No reescribas el layout de la página de debajo.
- Carga Fredoka 600/700 y Plus Jakarta Sans 600.
- Respeta los tiempos de la tabla. El overshoot del escudo y de las letras es parte del gesto; no lo cambies por un fade plano.
- El clic cierra. No pongas un botón de «entrar» ni un texto de «haz clic».
- `prefers-reduced-motion` apaga la intro, no solo las animaciones.
- Después de cerrar, la página de debajo no se recarga ni cambia de ruta.