# Verificación de Liam City

## RC56 · Verificación de estabilidad

[Resultados por navegador y plataforma](https://github.com/lastlabforcriticalai/liam-city/actions/runs/51344745507).

- El control del reloj ejecuta la función de producción con 60, 90 y 120 pulsos por segundo a 1×, 2×, 4× y 8×. La simulación local en Node de una mini ciudad, con interfaz simulada y sin GPU, completó 360.000 ms de juego en las cuatro velocidades con pulsos de 60 Hz, sin accidentes en esas corridas.
- En Node se repitieron 20 veces los casos de corte delantero y trasero, restitución, remolque, puente, paso a nivel, vía paralela y segunda emergencia con desconexión y posterior reparación. Un auto de prueba esperó a 0,75 casillas del eje de la vía durante el paso y la detención de una formación. Reanudó la marcha al liberarse la barrera.
- Para cada versión RC54 y RC55 se generó una mini ciudad de prueba con nueve trenes, una línea de colectivos, una obra y un nombre personalizado. Veinte ciclos por versión de guardado, recarga, exportación e importación conservaron el mapa, nombres, dinero, obras, líneas y campos previos de los trenes. El cargador inicializa campos opcionales de señalización.
- En navegador, tests/stability56.cjs verifica apertura, cierre, reversa, restauración del reloj, obra en curso, importación sin reloj y retorno al servicio tras reconectar la vía. La prueba de puente en tests/changes25.cjs usa una vía transversal con calle a ambos lados. La aserción de barrera permanece activa.
- Las matrices de Chromium, Firefox y WebKit pasaron 22 casos cada una. Firefox pasó los 46 controles y Chromium los 47. Edge en Windows pasó los cuatro casos de escritorio. Las pruebas capturan excepciones de página y mensajes de error del motor.

## RC55 · Playas

Pasaron npm run check y la prueba aislada de las funciones de geometría, orientación en cuatro direcciones, reserva y liberación de parcelas contiguas. Se revisó una proyección de los triángulos de los cinco módulos. El entorno local carecía del binario de Chromium.

## RC35 · Costa

[Resultados de las siete pruebas](qa/rc35-summary.json). En Chromium para Linux pasaron los cuatro casos de costa y los tres de terreno de RC34. Se revisaron los errores de consola y de página, las imágenes de las playas y el muelle en 3D y el panel de salidas en la vista de respaldo.

- En el perfil de tablet, una lancha libre se asignó sin cargo, salió del puerto, recuperó su posición al volver a cargar y regresó al origen.
- En el perfil de teléfono se construyó un balneario sobre arena, se retiró y se deshizo la demolición.
- Se comprobó la conexión entre dos puertos y el guardado del servicio. En canales con distintas orientaciones se verificó el rumbo y la continuidad del agua para los cinco modelos.
- La selección se limitó a la costa y el terreno. Para comprobar toda la matriz se mantiene el flujo de pruebas de las ramas de versión.

## RC34 · Calles y terreno

[Resultados de la verificación local](qa/rc34-summary.json). La batería de Chromium pasó 62 de 62 casos durante el desarrollo, con cuatro modalidades, cinco tamaños de pantalla, mandos, construcción y actualización sin conexión. La última corrección amplió la propagación de las pendientes en desniveles pronunciados. Para esa revisión se repitieron los casos indicados en la tabla.

| Motor en Linux | Casos finales | Cobertura |
| --- | ---: | --- |
| Chromium con WebGL | 5/5 | Terreno, nivelación por arrastre, puente y cruce ferroviario |
| WebKit con WebGL | 4/4 | Terreno y nivelación por arrastre |
| Firefox con Canvas 2D | 3/3 | Datos del terreno, guardado, construcción y controles del plano |

- La prueba de la avenida abrió un mapa previo con una casilla hundida y otra elevada. Conservó los niveles originales y eliminó las dos discontinuidades. En una loma con curvas y cruce ferroviario se comprobaron 138 pares de alturas en los extremos de bordes contiguos. La diferencia máxima fue cero. En otra calle de 41 casillas, la altura aumentó cuatro unidades sin superar 0,22 unidades por casilla entre centros.
- Se verificaron una vivienda con dos casillas, la restitución del presupuesto y el relieve al deshacer, el rechazo de una obra superpuesta y una pista horizontal de 84 casillas. El perfil de teléfono de 390 × 844 permitió nivelar con un toque y trazar una calle en la ladera.
- En un perfil de prueba se actualizó la PWA de RC33 a RC34. El espacio 2 conservó 544 casillas, nueve trenes, nueve casillas de subte y su línea. Se cambió el nombre de una estación y se comprobó al reabrir sin red.
- La batería emplea perfiles de escritorio, teléfono y tablet. Falta comprobar el rendimiento en un dispositivo móvil físico.

## RC33 · Integración

La [ejecución de GitHub](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49159880499) aprobó **175 de 177 casos**. Los dos restantes superaron los 20 segundos al hacer clic en WebKit. Ambos pasaron con el mismo código y límite en dos repeticiones locales, con WebKit 27.2 sin ventana y con WebKit 27.2 en Xvfb. La ejecución original sigue marcada como fallida. El [registro de pruebas](qa/rc33-summary.json) conserva los resultados por entorno y los detalles de ambas repeticiones.

| Entorno | Casos aprobados en GitHub | Repetición local |
| --- | ---: | --- |
| Chromium en Linux | 59/59 | |
| Firefox en Linux | 58/58 | |
| WebKit en Linux | 56/58 | 2/2 en cada modalidad de ventana |
| Edge en Windows | 1/1 | |
| Chrome en macOS | 1/1 | |

El paquete `1.0.0-rc.33` se prepara con `npm run release -- 1.0.0-rc.33` y se comprueba con `npm run check`. La batería de navegador corre con `npm test`.

- Chromium en Linux, cuatro modalidades y cinco tamaños de pantalla. Se probaron la apertura sin conexión, el rechazo de una actualización incompleta y la activación de una completa.
- Se reprodujo el fallo de RC32.1 en un visor que permite ejecutar scripts y bloquea los formularios. En esas mismas condiciones, RC33 aplicó el nuevo nombre, descartó la siguiente edición y recuperó el nombre original de esa prueba después de guardar y cargar.
- `tests/integration33.cjs` prueba dos vías paralelas de trece casillas, dos servicios activos, cinco estaciones, escritura, cancelación y lectura de nombres, y el cambio de extremos de una línea con una parada intermedia. También mide los modelos de las torres y verifica que una obra sobrevive a una recarga y se completa.
- Prueba local de migración con los recursos de la rama principal en `faeca40` y un perfil descartable. La ciudad de prueba conservó las 532 casillas, los nueve trenes de superficie, el subte de nueve casillas y el nombre del espacio. Después de actualizar se cambió una estación, se guardó la ciudad y se reabrió sin conexión.
- Las vistas de tablet y teléfono se emularon en navegador. El ensayo local no cubre dispositivos físicos.

## RC28 · Iluminación, conducción y transporte

La [compilación de RC28](https://github.com/lastlabforcriticalai/liam-city/commit/12c56866afa48b73f6d45df33b18f80e2c041db4) superó **168 de 168 casos** en la [rama de revisión](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49110882242). El [informe de pruebas](qa/rc28-summary.json) separa estos casos de los ensayos adicionales de Chromium local.

| Entorno | Casos aprobados | Alcance |
| --- | ---: | --- |
| Chromium en Linux | 56 | 22 de juego y PWA, 34 de interacción y simulación |
| Firefox en Linux | 55 | 22 de juego y PWA, 33 de interacción y simulación |
| WebKit en Linux | 55 | 22 de juego y PWA, 33 de interacción y simulación |
| Edge en Windows | 1 | Menús, cámara y controles de entrada |
| Chrome en macOS 15 | 1 | Menús, cámara y controles de entrada |

### Comprobaciones

- En los tres motores de Linux se abrió cada modalidad con vistas de 1366 × 900, 390 × 844, 844 × 390, 768 × 1024 y 1024 × 768. Se probó apertura sin conexión, rechazo de una actualización incompleta y activación de una completa.
- El ensayo de dos paradas empezó con la red cortada. Se completó durante la pausa, se comprobó avance del colectivo y viaje de ida y vuelta del tranvía, y se reabrió la ciudad sin duplicar las líneas. Se conservó la parada al cruzarla con una calle.
- Se comparó el mismo barrio al mediodía y a las 22. Se abrió la vista nocturna en los dos estilos. En la revisión visual se identificaron áreas de luz, ventanas, faros, el número de línea, las luces de los trenes y las balizas de pista.
- Se pulsó directamente sobre el auto, la segunda autobomba, el colectivo y el avión. Se verificaron detención, aceleración y retorno al control automático. El panel del tren muestra doce rótulos y deja libre el control de etiquetas en horizontal.
- Una parcela se amplió por $3.350 sin alterar la calle ni la posición del vuelo al guardar y cargar. El avión se elevó, aterrizó y reapareció al deshacer la demolición.
- En pruebas adicionales de Chromium con entrada táctil emulada, se tocó también la lancha, el subte, la grúa y la primera autobomba. En las cuatro modalidades se hizo circular el tranvía y el colectivo y se accionaron los frenos y el acelerador desde el panel del tranvía. Una partida de RC27 conservó la vía, la calle y los ocho trenes al reabrir sin conexión después de actualizar. La línea preparada sumó un tranvía.
- En Chromium se verificaron los ocho modelos ferroviarios y las cinco embarcaciones de la galería, con selección táctil, detención y aceleración. También se seleccionó un taxi en marcha, se lo detuvo y se comprobó un giro a la derecha en la próxima esquina disponible.
- En una ciudad a 8×, el reloj hizo la transición desde la mañana hasta la noche y de vuelta al día. Se comprobó que el alumbrado cambiara con el ciclo en modo automático.
- También se probó una actualización directa desde RC26. El mismo tren tenía [tres botones antes](qa/rc28-antes.png) y [doce al reabrir la partida sin conexión en RC28](qa/rc28-despues.png).
- La revisión frontal con una línea de prueba de tres cifras detectó el cartel del colectivo en espejo. Tras corregirlo se leyó 159 en ambos sentidos del recorrido. La prueba de geometría comprueba las cuatro orientaciones del cartel, aparte de la etiqueta del mapa.
- Una ejecución previa en WebKit agotó el tiempo al abrir **Otros vehículos**. La prueba ahora da el mismo margen a esa pestaña que al botón **Mandos** y verifica que quede activa antes de conducir.
- Al probar el choque desde el playón en Chromium, el plazo de 4,5 segundos venció dos veces con el panel visible en la captura. La prueba espera el dibujo de la ciudad importada antes del clic, usa el plazo habitual de los controles y exige que se vean el número de tren y sus doce mandos. Se verificó el choque entre las formaciones 3 y 6. El total de la tabla cuenta una sola vez cada caso del resultado final.
- En la primera ejecución de la matriz final de Chromium, la actualización válida simulada no apareció en el plazo de 30 segundos tras rechazar el paquete incompleto. La versión instalada se mantuvo operativa. En la repetición de la matriz en GitHub y en tres ensayos locales se verificaron el rechazo, la activación del paquete completo y la conservación de datos al reabrir sin conexión.
- La primera tanda final de controles de WebKit agotó el plazo al pulsar **Accidente** y alcanzó el límite de 25 minutos de la tarea. En la repetición completó los 33 casos sin cambios en el juego ni en las pruebas.
- Las pruebas de pantalla y tacto son emuladas. Falta verificar teléfonos, tablets, pads físicos y Safari de Apple. Consultá los [límites y pendientes](ISSUES.md).

### Capturas del juego

[De día](qa/rc28-day.png) · [De noche](qa/rc28-night.png) · [Aeropuerto](qa/rc28-airport.png) · [Mandos del tren](qa/rc28-controls.png) · [Pantalla horizontal](qa/rc28-horizontal.png) · [Segunda autobomba](qa/rc28-fire.png) · [Colectivo de ida](qa/rc28-colectivo-ida.png) · [Colectivo de vuelta](qa/rc28-colectivo-vuelta.png)

### Publicación

La [prueba de la dirección pública](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49115089006) comparó la huella de la página con la de la compilación verificada. Se instaló la PWA en un perfil de Chrome y se reabrió una ciudad en ventana independiente sin conexión. [Informe de instalación](qa/rc28-published.json).

## RC27 · Salida del playón, conducción y terreno

La [versión probada](https://github.com/lastlabforcriticalai/liam-city/commit/20ff4da35a7af21c9cce23e2420bedaf0a43adca) superó **159 de 159 casos** en la [rama de revisión](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49072315168). El [registro por entorno](qa/rc27-summary.json) incluye los casos, los resultados de los mandos y la huella del juego. Cada caso cuenta una vez por entorno.

| Entorno | Casos aprobados | Alcance |
| --- | ---: | --- |
| Chromium en Linux | 53 | 22 de juego y PWA, 31 de interacción y simulación |
| Firefox en Linux | 52 | 22 de juego y PWA, 30 de interacción y simulación |
| WebKit en Linux | 52 | 22 de juego y PWA, 30 de interacción y simulación |
| Edge en Windows | 1 | Cámara, menús y preferencias de entrada |
| Chrome en macOS 15 | 1 | Cámara, menús y preferencias de entrada |

Los tres motores en Linux abrieron las cuatro modalidades a 1366 × 900, 390 × 844, 844 × 390, 768 × 1024 y 1024 × 768. Se verificaron construcción de calles y vías, cámara, reloj, guardado y carga. Los casos específicos de circulación y emergencias usan Mini ciudad ferroviaria con vías y trenes preparados para reproducir cada maniobra.

### Cómo repetir los casos principales

1. En Mini ciudad, tocá un vagón del playón. Aparecen doce acciones y el cierre. Con salida despejada, **Conducir tren** permitió tomar el mando del tren 6. Se comprobó que se puede detener y volver a acelerar en celular horizontal después de seleccionarlo en vertical. Con salida ocupada, **Poner en circulación** permitió iniciar la maniobra.
2. Con dos formaciones en el mismo recorrido, **Accidentar tren** sacó la 3 del playón y registró un choque con la 6. Un segundo ensayo registró el contacto de la 2 con la 3 remolcada. Se comprobaron también marcha atrás, vías paralelas y respuesta de los bomberos.
3. Cortá la vía por delante con **Demoler**. La locomotora descarriló al llegar al corte. El ensayo se repitió retirando el riel bajo el segundo vagón mediante la simulación. Reconstruir la vía antes de la llegada permitió continuar. Si apuntás directamente al vehículo con **Demoler**, se mantiene la opción de retirar la formación.
4. En **Mandos → Otros vehículos** se comprobaron detención, aceleración, frenado y devolución al automático con auto, colectivo, lancha, subte, bomberos y grúa. Las unidades siguen el recorrido simulado. Se controla la marcha del convoy de emergencia durante el traslado.
5. Con la superficie de 5 × 5, un arrastre de ida y vuelta dejó 55 casillas uniformes. Otra prueba niveló 81 casillas de tres alturas diferentes, comprobó los vértices del terreno 3D, guardó y recargó la partida. También permitió bajar del nivel cero y construir allí una calle y una vía.
6. Dos clics secundarios activaron y desactivaron el giro. El arrastre secundario giró e inclinó en 3D y conservó la herramienta. Se ejercitaron también la rueda, los dos ejes del pad y el pellizco.

### Comprobaciones adicionales

En Chromium local se probó **Demoler** con el mouse sobre un riel del recorrido inicial, con la circulación automática activada. El tren 1 descarriló al llegar al tramo retirado y apareció el llamado a bomberos. También se verificaron el avance manual y los cortes de vía con tranvía, monorriel, tren de alta velocidad y Roca. Una superficie de 135 casillas, de tres alturas iniciales, permitió construir una calle y una vía paralelas. En cada una de las cuatro modalidades se comprobó además que se puede nivelar y deshacer, abrir la lista de vehículos y conducir, detener y poner en circulación un tren en una vía de prueba. Estos ensayos son adicionales a los 159 casos.

En el [primer ensayo](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49048444902), Chromium y Firefox agotaron el plazo al reiniciar tras aceptar la actualización. Se cambió el reinicio para seguir la activación de la versión elegida. La versión final superó la prueba de descarga incompleta, actualización, conservación de datos y reapertura sin red en los tres motores. Además, en un servidor local se actualizó una partida de RC26 a RC27 y se recuperaron sin conexión los ocho trenes, una vía y una calle agregadas antes de actualizar.

Un [ensayo en Firefox](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49049476894/job/150874793012) encontró que el dibujo del mapa 2D movía el taxi después de detenerlo. Se eliminó ese avance adicional y se incluyó una prueba específica del modo de respaldo en los tres motores.

En [la ronda anterior](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49049947524), Chromium agotó la espera de actualización y WebKit la espera para abrir Mandos. El selector de tren también se veía con muy poco contraste en WebKit. Se separaron el primer registro y la actualización de la aplicación, se verificó que la versión nueva esté lista antes de aceptar el reinicio y se reservó más tiempo para el clic de WebKit. En el campo cerrado se dibujan el fondo oscuro y la flecha, y al abrirlo se usa el selector del sistema.

### Instalación pública

La [prueba posterior a la publicación](https://github.com/lastlabforcriticalai/liam-city/actions/runs/49073671576) abrió [Liam City](https://lastlabforcriticalai.github.io/liam-city/) por HTTPS y comparó el HTML con el código aprobado. Instaló la aplicación en un perfil descartable, la abrió como ventana independiente, guardó la ciudad y volvió a abrirla sin conexión con ocho trenes. El [informe de instalación](qa/rc27-published.json) conserva los resultados.

Las pantallas móviles y los eventos de entrada se simularon en los navegadores indicados. Queda pendiente verificar el pad físico de la tablet y la experiencia en Android y Safari de iPhone y iPad.

### Capturas de RC27

| Selección del tren 6 | Contacto de dos formaciones |
| --- | --- |
| ![Mandos junto al tren 6](qa/rc27-phone.png) | ![Formaciones tras el choque](qa/rc27-impact.png) |

![Tren 6 con los controles de conducción visibles en WebKit horizontal](qa/rc27-landscape.png)

![Conducción del convoy de bomberos](qa/rc27-fire.png)

![Vía y calle sobre la franja nivelada](qa/rc27-terrain.png)

## RC26 · Mover el mapa y girar la cámara con el mouse

El 12 de diciembre de 2026 se verificaron **135 de 135 casos** antes de publicar [RC26](https://github.com/lastlabforcriticalai/liam-city/commit/0779713563b707c8acc3bfa0a8e4f1da7893afde). Los [resultados por entorno](qa/rc26-summary.json) corresponden a la [prueba de la rama de revisión](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48979502706).

| Entorno | Casos aprobados | Qué se probó |
| --- | ---: | --- |
| Chromium en Linux | 45 | 22 de juego y PWA, 23 de interacción y simulación |
| Firefox en Linux | 44 | 22 de juego y PWA, 22 de interacción y simulación |
| WebKit en Linux | 44 | 22 de juego y PWA, 22 de interacción y simulación |
| Edge en Windows | 1 | Mouse, gestos de pad, menús y preferencias |
| Chrome en macOS 15 | 1 | Mouse, gestos de pad, menús y preferencias |

En las cuatro modalidades, el arrastre izquierdo desplazó el mapa sin cambiar el ángulo. El derecho giró e inclinó la vista 3D sin mover su centro. La cámara se detuvo al soltar el botón. También se probaron los dos botones de cámara en pantalla.

Con la vía seleccionada, el arrastre derecho y Alt + arrastre izquierdo permitieron navegar sin modificar el terreno. Después se construyeron cinco casillas de vía con el izquierdo. En Mini ciudad ferroviaria, arrastrar desde el tren 2 movió el mapa y un [clic sobre el tren](qa/rc26-tren.png) abrió sus acciones.

Los tres motores de Linux abrieron cada modalidad en cinco tamaños. En las 44 comprobaciones con el aviso de ayuda visible, el aviso dejó libre el control de etiquetas. Ver las capturas en [celular vertical](qa/rc26-celular.png) y [celular horizontal](qa/rc26-horizontal.png).

La [prueba en la dirección pública](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48981674131) confirmó que [Liam City](https://lastlabforcriticalai.github.io/liam-city/) sirvió por HTTPS el mismo HTML que se probó. Se instaló la aplicación en un perfil descartable de Chromium y se reabrió la partida de 8 trenes en una ventana independiente sin conexión. El [informe de instalación](qa/rc26-published.json) registra la versión y la huella del archivo. Las pruebas de actualización también comprobaron que se conserva la partida y se rechaza una descarga incompleta.

En el [primer intento de controles de WebKit](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48979502706/job/150648700469), 13 pruebas excedieron los 20 segundos al pulsar Pausa. Las 13 capturas mostraban el botón Reanudar. Se repitió [el grupo completo](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48979502706/job/150653195627) con el mismo código y el mismo límite. Los 22 casos pasaron. Los totales de la tabla cuentan cada caso una sola vez.

Los eventos de entrada se automatizaron en navegadores reales. Quedan pendientes las pruebas con mouse y pad físicos y con dispositivos móviles reales. El giro y la inclinación corresponden a la vista 3D. El plano de respaldo 2D mantiene su orientación.

## RC25 · Puentes, subte, bomberos y cámara

El 12 de diciembre de 2026 se publicó la [versión probada](https://github.com/lastlabforcriticalai/liam-city/commit/bc109142a31020c0029850a3eef50d80c3f10ad1) en [Liam City](https://lastlabforcriticalai.github.io/liam-city/). La [ejecución previa](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48974683964) aprobó **123 de 123 casos**. El [registro por entorno](qa/rc25-summary.json) incluye la huella del HTML verificado.

| Entorno de prueba | Casos aprobados | Alcance |
| --- | ---: | --- |
| Chromium en Linux | 41 | 22 de juego y PWA, 19 de interacción y simulación |
| Firefox en Linux | 40 | 22 de juego y PWA, 18 de interacción y simulación |
| WebKit en Linux | 40 | 22 de juego y PWA, 18 de interacción y simulación |
| Edge en Windows | 1 | Menús, controles de cámara y preferencias guardadas |
| Chrome en macOS 15 | 1 | Menús, controles de cámara y preferencias guardadas |

En cada motor de Linux se abrieron las cuatro modalidades en cinco tamaños. Se comprobó la construcción, el movimiento de cámara, el guardado y la recuperación. Las pruebas de actualización rechazaron una descarga incompleta y conservaron la ciudad al activar una versión nueva.

### Cambios comprobados en el juego

- **Puentes ferroviarios.** Se construyó la calle antes de la vía y una avenida después. Se comprobó la altura del tren en el tablero, la continuidad de las rampas en ambos ejes, la separación de los cinco apoyos y la ausencia de pilares y barreras sobre las calzadas. Un paso a nivel independiente conservó su barrera. La prueba volvió a cargar la ciudad guardada.
- **Subte.** Las herramientas se usaron desde la pantalla de juego para trazar nueve casillas bajo una calle, construir dos estaciones con sus entradas y crear una línea. Se midió el avance de un tren y se volvió a abrir la ciudad en el plano subterráneo. Se hizo en WebGL y en el mapa de respaldo Canvas 2D.
- **Alertas.** Con un cuartel y dos siniestros, salieron dos autobombas y el segundo pedido quedó en espera. Se abrió el detalle del operativo, se guardó y se recuperó la ciudad. La siguiente salida ocurrió al liberarse los recursos. En otra ciudad se solicitó ayuda antes de construir el cuartel y se comprobó la salida sin repetir el pedido.
- **Cámara.** Se probaron ocho desplazamientos de rueda de distinta magnitud, eventos por líneas, pellizcos, barridos horizontales, verticales y diagonales, y un barrido que aceleraba. Chromium también recibió gestos multitáctiles simulados sobre el mapa.

| Tren sobre calle y avenida | Casillas disponibles para entradas de subte |
| --- | --- |
| ![Puente con rampas y apoyos espaciados](qa/rc25-puente.png) | ![Entradas posibles junto a dos estaciones](qa/rc25-entradas.png) |
| [Plano de la línea activa en 3D](qa/rc25-subte.png) | [Plano en el mapa de respaldo 2D](qa/rc25-subte-2d.png) |
| [Dos autobombas en camino y un pedido en espera](qa/rc25-alertas.png) | [Controles y pasos para construir](../README.md) |

### Comprobación adicional de puentes

El [control de geometría](qa/rc25-geometry.cjs) es independiente de los 123 casos de navegador. Se ejecuta con `node docs/qa/rc25-geometry.cjs` desde la raíz de RC25. Verificó 24.492 uniones entre casillas en 644 trazados sintéticos rectos sobre terreno plano. De ellos, 408 reproducían disposiciones de capas de versiones anteriores. Este control usa datos generados y no implica que se haya abierto una partida personal.

### Instalación desde la dirección pública

La [prueba de publicación](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48975456718) verificó el HTML servido por HTTPS contra la huella de la rama probada e instaló la PWA en un perfil descartable de Chromium en Linux. La aplicación se abrió en ventana independiente y guardó una Mini ciudad ferroviaria con ocho trenes. Se cerró la ventana, se desconectó el perfil y se volvió a abrir la partida con los ocho trenes en la aplicación instalada. [Informe público de instalación](qa/rc25-published.json).

En una sesión adicional de Chrome en la nube, la portada pública mostró «RC25 · Lista para jugar sin conexión». En esa sesión se activó el respaldo 2D. La aplicación instalada en la prueba de publicación funcionó con WebGL.

Las pantallas de celular y tablet, los contactos táctiles y las entradas de pad y mouse se emularon. Queda pendiente el uso con dispositivos físicos y Safari de Apple. Los [límites conocidos](ISSUES.md) incluyen puentes en terreno irregular y operativos con muchas emergencias.

## RC24 · Estatua de la Libertad y Cristo Redentor

El 10 de diciembre de 2026 se publicó la [versión probada](https://github.com/lastlabforcriticalai/liam-city/commit/b2108778cef77a933f3bf5651d6549aa2b08ecdd) en [Liam City](https://lastlabforcriticalai.github.io/liam-city/). La [batería previa a la publicación](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47933625695) aprobó **108 de 108 casos**. El [registro por entorno](qa/rc24-summary.json) conserva la huella del HTML y los resultados.

| Entorno | Casos aprobados | Cobertura |
| --- | ---: | --- |
| Chromium en Linux | 36 | 22 de juego y PWA, 14 de esculturas, interacción y simulación, incluidos gestos multitáctiles emulados |
| Firefox en Linux | 35 | 22 de juego y PWA, 13 de esculturas, interacción y simulación |
| WebKit en Linux | 35 | 22 de juego y PWA, 13 de esculturas, interacción y simulación |
| Edge en Windows | 1 | Contraste y controles de cámara con mouse y panel táctil |
| Chrome en macOS 15 | 1 | Contraste y controles de cámara con mouse y panel táctil |

La prueba general cubrió las cuatro modalidades en escritorio, celular y tablet, con ambas orientaciones en los dos últimos. También comprobó la carga sin red y el rechazo de una actualización incompleta. Las pantallas móviles fueron emuladas. Queda pendiente probar celulares, tablets e iPad con Safari en dispositivos físicos.

### Revisión visual

En los tres motores de Linux se dibujaron ambas esculturas con WebGL en una escena de prueba de 1024 × 768. Se verificaron las parcelas, el aumento de detalle al acercar la cámara y la recuperación de los dos monumentos al cargar la partida sin red. Con WebGL desactivado se comprobó que las dos miniaturas se dibujaran en el mapa vertical de 768 × 1024.

Capturas directas de la escena en Chromium, con las etiquetas ocultas y sin retoques. Los [créditos de las esculturas](SCULPTURES.md) identifican los modelos originales y las adaptaciones.

| [Diorama de día](qa/rc24-dia.png) | [Diorama de noche](qa/rc24-noche.png) |
| --- | --- |
| ![Las dos esculturas de día](qa/rc24-dia.png) | ![Las dos esculturas con iluminación nocturna](qa/rc24-noche.png) |
| [Clásico con la misma cámara](qa/rc24-clasico.png) | [Detalle del Cristo Redentor](qa/rc24-cristo.png) |

### Instalación desde la dirección pública

La [prueba posterior a la publicación](https://github.com/lastlabforcriticalai/liam-city/actions/runs/48614496506) verificó que GitHub Pages entregara por HTTPS el mismo HTML que pasó las pruebas. Chromium instaló la PWA en un perfil temporal de Linux y abrió una ciudad con WebGL y ocho trenes. Tras guardar, desconectar la red y cerrar la ventana, la aplicación volvió a abrirse en modo independiente y recuperó los ocho trenes. El [informe de instalación](qa/rc24-published.json) incluye la dirección, la huella SHA-256 y el resultado sin conexión.

En otra sesión de Chrome en la nube, la portada mostró «RC24 · Lista para jugar sin conexión». Ese entorno activó el motor de respaldo 2D. Las capturas superiores se obtuvieron con WebGL.

## RC23 · Controles, trenes y construcción

La versión `1.0.0-rc.23` se comprobó en la [batería de navegadores](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47833704159). El [registro de los casos y resultados](qa/rc23-summary.json) incluye los ejes del pad, las maniobras ferroviarias y el cruce de las autobombas.

| Entorno | Casos aprobados | Cobertura |
| --- | ---: | --- |
| Chromium en Linux | 34 | Cuatro modalidades, cinco pantallas, controles, emergencias, pantalla multitáctil emulada y PWA |
| Firefox en Linux | 33 | Cuatro modalidades, cinco pantallas, controles, emergencias y PWA |
| WebKit en Linux | 33 | Cuatro modalidades, cinco pantallas, controles, emergencias y PWA |
| Microsoft Edge en Windows | 1 | Desplegable, contraste, mouse, pad y preferencias de cámara |
| Google Chrome en macOS 15 | 1 | Selección con teclado, contraste, mouse, pad y preferencias de cámara |

- **Fachadas.** Se construyeron casas con una calle al norte, sur, este y oeste en las cuatro modalidades. Se probó construir la calle después de la casa y abrir de nuevo la partida.
- **Cámara.** Se probaron movimientos verticales y horizontales en ambos sentidos, movimiento diagonal, zoom de rueda y desplazamiento con rueda horizontal. También se probaron los botones derecho, central y laterales, los perfiles de mouse y pad y el giro con Mayús. En una pantalla multitáctil emulada se verificaron arrastre, pellizco y rotación.
- **Trenes.** Se seleccionaron vagones en el mapa y se usaron los tres mandos junto al tren. Se comprobó que un tren automático con vía libre siguiera circulando, que otro esperara ante una formación descarrilada y que una formación manual pudiera alcanzarla tanto de frente como en reversa. Se construyó un playón aislado y otro conectado. Se siguió el tren hasta su posición final en el segundo.
- **Bomberos.** Dos autobombas esperaron que un tren en movimiento liberara el cruce, llegaron por calzadas, estacionaron separadas y desplegaron dos mangueras. En el escenario con una formación detenida sobre el cruce, los vehículos y las mangueras respetaron el espacio ocupado. En otro escenario, el vagón que descarriló alcanzó una casa junto a la vía. Se comprobó el incendio y la integridad de la otra casa.
- **Interfaz y partidas.** Se midió un contraste mínimo de 5,37 a 1 entre el texto y el fondo de las opciones de selección en Chrome y Edge. La matriz también cubre construcción, cámara, guardado, carga y recuperación de colectivos de partidas antiguas.

Las capturas del juego muestran las [fachadas junto a calles en cuatro direcciones](qa/rc23-fachadas.webp) y las [mangueras alrededor del tren ajeno al incendio](qa/rc23-bomberos.webp).

Los tamaños de celular y tablet y las entradas de pad y pantalla táctil fueron emulados. Las pruebas de escritorio usaron Edge instalado en Windows y Chrome instalado en macOS. Sigue pendiente comprobar el tacto, la instalación y el rendimiento en un iPad y en dispositivos Android físicos.

### Instalación pública de RC23

La [prueba de la dirección pública](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47835407411) abrió [Liam City en GitHub Pages](https://lastlabforcriticalai.github.io/liam-city/) por HTTPS. El servidor devolvió HTML con la misma huella SHA-256 del archivo probado. Chromium instaló la PWA en un perfil de escritorio Linux y la abrió en una ventana independiente con WebGL. Se guardó una ciudad con ocho trenes, se cortó la red y se cerró la ventana. Al relanzar la aplicación instalada, cargó la ciudad con los ocho trenes sin conexión. El [informe de instalación y reapertura](qa/rc23-published.json) conserva la dirección, la huella, el motor y el recuento de trenes.

En una segunda sesión entramos por la portada pública, jugamos en **Mini ciudad ferroviaria**, seleccionamos el tren 1 directamente en el mapa y abrimos **Conducir tren**. También abrimos el menú de cámara con las opciones de mouse y panel táctil. Este navegador usó el respaldo Canvas 2D.

## Archivo de RC22.2

Versión de distribución: **1.0.0-rc.22.2**. Base: paquete RC22 original, conservado en `backup/rc22-original`.

### Resultado de preparación

**66/66 casos aprobados**, sin errores de JavaScript o del motor capturados por la prueba. Ejecución [Calidad RC22 #15](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47489107318), commit `4da29a348d7d30c96aa1d10f327a9cd34a08f20b`.

| Motor | Casos aprobados |
| --- | --- |
| Chromium | 22/22 |
| Firefox | 22/22 |
| WebKit | 22/22 |

Registro durable: [qa/rc22.2-summary.json](qa/rc22.2-summary.json). La comprobación de instalación de la dirección pública también fue aprobada; se detalla a continuación.

### Dirección pública e instalación verificadas

Dirección: **https://lastlabforcriticalai.github.io/liam-city/**. GitHub Pages publica `main`, carpeta raíz, con HTTPS.

Ejecución [Calidad RC22 #16](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47490493442), finalizada el 2026-12-05T06:45:15.649Z.

- Respuesta HTTPS, tipo `text/html; charset=utf-8` y SHA-256 idéntico al archivo probado: `05c5f92e61887a73e16c8185e5f4b8e452bc6e9e5293217e83be01f760a577c1`.
- Identidad, dirección de inicio y ámbito de la PWA: `https://lastlabforcriticalai.github.io/liam-city/`.
- Chrome no informó errores de instalación. Se instaló la PWA mediante el protocolo del navegador en un perfil normal descartable, con ventana bajo Xvfb.
- La aplicación abrió en modo independiente con WebGL y ocho trenes. Se guardó la ciudad, se desactivó la red, se cerró esa ventana y se volvió a lanzar la aplicación instalada: cargó la ciudad con los ocho trenes, `navigator.onLine=false` y `display-mode: standalone`.
- Registro durable: [qa/rc22.2-published.json](qa/rc22.2-published.json). Las capturas e informes completos están en los artefactos de ambas ejecuciones durante 30 días.

Esta prueba verifica una instalación real automatizada en Chromium para Linux. No equivale a aprobar manualmente el diálogo del sistema ni a probar un teléfono físico.

### Código conservado

Se compararon los cinco scripts internos del juego con los recibidos. Se conservaron modalidades, modelos, herramientas, emergencias y guardado. Las modificaciones del juego son las referencias de versión y la corrección de las posiciones iniciales de los colectivos automáticos, incluida la recuperación de posiciones inválidas en partidas anteriores. La instalación PWA se trasladó a archivos separados. No se reconstruyó el juego.

### Matriz funcional

Las pruebas abren cada modalidad desde la portada y comprueban construcción de calle y vía, cámara, guardado y carga, pausa, velocidades 1×/2×/4×/8×, cambio de vista y zoom con dos dedos. En Ciudad con desafíos esperan la creación de la línea automática y comprueban sus posiciones, además de importar un guardado con una posición inválida para verificar la recuperación. Registran errores JavaScript y capturas.

| Perfil | Tamaño |
| --- | --- |
| Computadora | 1366 × 900 |
| Celular vertical | 390 × 844 |
| Celular horizontal | 844 × 390 |
| Tablet vertical | 768 × 1024 |
| Tablet horizontal | 1024 × 768 |

Se comprueban las cuatro modalidades en cada tamaño y en Chromium, Firefox y WebKit. Los informes identifican si se usó WebGL o el respaldo Canvas 2D. WebKit se ejecuta con ventana bajo Xvfb; los otros dos motores, sin ventana. Estos son navegadores automatizados en Linux, con tamaños y controles emulados; no certifican por sí solos dispositivos físicos, Safari de Apple, Edge, Windows o macOS.

### PWA y actualización

Se comprueba la primera preparación del paquete, cierre y reapertura con red desactivada, carga de una ciudad guardada y una actualización simulada. La prueba de actualización intenta primero descargar un paquete incompleto: debe conservarse la versión anterior. Luego activa un paquete completo y verifica que sigue abriendo sin conexión y conserva el almacenamiento local.

El workflow incluye una comprobación adicional de la dirección pública: HTTPS, tipo HTML y huella SHA-256 idéntica al archivo probado. En un perfil descartable de Chrome normal se instaló la PWA, se lanzó en modo independiente y se volvió a abrir la ciudad guardada sin conexión. El resultado exacto se conserva en el registro durable enlazado arriba.

### Correcciones aplicadas

- Corregido un divisor inexistente al crear colectivos automáticos: producía NaN y podía detener la simulación. Los guardados antiguos con posiciones inválidas se recuperan conservando las posiciones válidas.
- Etiquetas RC1, RC6 y RC21 sincronizadas con la distribución RC22.2.
- Identidad del manifest fijada en `/liam-city/`: el valor `./` se resolvía contra la raíz del dominio, por lo que no identificaba exclusivamente este juego. La prueba ahora valida el manifest procesado por Chrome.
- Descarga completa de cada recurso antes de guardar la versión offline; se evita dejar respuestas grandes sin consumir.
- Se espera a la activación del worker antes de anunciar disponibilidad offline o reiniciar por actualización.
- Las versiones nuevas esperan en segundo plano; la portada ofrece aplicarlas.
- Huella del paquete comprobada automáticamente para impedir publicar archivos nuevos sin actualizar el worker.
- Cachés limitadas al juego y a la ruta del repositorio. Las partidas locales se conservan.
- Instalación integrada en la portada, sin botón flotante sobre los controles del mapa.

### Límites pendientes

La instalación y el rendimiento en teléfonos y tablets físicos siguen pendientes de comprobación. También quedan las auditorías prolongadas de tráfico, emergencias, colisiones, curvas y monumentos descritas en [ISSUES.md](ISSUES.md). La primera entrega no afirma resolverlas.

Las partidas anteriores deben exportarse e importarse: un navegador no puede leer automáticamente los guardados de un HTML local u otro dispositivo.
