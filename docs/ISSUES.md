# Pendientes y límites

## RC56 · Límites de medición

- Las pruebas automatizadas de pantalla y las simulaciones de reloj no acreditan rendimiento en Android físico. Queda medir la mediana de 30 FPS y el porcentaje de intervalos de hasta 50 ms durante sesiones sostenidas.
- Ante una suspensión o una demora extrema se limita la recuperación para evitar que el juego quede ocupado procesando el pasado. Se aceptan hasta 500 ms por pulso con una deuda máxima de 4 s de simulación.
- El remolque requiere una conexión ferroviaria válida y espacio en el depósito. El aviso localiza el primer corte de la ruta original si existe, o lleva al tren cuando no hay un enlace directo.

## RC55 · Playas

El vóley es decorativo. La vista de respaldo 2D muestra símbolos simplificados. La revisión local de la geometría no verifica controles táctiles ni rendimiento en dispositivos físicos.

## RC35

- Los puertos nuevos requieren una franja libre hasta el agua. Los de partidas anteriores conservan la búsqueda de agua a distancia si ya no hay espacio para el muelle.
- El control del muelle comprueba la separación al zarpar. La navegación en mar abierto no tiene un sistema de control de tráfico entre barcos.
- La prueba táctil se hizo en un navegador con perfiles emulados. Queda comprobar el rendimiento en una tablet física.

## RC34

- La pendiente se ve en 3D con WebGL. El plano 2D conserva su proyección vertical. Queda pendiente una comprobación en tablet y teléfono físicos.
- Los cruces ferroviarios fijan la altura de la calzada. Los puentes conservan sus rampas. Dos cruces fijos muy cercanos y a diferentes alturas pueden dar lugar a una subida pronunciada. La corrección vial no rediseña la pendiente de las vías férreas.
- Conviene evaluar el rendimiento en ciudades con redes muy extensas. El perfil se reutiliza al mover la cámara y se recalcula al editar la red.

## RC33

- El nuevo nombre se aplica en la ciudad abierta y se intenta crear un respaldo de recuperación. Para actualizar el espacio de guardado elegido, guardá la ciudad. Almacenamiento y respaldos dependen de los permisos del navegador.
- En un plano con alta densidad de estaciones, acercá el zoom para leer nombres largos. Se conservan los nombres completos en el panel de líneas.
- Falta validar la actualización sobre una tablet física con una partida extensa.

## Otras comprobaciones

Quedan pendientes las comprobaciones siguientes.

- Los vehículos respetan los recorridos de su red. Los autos admiten giros en calles conectadas. Las autobombas se seleccionan por separado y comparten el control del convoy. Falta el manejo independiente de cada camión durante un operativo.
- El vuelo recorre un circuito local predefinido. Quedan pendientes rutas entre aeropuertos, gestión de tráfico aéreo y comprobaciones de obstáculos fuera de la pista. Dejá espacio libre en las cabeceras.
- Probar ampliaciones del recorrido de un tranvía ya en servicio, ramales, más de dos terminales y servicios simultáneos en redes grandes. La creación inicial exige una vía o calle continua entre las dos paradas.
- Revisar el costo gráfico de muchas luces en ciudades extensas. El mapa de respaldo 2D usa puntos de luz simplificados.
- Falta ampliar las pruebas de salidas simultáneas, desvíos complejos y remolques que encuentren la vía interrumpida. Si la vía se corta, el remolque necesita que se reconstruya para continuar.
- Queda pendiente probar en dispositivos móviles los trazados largos junto a acantilados y puentes con varios niveles superpuestos.
- Instalación y uso prolongado en teléfonos y tablets físicos, incluido un iPad con Safari. Los gestos del pad se ejercitan con eventos de navegador. Falta probarlos con un panel táctil físico.
- Los navegadores pueden comunicar la misma señal para una rueda de alta resolución y un panel táctil. Si el modo automático confunde ambos, se puede elegir Mouse o Pad en Cámara y velocidad. Faltan pruebas con ruedas físicas de precisión y con distintos controladores de panel táctil.
- Puentes sobre desniveles naturales, bifurcaciones, trazados en curva y rampas con poco espacio. La verificación de continuidad en RC25 cubre tramos rectos en terreno plano. Los cruces antiguos sin tramos elevados identificables a ambos lados pueden necesitar volver a trazar la parte elevada.
- El plano de respaldo 2D conserva una orientación fija. Girar e inclinar la cámara requieren el motor 3D. El desplazamiento y el zoom siguen disponibles en el plano.
- Rendimiento con ciudades grandes y dispositivos de memoria limitada.
- Continuar la revisión de monumentos y fachadas con el Obelisco, el Flatiron, la Torre Eiffel y el resto del catálogo. RC24 cubre la Estatua de la Libertad y el Cristo Redentor. Queda por evaluar su reconocimiento a la distancia de juego habitual y el rendimiento con varias copias en pantalla en dispositivos físicos.
- Operativos prolongados con varios siniestros simultáneos, grúas y reconstrucción en ciudades densas. RC25 cubre dos alertas con un cuartel, reapertura de un pedido guardado y un cuartel construido después de pedir ayuda. Falta comprobar la respuesta con redes viales extensas y muchos pedidos simultáneos.
- Tráfico, distancias de seguridad y secuencias de transporte multimodal en partidas prolongadas.
- Trazados largos, rectos y libres, con zoom y cámara variados, además de las construcciones básicas de aceptación.

## Errores identificados antes de publicar

La creación automática de colectivos usaba un supuesto tercer argumento del callback de Array.from. Ese argumento no existe: las posiciones iniciales resultaban NaN, posteriormente null en guardados JSON. El error era capturado por el motor y podía detener la simulación sin generar un evento pageerror en el navegador.

Se corrigió el divisor con la cantidad real de vehículos, se recuperan posiciones inválidas de guardados anteriores y las pruebas registran también errores capturados por el motor. Ciudad con desafíos espera ahora la creación automática antes de comprobar continuidad del dibujo.

La herramienta de pruebas se actualizó a Playwright 1.65.2: la anterior tenía una limitación de emulación offline en WebKit documentada en microsoft/playwright#42775. WebKit se prueba con ventana bajo Xvfb; Chromium y Firefox se prueban sin ventana.

La instalación PWA se comprueba además en un perfil normal descartable de Chrome, contra la dirección pública.
