# Historial

## RC56 · Estabilidad de la simulación

- El reloj, los trenes y los autos avanzan en pasos de simulación independientes del dibujo. La pausa y el regreso desde otra pestaña no acumulan tiempo de juego.
- El guardado conserva la hora y la velocidad. Las partidas anteriores sin reloj comienzan a las 08:00 del día 1 a 1×. La exportación indica la versión real.
- Las barreras toman en cuenta la marcha atrás y los vagones detenidos. Los autos y colectivos automáticos esperan más lejos del riel.
- Si falta vía al depósito, la grúa vuelve, deja libre el acceso a otros pedidos y el remolque se reintenta cuando se restablece la conexión.
- Al borrar vía inmediatamente después de importar una ciudad, se distingue el corte en juego de los problemas de una partida anterior.

## RC55 · Playas

Turismo y ocio suma Parador La Ola, Playa de vóley y Cala con pérgolas. Los cinco módulos de 4 × 4 se combinan desde el nivel 1. Se renovaron las sombrillas, la vegetación y la orilla.

## RC35 · Costa

- Dos playas combinables, con vegetación, sombrillas, reposeras, casetas, pasarela y puesto de guardavidas. Tanto el puerto como las playas están disponibles desde el nivel 1.
- El puerto deportivo tiene una terminal, un faro y un muelle orientado al agua. Se puede tender la calle de acceso sobre la arena.
- El panel de salidas permite asignar barcos propios sin volver a comprarlos. Los barcos del servicio giran con el recorrido en 3D y en el plano.

## RC34 · Calles en pendiente y parcelas niveladas

- Las calles se unen a la misma altura en los bordes de las casillas. Las curvas, veredas, marcas viales y luminarias siguen el trazado. Los autos y colectivos se inclinan en las subidas y bajadas.
- La altura del terreno guía el cursor y la cámara en las laderas. La herramienta **Aplanar terreno** copia la altura inicial del arrastre. Se conservan los anchos de trabajo y la opción de deshacer.
- Las parcelas y pistas se nivelan al construir. En linderos con alturas distintas se dibujan muros de contención.
- Las partidas anteriores usan el perfil nuevo al abrirse. La simulación mantiene los niveles guardados y recalcula el pavimento al editar el mapa.

## RC33 · Edificios, circulación y estaciones

- Integra las construcciones de RC31 y los viajes urbanos de RC32.1 sobre la red de subte de RC30.
- Guardar nombre, Cancelar, Intro y Escape funcionan sin enviar un formulario. Se actualizan plano, listas y respaldo de recuperación. Las etiquetas se apartan de las entradas y de otras estaciones cuando hay espacio.
- La primera salida de auto queda disponible al abrir una ciudad con viajes posibles, incluso en pausa. En conducción manual, el auto espera al final del trayecto para poder invertir la marcha o volver a automático.
- Los trayectos se reconstruyen al cambiar de ciudad. Se conservan las partidas, los espacios locales y el mecanismo de actualización sin conexión.
- Se verifican las líneas automáticas en los dos motores de dibujo. Se agregan pruebas de nombres, recorridos paralelos, edición de líneas, alturas y obras.

## RC30 — Candidata: topología y líneas de subte

- Los túneles conservan conexiones explícitas; las vías paralelas no se unen automáticamente por proximidad.
- Herramienta Desvío para conectar o separar dos casillas contiguas.
- Búsqueda de itinerarios alternativos evitando tramos de otras líneas; extensión automática de corredores y andenes laterales.
- Selección de extremos directamente en el mapa, vista previa, confirmación y diagnóstico de estaciones sin servicio.
- Combinación entre líneas en estaciones compartidas con colas de pasajeros agregadas.
- Migración de partidas anteriores: se infieren conexiones, conservando recorridos guardados; los enlaces ambiguos pueden corregirse con Desvío.
- Comprobaciones de lógica y sintaxis realizadas; validación completa de navegador pendiente.

## RC29 — Candidata de subte y etiquetas

- Nombres iniciales únicos, editor directo y separación entre subsuelo y superficie.
- Líneas automáticas por corredor, extensión y edición manual de destinos, color y formaciones.
- Bocas de subte en veredas de edificios sin demoler las parcelas.
- Migración compatible con partidas anteriores; validación de navegador pendiente.

## 1.0.0-rc.28

- El ciclo del reloj enciende ventanas, luminarias, ópticas, luces de posición, señalización y balizas. Las señales mantienen su color. El mapa de respaldo usa iluminación simplificada.
- Un toque sobre un vehículo toma el mando. La selección tiene en cuenta el ancho, el largo, la orientación y la altura de la carrocería. Cada autobomba es seleccionable y regula el convoy. Los autos admiten giros en cruces.
- Las doce acciones junto al tren tienen texto, estado, velocidad y señal. El seguimiento en 3D tiene en cuenta el lugar que ocupa la cabina.
- Dos paradas conectadas activan un servicio de tranvía o colectivo, también en Mini ciudad ferroviaria y al terminar un trazado en pausa. Al cruzar una parada se conservan la vía y la calle. Los colectivos llevan un número de línea frontal.
- Se puede construir un aeródromo y ampliarlo en el mismo terreno. La partida conserva la fase del vuelo. Hay una avioneta y un avión comercial con mandos de velocidad y cámara.
- La portada muestra la versión y destaca el aviso de actualización. Se mantiene la confirmación antes del reinicio para permitir guardar la ciudad.

## 1.0.0-rc.27

- Se puede tomar el mando en el playón o dar la orden de circular aun con la vía ocupada. La salida normal del servicio automático conserva su espera por vía libre.
- Los íconos junto al tren y el panel de conducción permiten dar las mismas órdenes. Los controles se reacomodan en celular horizontal y la ayuda inicial deja espacio al panel. Se reforzó el contraste de los selectores cerrados en WebKit.
- Accidentar tren también prepara una salida desde el playón. El control de colisiones considera las formaciones remolcadas. La falta de riel bajo la locomotora o un vagón puede provocar un descarrilamiento en cualquiera de los dos sentidos.
- Mandos permite conducir autos, colectivos, subtes y embarcaciones en sus recorridos, además de regular el avance de las dotaciones de bomberos y grúas en traslado.
- Elevar y bajar fijan una sola altura para toda la pasada. Se puede elegir el ancho de la superficie.
- El clic secundario activa y desactiva el giro. El arrastre secundario gira e inclina mientras se mantiene pulsado.
- La PWA espera que se active la actualización aceptada antes de reiniciar. Se conservan los espacios de guardado.

## 1.0.0-rc.26

- Al navegar se arrastra con el izquierdo para desplazar el mapa y con el derecho para girar e inclinar la vista 3D. El giro funciona también mientras está seleccionada una herramienta de construcción.
- Un clic sobre un tren abre sus mandos. Arrastrar sobre el tren permite navegar. Al inspeccionar, se distingue entre un clic para consultar la casilla y un arrastre para recorrer el mapa.
- Se conservan el arrastre central para girar, Alt + izquierdo para mover, la rueda, los gestos de pad y pantalla táctil, y los botones de cámara.
- La guía y los textos de los controles explican la función de cada botón. En pantallas angostas se separa el aviso inicial de la opción para mostrar las etiquetas.

## 1.0.0-rc.25

- El puente ferroviario conserva la calle o avenida debajo, independientemente del orden de construcción. Los apoyos se separan por un mínimo de cuatro casillas y dejan la calzada libre. Los trenes suben y bajan con la vía.
- Las partidas anteriores recuperan cruces a nivel guardados entre tramos elevados cuando la continuidad del puente se puede identificar. Los pasos a nivel independientes conservan las barreras.
- La vista de subte presenta cuatro pasos y marca en dorado los lugares disponibles para las entradas. El plano funciona en WebGL y en el mapa de respaldo 2D. El botón de línea abre el formulario de origen y destino.
- Una llamada de emergencia puede quedar en espera si faltan recursos o acceso. El pedido se guarda con la ciudad, se reintenta automáticamente y permite consultar el operativo en curso.
- La rueda y el pellizco acercan o alejan. Dos dedos desplazan el mapa en ambos ejes. Se conservan las preferencias de cámara y los botones en pantalla.
- Actualización de la PWA en la misma dirección, con verificación de partidas guardadas y disponibilidad sin conexión.

## 1.0.0-rc.24

- La Estatua de la Libertad y el Cristo Redentor tienen modelos escultóricos en Clásico y Diorama. La calidad de dibujo regula el detalle del rostro, el manto y los atributos de cada figura.
- Los dos monumentos conservan sus parcelas en ciudades guardadas. Sus miniaturas aparecen al construir y en el mapa 2D. La PWA incluye ambas esculturas para jugar sin conexión.
- [Modelos, autores y preparación](docs/SCULPTURES.md).

## 1.0.0-rc.23

- El pad desplaza el mapa en ambos ejes y en diagonal. La rueda vertical del mouse acerca o aleja y la horizontal desplaza de lado. Los botones laterales ofrecen zoom opcional desde Cámara y velocidad.
- La cámara admite arrastre con el botón derecho, giro con el central o Mayús y arrastre, desplazamiento de dos dedos en el pad y zoom por pellizco. La preferencia de rueda o panel táctil se guarda por navegador.
- Seleccionar un vagón muestra una barra de acciones junto al tren. Incluye Conducir tren, Accidentar tren y Enviar a playón. El destino requiere un playón construido, libre y conectado. La formación recorre la vía hasta estacionar.
- La conducción manual permite avanzar o retroceder hasta un impacto. Cada automático evalúa su propio recorrido. Los vagones descarrilados pueden dañar e incendiar los edificios que alcanzan.
- Las autobombas buscan calzadas accesibles y lugares separados para estacionar. Las dotaciones completan el tramo a pie. Las mangueras conectan la bomba con la lanza y el agua se ve como un chorro continuo.
- Las construcciones nuevas orientan la fachada hacia la calle contigua al colocarlas. La orientación se guarda y admite deshacer y reconstruir.
- Los desplegables tienen opciones oscuras sobre fondo claro. Los indicadores, los mandos y los botones de cámara ocupan menos espacio.

## 1.0.0-rc.22.2 — identidad de instalación

- Identificador PWA fijado en `/liam-city/`; `./` se resolvía contra el origen y compartía identidad con la raíz del dominio.
- Verificación del identificador calculado por Chrome, además de sus criterios de instalación.
- Prueba de instalación con apertura explícita en modo independiente y reapertura offline de una ciudad guardada.
- Sin cambios de simulación o interfaz del juego respecto de RC22.1.

## 1.0.0-rc.22.1 — publicación inicial

- Importación íntegra del paquete RC22. Respaldo de origen en `backup/rc22-original`.
- Conservación de modalidades, gráficos, controles y almacenamiento de partidas.
- Corrección de las posiciones de colectivos automáticos que producían NaN y podían bloquear la simulación; recuperación de posiciones inválidas de partidas anteriores.
- Sincronización de las etiquetas de versión que todavía indicaban RC1, RC6 y RC21.
- Preparación completa del paquete offline antes de activar una actualización.
- Aviso para aplicar versiones nuevas desde la portada; sin reinicio forzado durante el juego.
- Cachés aisladas por la ruta del repositorio; no se borran datos de otros sitios de LAST Lab.
- Botón de instalación integrado en la portada, sin superposición sobre el mapa.
- Indicación de preparación offline y orientación para instalar en iOS/iPadOS.
- Pruebas funcionales de construcción, cámara, reloj, guardado, carga, gestos, uso offline y actualizaciones.

## RC22 original

Paquete `LIAM_CITY_RC22_PWA_GITHUB.zip`, 647 973 bytes.
SHA-256: `1e1b61b427cd7f8d4129afeb937e11803988552955249d500115ee4da9b5730a`.
Contenido: index.html, manifest.webmanifest, sw.js, iconos de 192 y 512 píxeles, README y .nojekyll.
