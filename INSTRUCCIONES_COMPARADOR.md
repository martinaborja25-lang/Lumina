# Comparador fotográfico de Lúmina

Se agregó una sección interactiva al final de la página `/resultados`, debajo de la galería.

## Cómo probarlo

1. Descomprime este proyecto.
2. Abre una terminal dentro de la carpeta `Lumina-main`.
3. Ejecuta `npm install` (solo la primera vez).
4. Ejecuta `npm run dev`.
5. Abre la dirección local que indique Astro (normalmente `http://localhost:4321`).
6. Entra en `/resultados` y mueve el control del comparador.

## Archivos modificados

- `src/components/ComparadorFotografico.astro`: componente nuevo con el deslizador y los filtros CSS.
- `src/components/GaleriaResultados.astro`: incorpora el comparador debajo de la galería.

## Importante sobre las fotografías

Como no se conservaron dos archivos distintos de una misma toma (original y editada), el comparador reutiliza `resultado-04.jpeg` y aplica un tratamiento CSS a una de las capas. Por transparencia, la interfaz lo identifica como **simulación de edición**; no debe presentarse como una comparación real de un archivo original y uno retocado.
