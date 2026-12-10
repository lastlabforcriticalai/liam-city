# Liam City

Simulación ferroviaria y urbana de **LAST Lab**. En RC24, la Estatua de la Libertad y el Cristo Redentor tienen modelos en 3D en Clásico y Diorama. Las ciudades guardadas muestran las nuevas figuras en las parcelas que ya ocupaban.

Jugar: **https://lastlabforcriticalai.github.io/liam-city/**. El estado verificado de publicación se documenta en [docs/QA.md](docs/QA.md).

## Controles

| Acción | Mouse | Pad de laptop | Pantalla táctil |
| --- | --- | --- | --- |
| Mover el mapa | Arrastrar con el botón derecho | Deslizar dos dedos en vertical, horizontal o diagonal | Arrastrar con un dedo en navegación |
| Girar la cámara | Arrastrar con el botón central o con Mayús y el izquierdo | Mayús y dos dedos, o Mayús y arrastre | Girar dos dedos |
| Acercar o alejar | Rueda | Pellizcar | Pellizcar |

Al hacer clic o tocar un vagón aparecen los mandos para conducir, preparar un choque o ir a un playón conectado. En **Menú → Cámara y velocidad → Mouse y panel táctil** podés elegir Automático, Panel táctil o Mouse. La rueda horizontal desplaza el mapa hacia los costados. Si el mouse transmite botones laterales al navegador, podés activarlos en ese menú para alejar con el trasero y acercar con el delantero. La elección queda guardada en el dispositivo.

La fachada de cada edificio nuevo mira hacia la calle que ya bordea su parcela. En una esquina se elige el lado con mayor frente a la calle. Al construir una casa primero, conserva su orientación inicial aunque después se agreguen calles.

Para construir las esculturas, abrí **Terreno** en la barra inferior. En Diorama, acercá la cámara para ver los detalles. Si el navegador usa el motor de respaldo 2D, el mapa muestra miniaturas de las mismas esculturas. [Capturas y pruebas de RC24](docs/QA.md) · [Modelos y créditos](docs/SCULPTURES.md).

## Jugar e instalar

Abrir la dirección web con conexión la primera vez. Esperar el mensaje **«Lista para jugar sin conexión»** en la portada antes de desconectarse.

- Chrome y Edge compatibles: usar **Instalar Liam City** cuando aparezca, o la opción de instalación del navegador.
- iPhone y iPad: abrir en Safari, **Compartir → Añadir a pantalla de inicio**. Las opciones exactas dependen de la versión del sistema.
- Firefox: permite jugar en la web y usar el contenido preparado sin conexión; la instalación independiente depende del navegador y del sistema.

Las partidas se guardan en ese navegador y dispositivo. Para trasladarlas desde el HTML anterior u otro dispositivo, usar **Exportar ciudad / Importar ciudad**. Los respaldos automáticos y los espacios de ciudades del juego siguen disponibles. Borrar los datos del sitio puede borrar las partidas locales: exportar antes.

## Modalidades conservadas

| Modalidad | Inicio |
| --- | --- |
| Mini ciudad ferroviaria | Circuito, trenes, barrio y servicios preparados; juego libre |
| Ciudad con desafíos | Ciudad inicial con economía, servicios y objetivos |
| Ciudad ferroviaria | Red ferroviaria inicial y ciudad por desarrollar |
| Ciudad desde cero | Construcción completa |

Se conservan Clásico y Diorama, conducción, construcción, emergencias y reloj interno de 24 horas. Un día dura seis minutos reales a 1×, con pausa y velocidades 1×, 2×, 4× y 8×.

## Mantenimiento

GitHub es la fuente del código. Publicación desde **main / raíz**. Los cambios se preparan en una rama y se verifican antes de incorporarlos a main.

```sh
npm ci
npx playwright install --with-deps
npm run check
npm test
```

El control de calidad usa Chromium, Firefox y WebKit, las cuatro modalidades y cinco tamaños de pantalla. Conserva informes JSON y capturas durante 30 días en los artefactos de Actions. Emular una pantalla no certifica el rendimiento de un teléfono físico.

Para cambios y distribución: [CHANGELOG.md](CHANGELOG.md), [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md), [docs/ISSUES.md](docs/ISSUES.md).
