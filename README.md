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

## Imágenes

`traerImagen(id)`, en `js/app.js`, consulta la API y devuelve `sprites.front_default`. Para usar otra API con el mismo formato, cambia la constante `API` (y `HOST` en `sw.js` si las imágenes viven en otro dominio). Cada imagen queda guardada tras verla con la app instalada; mientras carga o sin internet se ve la gema.

En la ficha de cada uno se usa su versión animada (`GIF`, en el mismo archivo). Si no existe, queda la imagen normal.

## Tabla de tipos

Vive en `js/tipos.js` y es la misma para todas las regiones. Datos de [PokéAPI](https://pokeapi.co).

## Agregar otra región

1. Copia `regiones/galar.js` con otro nombre y cambia `id`, `nombre`, `juego`, la lista, los regalos y el mapa. Los números van seguidos desde el 1. `api` es el ID de cada uno en la API de imágenes, en el mismo orden de la lista; sin él se usan las gemas. `donde` (lugar, parte, forma, nivel y % por clima) y `nidos` (incursiones) son opcionales.
2. Agrega su `<script>` en `index.html`, antes de `js/app.js`.
3. Agrégalo a `ARCHIVOS` en `sw.js` y sube `VERSION`.

El menú de inicio la muestra sola si su `id` coincide con el de `MENU`, en `js/app.js`; mientras no tenga archivo dice "Próximamente". Cada región guarda su avance por separado.

## Estructura

- `regiones/`: datos y mapa de cada región
- `mapas/`: imagen del mapa de cada región
- `js/app.js`: pantallas, avance y animaciones
- `css/app.css`: estilos
- `sw.js`: modo sin internet

## Créditos

Proyecto de fans sin fines de lucro, sin relación con Nintendo, Game Freak, Creatures ni The Pokémon Company, dueños de los nombres. Las gemas, los símbolos y los paisajes son originales. El mapa y las imágenes de los Pokémon son de sus dueños; las de los Pokémon no están en este repositorio, se cargan desde [PokéAPI](https://pokeapi.co), que también es la fuente de los datos. Fuentes Rubik y Sofia Sans, con licencia SIL OFL.
