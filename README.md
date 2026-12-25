# 🔢 Numbers

<div align="center">

**Un juego de números y una calculadora, todo en una sola experiencia.**

**A number guessing game and calculator in one interactive experience.**

[![Abrir demo](https://img.shields.io/badge/%F0%9F%8E%AE_Abrir_demo-d3ff6a?style=for-the-badge&logoColor=17191c)](https://maycolaq.github.io/numbers/)
[![English](https://img.shields.io/badge/English-252735?style=for-the-badge)](#english)
[![Español](https://img.shields.io/badge/Espanol-252735?style=for-the-badge)](#espanol)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

</div>

<details open>
<summary><b>🧭 Navegación / Navigation</b></summary>

- [Español](#espanol)
- [English](#english)
- [Cómo jugar / How to play](#como-jugar--how-to-play)
- [Funcionalidades / Features](#funcionalidades--features)
- [Ejecución local / Run locally](#ejecucion-local--run-locally)
- [Archivos / Project files](#archivos--project-files)
- [Publicación / GitHub Pages](#publicacion--github-pages)

</details>

<details>
<summary><b>🎮 Abrir una vista previa / Open a preview</b></summary>

La versión publicada incluye ambos modos y los dos idiomas:

**[▶ Jugar ahora / Play now](https://maycolaq.github.io/numbers/)**

</details>

<a id="espanol"></a>
## Español

**Numbers** es una aplicación bilingüe con dos experiencias:

1. **Adivina el número:** encuentra un número secreto del 1 al 100.
2. **Calculadora:** suma, resta, multiplica y divide desde los botones o el teclado.

<details>
<summary><b>Ver instrucciones del juego</b></summary>

- Tienes **7 intentos**.
- Mueve el control o usa las teclas de flecha.
- Pulsa **Probar suerte** para validar tu apuesta.
- Usa las pistas visuales para descartar números.
- Cuando termines, inicia una nueva ronda.

</details>

<details>
<summary><b>Ver instrucciones de la calculadora</b></summary>

| Acción | Botón | Teclado |
| --- | --- | --- |
| Números | `0–9` | `0–9` |
| Sumar | `+` | `+` |
| Restar | `−` | `-` |
| Multiplicar | `×` | `*` |
| Dividir | `÷` | `/` |
| Resultado | `=` | `Enter` |
| Corregir | — | `Backspace` |
| Borrar todo | `AC` | `Escape` |
| Porcentaje | `%` | — |
| Decimal | `.` | `.` o `,` |

</details>

<a id="english"></a>
## English

**Numbers** is a bilingual app with two experiences:

1. **Guessing game:** find a secret number from 1 to 100.
2. **Calculator:** add, subtract, multiply, and divide using the keypad or keyboard.

<details>
<summary><b>View game instructions</b></summary>

- You have **7 attempts**.
- Move the slider or use the arrow keys.
- Press **Make a guess** to submit.
- Use the higher/lower hints and number markers to narrow it down.
- Start a new round when the game ends.

</details>

<details>
<summary><b>View calculator instructions</b></summary>

| Action | Button | Keyboard |
| --- | --- | --- |
| Numbers | `0–9` | `0–9` |
| Add | `+` | `+` |
| Subtract | `−` | `-` |
| Multiply | `×` | `*` |
| Divide | `÷` | `/` |
| Result | `=` | `Enter` |
| Backspace | — | `Backspace` |
| Clear all | `AC` | `Escape` |
| Percent | `%` | — |
| Decimal | `.` | `.` or `,` |

</details>

<a id="como-jugar--how-to-play"></a>
## Cómo jugar / How to play

<details open>
<summary><b>1. Elige un modo / Choose a mode</b></summary>

Usa los controles superiores para cambiar entre **Adivinar** y **Calculadora**.

Use the top controls to switch between **Guess** and **Calculator**.

</details>

<details open>
<summary><b>2. Cambia de idioma / Change language</b></summary>

Pulsa **ES** o **EN** para actualizar toda la interfaz.

Press **ES** or **EN** to update the full interface.

</details>

<details>
<summary><b>3. Juega o calcula / Play or calculate</b></summary>

En el juego puedes seguir el mapa de intentos. En la calculadora puedes usar los botones o el teclado.

In the game, follow the guesses on the number map. In the calculator, use the buttons or keyboard.

</details>

<a id="funcionalidades--features"></a>
## Funcionalidades / Features

| Español | English |
| --- | --- |
| Juego de 1 a 100 con siete intentos | 1–100 guessing game with seven attempts |
| Pistas visuales y marcadores | Visual hints and guess markers |
| Calculadora completa | Full calculator |
| Atajos de teclado | Keyboard shortcuts |
| Español e inglés | English and Spanish |
| Diseño adaptable | Responsive design |
| Sin dependencias | Dependency-free |

<a id="ejecucion-local--run-locally"></a>
## Ejecucion local / Run locally

No necesitas compilación, servidor ni dependencias. / No build step, server, or dependencies are required.

```bash
git clone https://github.com/MaycolAQ/numbers.git
cd numbers
```

Abre `index.html` directamente en el navegador.

Open `index.html` directly in a browser.

<details>
<summary><b>Ejecutar con Python / Run with Python</b></summary>

```bash
python3 -m http.server 8000
```

Luego abre [http://localhost:8000](http://localhost:8000).

Then open [http://localhost:8000](http://localhost:8000).

</details>

## Tecnologías / Built with

<details open>
<summary><b>Stack técnico / Tech stack</b></summary>

- HTML5 semántico / Semantic HTML5
- CSS moderno y adaptable / Modern responsive CSS
- JavaScript sin frameworks / Framework-free JavaScript

</details>

<a id="archivos--project-files"></a>
## Archivos / Project files

```text
numbers/
├── index.html   # Structure / Estructura
├── style.css    # Styles / Estilos
├── script.js    # Game, calculator, and i18n
├── favicon.svg  # Site icon / Icono
└── README.md    # Interactive guide / Guía interactiva
```

<a id="publicacion--github-pages"></a>
## Publicacion / GitHub Pages

El sitio se publica desde la rama `main` y la carpeta raíz del repositorio. Los cambios pueden tardar unos minutos en aparecer.

The site is published from the `main` branch and the repository root. Changes may take a few minutes to appear.

<div align="right">

[⬆ Volver arriba / Back to top](#-numbers)

</div>
