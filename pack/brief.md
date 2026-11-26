# Brief del Proyecto — Lúmina

## 1. Identidad de la marca
- **Nombre:** Lúmina
- **Integrantes:** Bianca Torres y Martina Borja
- **Ciudad:** Quito, Ecuador
- **Actividad:** Estudio de fotografía colaborativo especializado en sesiones fotográficas de alta calidad y muestra de resultados.
- **Tono de comunicación:** Cercano, profesional, visual y directo.

## 2. Referencias visuales
1. **Paranice (Spreads, granolas y overnight oats saludables):** Se toma como referencia el uso del color cálido de fondo con acentos fuertes y la jerarquía tipográfica marcada.
2. **Referencia en Pinterest (https://pin.it/4N33ABk8Q):** Se toma como referencia la paleta en tonos rosados combinada con contraste oscuro y la distribución limpia de las imágenes en cuadrícula.

## 3. Tokens de diseño (`src/styles/global.css`)
- **Colores (7 hex):**
  - `--color-bg`: `#f8f5f2` (fondo principal)
  - `--color-ink`: `#3a0ca3` (texto principal, bordes y sombras)
  - `--color-accent`: `#fa85e5` (acento principal, botones y palabra destacada en títulos)
  - `--color-accent-soft`: `#fdaef1` (barra de navegación y botones secundarios)
  - `--color-surface`: `#ffffff` (tarjetas y contenedores)
  - `--color-border-soft`: `#ebe4df` (divisores y fondos sutiles)
  - `--color-ink-muted`: `#5c3d8c` (texto secundario)
- **Tipografías (locales en `pack/fuentes/`):**
  - Títulos y botones: `BBH Bogle Estática` (`bbh-bogle-estatica.woff2`)
  - Cuerpo de texto: `Inter` (`inter-regular.woff2`, `inter-bold.woff2`)
- **Forma y estilo:**
  - Botones tipo píldora (`rounded-full`) con borde de `2px solid #3a0ca3` y sombra sólida `4px 4px 0 #3a0ca3`.
  - Tarjetas con borde `2px solid #3a0ca3`, esquinas `12px` y sombra sólida `4px 4px 0 #3a0ca3`.
  - Palabra clave del `h1` resaltada con fondo `#fa85e5`.
- **Menú y pie de página:**
  - Barra superior fija en `#fdaef1` con borde inferior `2px solid #3a0ca3`, logo/nombre `LÚMINA` a la izquierda y enlaces (`Inicio`, `Resultados`, `Servicios`, `Contacto`) a la derecha; menú desplegable en móvil.
  - Pie de página en todas las vistas con ciudad, correo, teléfonos y enlaces a Instagram.
- **Animación (Motion):**
  - Aparición suave (opacidad 0 a 1 y desplazamiento vertical de 16 px) por sección y microinteracción al pasar el cursor sobre botones píldora y tarjetas.

## 4. Mapa del sitio y contenido
- **`src/pages/index.astro` (Inicio):**
  - Hero con `h1`: "Fotografía con identidad en Quito" (palabra "identidad" resaltada en `#fa85e5`), subtítulo de Bianca Torres y Martina Borja, dos botones píldora ("Ver resultados" y "Nuestros servicios") y `foto-hero.jpg`.
  - Sección de 3 resultados destacados (`resultado-01.jpg`, `resultado-02.jpg`, `resultado-03.jpg`).
  - Resumen de servicios y llamado a agendar.
- **`src/pages/resultados.astro` (Resultados):**
  - `h1`: "Nuestros resultados".
  - Cuadrícula de fotografías reales (`resultado-01.jpg` a `resultado-06.jpg`) con texto `alt` descriptivo y pie breve.
- **`src/pages/servicios.astro` (Servicios):**
  - `h1`: "Servicios fotográficos".
  - 3 tarjetas: Sesiones de retrato y parejas, Cobertura de eventos, Fotografía para marcas y producto (todas con botón píldora "Cotizar sesión" enlazado a Contacto/WhatsApp).
- **`src/pages/contacto.astro` (Contacto):**
  - `h1`: "Hablemos de tu sesión".
  - Breve presentación de Bianca Torres y Martina Borja en Quito.
  - Datos exactos:
    - Correo: `bmtorresc2004@gmail.com`
    - Teléfonos: `0995278520` / `099 416 9399`
    - Instagram Bianca: `https://www.instagram.com/bianca_torres_c?rpxt=am85Z3g5cm9oMmQ2&utm_source=qr`
    - Instagram Martina: `https://www.instagram.com/martii_borja?vrfl=MW44OXF0bHhpNzRpdg==`

## 5. Requisitos técnicos obligatorios
- Cada sección debe ser un componente independiente en `src/components/`.
- Un solo `<h1>` por página, foco visible en enlaces/botones, `alt` en todas las imágenes y contraste >= 4.5:1.
- Diseño responsive verificado a 360 px, 768 px y 1280 px.
- Registrar cada tarea completada en `CAMBIOS.md` y verificar con `npm run verificar` sin errores.
