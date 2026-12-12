# Liam City

Simulación ferroviaria y urbana de **LAST Lab**. En RC26 podés recorrer la ciudad con los dos botones del mouse y usar la rueda para cambiar el zoom.

**[▶ Abrir Liam City](https://lastlabforcriticalai.github.io/liam-city/)** · [Pruebas y capturas](docs/QA.md)

## Controles

En automático, el juego interpreta los pasos de rueda como zoom y los movimientos finos del pad como desplazamiento. Si tu navegador los confunde, en **Menú → Cámara y velocidad → Mouse y panel táctil** elegí **Mouse · rueda para zoom** o **Pad · dos dedos para mover**. **Ctrl + rueda** también permite cambiar el zoom.

| Acción | Mouse | Pad de laptop | Pantalla táctil |
| --- | --- | --- | --- |
| Mover el mapa | Arrastrar con el izquierdo. Al construir, Alt + arrastre izquierdo | Deslizar dos dedos en vertical, horizontal o diagonal | Arrastrar con un dedo en navegación o deslizar dos dedos juntos |
| Girar e inclinar la cámara 3D | Arrastrar con el derecho. También funciona el central o Mayús + izquierdo | Mayús y dos dedos, o Mayús y arrastre | Girar dos dedos |
| Acercar o alejar | Rueda | Pellizcar | Pellizcar |

Al iniciar o cargar una ciudad, arrastrá con el botón izquierdo para mover el mapa. Con el derecho, mové el mouse hacia los lados para girar y hacia arriba o abajo para inclinar. Al soltar, se conserva la herramienta que tenías seleccionada. Podés seguir usando la manito o el botón de giro en pantalla.

Con una herramienta de construcción elegida, el izquierdo sirve para colocar o trazar. Si querés mover el mapa sin perder la herramienta, mantené Alt mientras arrastrás con el izquierdo.

Al hacer clic o tocar un vagón aparecen los mandos para conducir, preparar un choque o ir a un playón conectado. La rueda horizontal desplaza el mapa hacia los costados. Si el mouse transmite botones laterales al navegador, podés activarlos en **Cámara y velocidad** para alejar con el trasero y acercar con el delantero. La elección queda guardada en el dispositivo.

La fachada de cada edificio nuevo mira hacia la calle que ya bordea su parcela. En una esquina se elige el lado con mayor frente a la calle. Al construir una casa primero, conserva su orientación inicial aunque después se agreguen calles.

Para construir las esculturas, abrí **Terreno** en la barra inferior. En Diorama, acercá la cámara para ver los detalles. Si el navegador usa el motor de respaldo 2D, el mapa muestra miniaturas de las mismas esculturas. [Capturas y pruebas de RC24](docs/QA.md) · [Modelos y créditos](docs/SCULPTURES.md).

## Puentes ferroviarios

En **Vías → Puente ferroviario**, trazá el puente de un lado al otro de la calle. También podés construir la calle después del puente. Dejá unas seis casillas de vía recta a cada lado del cruce para que las pendientes sean suaves. El tren acompaña la altura de los rieles. Para cruzar a nivel con barreras, usá **Vía ferroviaria**.

## Subte

Abrí **Vista subte** o entrá desde **Vías → Vías de subte con túnel**. En las pantallas angostas, **Vista subte** está dentro de **Vistas**. La construcción se habilita en el nivel 2 y está disponible desde el inicio en Mini ciudad ferroviaria.

| Paso | Qué hacer | Costo en el juego |
| --- | --- | --- |
| 1 Vías | Arrastrá sobre el plano. Podés pasar por debajo de una calle. Cada tramo incluye el túnel. | $34 por casilla |
| 2 Estación | Colocá dos estaciones sobre el trayecto. El recorrido tiene que ocupar al menos tres casillas. | $260 por estación |
| 3 Entrada | Para cada estación, tocá una casilla dorada libre junto a una calle. Así los pasajeros llegan al andén. | $90 por entrada |
| 4 Línea | Elegí el origen y el destino, y tocá **Crear línea de subte**. | Sin cargo adicional |

El plano muestra la línea en color y los trenes en movimiento. Si el reloj está en pausa, tocá **Reanudar**. Pulsá **×** para volver a la superficie. Para quitar un tramo sin demoler la calle, usá **Inspeccionar** y después **Menú → Subterráneos → Retirar túnel marcado**.

## Bomberos

Tocá **Llamar bomberos** o **Atender alertas** una vez. El cartel muestra cuántas autobombas salieron y si quedan pedidos en espera. Tocá el cartel para ver el operativo. Si falta un cuartel con calle o acceso libre, el juego vuelve a intentar el envío cuando cambia la situación. Si las autobombas están ocupadas, salen al quedar disponibles. La pausa detiene el movimiento y conserva el pedido.

## Jugar e instalar

Para actualizar, guardá tu ciudad y elegí **Actualizar y reiniciar** cuando el botón aparezca en la portada. Conservá los datos del sitio para mantener tus partidas.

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
