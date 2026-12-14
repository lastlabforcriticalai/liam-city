# Liam City

Simulación ferroviaria y urbana de **LAST Lab**. En RC35 podés armar playas y organizar salidas desde el puerto. Las calles siguen el relieve y las parcelas se nivelan al construir. Podés conducir con un toque en el mapa, crear servicios urbanos con dos paradas y hacer volar aviones. El alumbrado sigue el reloj de la ciudad.

**[▶ Abrir Liam City](https://lastlabforcriticalai.github.io/liam-city/)** · [Pruebas y capturas](docs/QA.md)

## Playas y puerto

En **Turismo y ocio** elegí **Playa de palmeras** o **Balneario con casetas**. Cada módulo ocupa 4 × 4 casillas y se orienta al agua. Podés combinar ambos sobre arena o terreno libre.

Construí el **Puerto deportivo** en un espacio de 6 × 4 junto al agua. Conectá una calle en cualquiera de sus lados, a tres casillas como máximo y con el paso libre. En **Turismo → Puertos y barcos** elegí una unidad libre por $0 o comprá una. Si elegís el mismo puerto como origen y destino, el barco sale de excursión y regresa. Con dos puertos podés organizar una línea. Para comprar una excursión directamente, elegí una embarcación del catálogo y tocá el puerto. Tocar agua libre mantiene la navegación independiente.

## Controles

En automático, el juego interpreta los pasos de rueda como zoom y los movimientos finos del pad como desplazamiento. Si tu navegador los confunde, en **Menú → Cámara y velocidad → Mouse y panel táctil** elegí **Mouse · rueda para zoom** o **Pad · dos dedos para mover**. **Ctrl + rueda** también permite cambiar el zoom.

| Acción | Mouse | Pad de laptop | Pantalla táctil |
| --- | --- | --- | --- |
| Mover el mapa | Arrastrar con el izquierdo. Al construir, Alt + arrastre izquierdo | Deslizar dos dedos en vertical, horizontal o diagonal | Arrastrar con un dedo en navegación o deslizar dos dedos juntos |
| Girar e inclinar la cámara 3D | Arrastrar con el derecho. También funciona el central o Mayús + izquierdo | Mayús y dos dedos, o Mayús y arrastre | Girar dos dedos |
| Acercar o alejar | Rueda | Pellizcar | Pellizcar |

Al iniciar o cargar una ciudad, arrastrá con el botón izquierdo para mover el mapa. Con el derecho, mové el mouse hacia los lados para girar y hacia arriba o abajo para inclinar. Al soltar, se conserva la herramienta que tenías seleccionada. Un clic derecho sin arrastrar activa el mismo giro que el botón junto a la manito. Otro clic derecho lo desactiva. En el pad sirve también el toque secundario si el navegador lo comunica como clic derecho.

Con una herramienta de construcción elegida, el izquierdo sirve para colocar o trazar. Si querés mover el mapa sin perder la herramienta, mantené Alt mientras arrastrás con el izquierdo.

La rueda horizontal desplaza el mapa hacia los costados. Si el mouse transmite botones laterales al navegador, podés activarlos en **Cámara y velocidad** para alejar con el trasero y acercar con el delantero. La elección queda guardada en el dispositivo.

## Trenes y playones

Con la manito seleccionada, tocá la locomotora o cualquier vagón. Los doce íconos tienen rótulos y muestran su función completa al pasar el puntero. El panel indica la velocidad y la señal. **Conducir** abre la cabina y **Circular** da la orden de salir. También podés acelerar o frenar directamente en el mapa. Si el reloj está en pausa, tocá **Reanudar** para ver el movimiento.

| Acción | Resultado |
| --- | --- |
| Conducir tren | El tren sale del playón y queda bajo tu mando. Podés acelerar, frenar, detener, invertir y seguirlo con la cámara. |
| ▶ Poner en circulación | Ordena avanzar sin esperar vía libre. Puede chocar o descarrilar. |
| Accidentar tren | Busca otra formación alcanzable y conduce hasta el contacto. Hace falta una segunda formación y un recorrido que las conecte. |
| Enviar a playón | Se habilita cuando hay un playón libre conectado. |
| Seguir recorrido | Continúa el viaje o prepara el regreso por la vía de servicio. |
| Acelerar, Frenar, Detener e Invertir | Modifican la marcha de la formación elegida. |
| Cámara | Sigue el tren o libera la cámara. |
| Mantener | Conserva velocidad y sentido al dejar el control manual. |
| Auto | Vuelve al servicio normal con frenado automático. |

Si retirás un riel por delante, el tren descarrila al llegar al corte. Si lo reconstruís a tiempo, sigue circulando. En Mini ciudad ferroviaria, la opción de jugar sin daños sigue disponible en Estadísticas. Un tren accidentado, remolcado o en revisión tiene que terminar el operativo antes de volver a salir.

## Otros vehículos

En el modo de la manito, tocá la carrocería una vez para empezar a conducir. También podés abrir **Mandos → Otros vehículos**, elegir la unidad y pulsar **Conducir vehículo**. Usá **W** para acelerar, **S** para frenar, **Espacio** para detener y **X** para invertir cuando esté disponible. **Automático** devuelve el control al juego. Si el juego está en pausa, tocá **Reanudar**.

- Los autos y taxis tienen los comandos **Izquierda**, **Recto** y **Derecha**. El giro toma la próxima calle disponible de ese lado en el recorrido.
- Los colectivos y barcos siguen su ruta. Para tocar un subte en circulación, abrí **Vista subte**. Usá **Ver superficie** para volver a la calle.
- Podés tocar cualquiera de las dos autobombas. El convoy se mueve junto por la ruta del operativo. Mientras la dotación trabaja en el lugar, los mandos regulan la marcha del regreso. Las grúas también siguen el recorrido del rescate.
- Los tranvías, monorrieles y trenes de alta velocidad usan el panel de **Trenes**.

## Tranvías y colectivos

1. Construí una vía de tranvía y poné dos paradas de tranvía sobre ella. Para el colectivo, uní dos paradas con una calle. También podés colocar primero las paradas y completar después el trazado.
2. Al conectar la segunda parada aparece el servicio. Si construiste en pausa, elegí **Reanudar**. Un solo tranvía hace el viaje de ida y vuelta en cada corredor automático de vía única.
3. El número del frente del colectivo corresponde a la línea. Acercá la cámara para distinguirlo. En **Mandos** también podés identificar cada unidad por separado.

## Aeropuerto

En **Vías**, elegí **Aeródromo** y elegí un espacio libre de 14 × 6. La obra nivela la pista automáticamente. Conectá una calle al predio para que salga la avioneta. Tocá el avión para controlar la velocidad, detenerlo o seguirlo con la cámara. El despegue, el circuito y la aproximación siguen una trayectoria programada.

| Obra | Nivel | Costo en el juego |
| --- | ---: | ---: |
| Aeródromo | 1 | $1.450 |
| Ampliación del aeródromo | 2 | $3.350 |
| Aeropuerto internacional nuevo | 2 | $4.800 |

Para ampliar, elegí **Aeropuerto internacional** y tocá la parcela del aeródromo. Se conserva el espacio, la conexión vial y el avance del vuelo. En pantalla táctil confirmá la vista previa. La terminal internacional incorpora un avión de mayor tamaño.

## Luces

En **Estadísticas → Rendimiento → Atmósfera del diorama**, elegí **Día y noche según el reloj**. Para mirar la iluminación sin esperar, usá **Vista de noche**. Volvé a la opción del reloj para recuperar el ciclo. El ajuste se aplica en Clásico y Diorama.

## Nivelar una superficie

Las calles, avenidas, peatonales y autopistas se adaptan a las lomas en las vistas 3D. Si una calle vieja cruza un pozo de una casilla, abrí la ciudad para ver el empalme corregido. No hace falta volver a trazarla. En el plano de respaldo se ve el recorrido desde arriba.

Cada edificio nuevo se apoya en una base horizontal. Si hay una calle contigua se toma la altura del frente más próximo al centro de la parcela. Si está aislado, se promedian las alturas de la parcela. La nivelación forma parte del costo de la obra.

Para copiar una altura, elegí **Terreno → Aplanar terreno**. En **Superficie** seleccioná 1 casilla, 3 × 3, 5 × 5 o 9 × 9. Tocá la casilla de referencia o arrastrá desde ella para nivelar una franja. Cuesta $12 por casilla cuya altura cambia. **Deshacer** revierte toda la pasada.

En **Terreno**, elegí **Elevar terreno** o **Bajar terreno**. El selector **Superficie** permite trabajar en anchos de 1, 3, 5 o 9 casillas. Empezá sobre la altura de referencia y arrastrá sin soltar. Toda la franja queda un nivel por encima o por debajo del punto de partida, incluso si volvés a pasar por el mismo lugar. Cada casilla modificada cuesta $12. Se respetan el agua, las playas y las parcelas edificadas.

## Edificios y esculturas

Las ampliaciones avanzan durante varios días del juego. Las grúas señalan las obras en curso y la pausa detiene su avance. Guardar la ciudad conserva el tiempo pendiente. La escala vertical de las torres usa una unidad cada 20 metros.

La fachada de cada edificio nuevo mira hacia la calle que ya bordea su parcela. En una esquina se elige el lado con mayor frente a la calle. Al construir una casa primero, conserva su orientación inicial aunque después se agreguen calles.

Para construir las esculturas, abrí **Terreno** en la barra inferior. En Diorama, acercá la cámara para ver los detalles. Si el navegador usa el motor de respaldo 2D, el mapa muestra miniaturas de las mismas esculturas. [Capturas y pruebas de RC24](docs/QA.md) · [Modelos y créditos](docs/SCULPTURES.md).

## Puentes ferroviarios

En **Vías → Puente ferroviario**, trazá el puente de un lado al otro de la calle. También podés construir la calle después del puente. Dejá unas seis casillas de vía recta a cada lado del cruce para que las pendientes sean suaves. El tren acompaña la altura de los rieles. Para cruzar a nivel con barreras, usá **Vía ferroviaria**.

## Subte

Abrí **Vista subte** o entrá desde **Vías → Vías de subte con túnel**. En las pantallas angostas, **Vista subte** está dentro de **Vistas**. La construcción se habilita en el nivel 2 y está disponible desde el inicio en Mini ciudad ferroviaria.

| Paso | Qué hacer | Costo en el juego |
| --- | --- | --- |
| 1 Vías | Arrastrá sobre el plano. Podés pasar por debajo de una calle. Cada tramo incluye el túnel. | $34 por casilla |
| 2 Estación | Colocá dos estaciones sobre el trayecto; reciben un nombre automático editable. El recorrido tiene que ocupar al menos tres casillas. | $260 por estación |
| 3 Entrada | Para cada estación, tocá una casilla dorada junto a una calle, incluso en el borde de la parcela de un edificio. Así los pasajeros llegan al andén. | $90 por entrada |
| 4 Línea | La línea se crea automáticamente cuando hay dos estaciones accesibles y conectadas. Podés desactivar la automatización, crear una línea manual o editar una existente (nombre, color, extremos y cantidad de trenes). | Sin cargo adicional |

El plano muestra las líneas en colores y los trenes en movimiento. Tocá **Nombre** y luego el círculo de una estación para renombrarla; en superficie usá **Etiquetar**. Los nombres del subsuelo y la superficie se guardan por separado. Si el reloj está en pausa, tocá **Reanudar**. Pulsá **×** para volver a la superficie. Para quitar un tramo sin demoler la calle, usá **Inspeccionar** y después **Menú → Subterráneos → Retirar túnel marcado**.

En el editor, **Guardar nombre** o **Intro** actualiza el plano y las listas. **Cancelar** o **Escape** descarta la edición. Para conservar el cambio en la partida elegida, guardá la ciudad desde el menú.

### Vías paralelas y líneas

- Arrastrá desde una vía existente para conectarla con un tramo nuevo. Los trazados paralelos son independientes. Para unir o separar dos casillas contiguas, usá **Desvío**, tocá ambas y confirmá.
- **Línea en mapa**: tocá la estación de origen y la de destino, revisá el recorrido resaltado y confirmá. Para modificar una línea existente, abrí **Líneas → Editar línea → Elegir extremos en mapa**. También se mantienen los selectores manuales.
- Los recorridos automáticos pueden ampliarse, respetando las líneas manuales. Las estaciones con combinación tienen un anillo blanco; las accesibles sin servicio, uno dorado. El panel de líneas informa los motivos.
- Las partidas anteriores migran conservando las rutas guardadas. Si una unión heredada no era intencional, usá Desvío para quitarla. Exportá una copia de la ciudad antes de actualizar.

## Bomberos

Tocá **Llamar bomberos** o **Atender alertas** una vez. El cartel muestra cuántas autobombas salieron y si quedan pedidos en espera. Tocá el cartel para ver el operativo. Si falta un cuartel con calle o acceso libre, el juego vuelve a intentar el envío cuando cambia la situación. Si las autobombas están ocupadas, salen al quedar disponibles. La pausa detiene el movimiento y conserva el pedido.

## Jugar e instalar

La portada identifica la versión. Para actualizar, guardá tu ciudad, volvé a la portada con conexión y elegí **Actualizar y reiniciar** cuando el botón aparezca en la portada. Conservá los datos del sitio para mantener tus partidas.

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
