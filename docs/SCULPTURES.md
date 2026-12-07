# Esculturas de Liam City

| Modelo de origen | Autor | Licencia |
| --- | --- | --- |
| [Statue Of Liberty](https://sketchfab.com/3d-models/statue-of-liberty-84094e8d5e724b5c882cf576ca12e44e) | Gravity Jack | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Christ the Redeemer](https://sketchfab.com/3d-models/christ-the-redeemer-d143e5357efd42529777438d0f72c79c) | JuanG3D | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

LAST Lab recortó las bases de origen, orientó las figuras, ajustó su escala y preparó tres mallas, colores, sombras en los pliegues y miniaturas. Diorama conserva variaciones de la pátina del cobre y acentúa el relieve del rostro y del manto con iluminación lateral. El juego dibuja los pedestales y aplica luz de noche. Los créditos también figuran en Ayuda dentro del juego.

Se consultaron las [fotografías y medidas del National Park Service](https://www.nps.gov/stli/learn/statue-of-liberty-facts.htm) y el [archivo fotográfico del Santuário Cristo Redentor](https://artsandculture.google.com/story/santu%C3%A1rio-cristo-redentor/_wVRd1us2c-sLg).

## Preparación

El HTML contiene los modelos y las miniaturas. Una ciudad guardada conserva los identificadores `liberty` y `cristo`, con sus parcelas, orientación y efectos urbanos. El mapa en Canvas 2D usa vistas frontales de estas mismas figuras.

Para regenerar las mallas con Blender 4.3.2, obtener los dos GLB originales de los autores, disponibles también en [la copia identificada de MyPlanetView](https://github.com/webdesignsbytom/MyPlanetView/tree/a2d059e480a9137d33cb50bb634818513f490451/images/src/models-hq/_sources). El directorio debe contener `christ-the-redeemer/christ-the-redeemer.glb` y `statue-of-liberty/statue-of-liberty.glb`. El preparador verifica el SHA-256 de cada archivo antes de leerlo.

```sh
blender -b -t 3 --python-exit-code 1 --python scripts/prepare-sculptures.py -- /ruta/a/_sources
npm run release -- 1.0.0-rc.24
npm run check
```

Cada malla codifica el número de vértices y triángulos (uint16), seguido de las posiciones (tres int16 en unidades de 1/30000 de la altura), color RGB de ocho bits e índices uint16. Usa orden little-endian. El juego decodifica una sola vez cada variante utilizada. La distancia y el nivel de calidad limitan el detalle en Diorama.
