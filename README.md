<p align="center"><img src="iconos/icon-192.png" width="120" alt="Catch"></p>

# Catch

App personal para completar una Pokédex regional ordenada por número en las cajas. Se instala en el teléfono, funciona sin internet y guarda el avance en el dispositivo.

Regiones: **Galar** (Pokémon Escudo, 400).

- **iPhone:** Safari → Compartir → Agregar a inicio.
- **Android:** Chrome → menú ⋮ → Instalar app.

## Probar en el computador

No hay nada que instalar ni compilar:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Publicar en Cloudflare Pages

1. **Workers & Pages** → **Create** → **Pages** → **Connect to Git** y elige este repositorio, rama `main`.
2. Framework preset: **None**. Build command: vacío. Output directory: `/`.
3. **Save and Deploy**. Cada push a `main` publica solo.

## Respaldo

En **Avance → Respaldo** se copia un código con todo el progreso. Ese mismo código se pega en otro dispositivo para cargarlo.

## Agregar otra región

1. Copia `regiones/galar.js` con otro nombre y cambia `id`, `nombre`, `juego`, la lista, los regalos y el mapa. Los números van seguidos desde el 1. `donde` (lugar, parte, forma, nivel y % por clima) y `nidos` (incursiones) son opcionales.
2. Agrega su `<script>` en `index.html`, antes de `js/app.js`.
3. Agrégalo a `ARCHIVOS` en `sw.js` y sube `VERSION`.

Con dos o más regiones aparece un selector arriba. Cada una guarda su avance por separado.

## Estructura

- `regiones/`: datos y mapa de cada región
- `js/app.js`: pantallas, avance y animaciones
- `css/app.css`: estilos
- `sw.js`: modo sin internet

## Créditos

Proyecto de fans sin fines de lucro, sin relación con Nintendo, Game Freak, Creatures ni The Pokémon Company, dueños de los nombres. No incluye arte del juego: las gemas, los símbolos, los paisajes y el mapa son originales. Datos de [PokéAPI](https://pokeapi.co). Fuentes Rubik y Sofia Sans, con licencia SIL OFL.
