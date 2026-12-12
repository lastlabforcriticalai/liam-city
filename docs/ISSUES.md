# Pendientes y límites

Quedan pendientes las comprobaciones siguientes.

- Instalación y uso prolongado en teléfonos y tablets físicos, incluido un iPad con Safari. Los gestos del pad se ejercitan con eventos de navegador. Falta probarlos con un panel táctil físico.
- Los navegadores pueden comunicar la misma señal para una rueda de alta resolución y un panel táctil. Si el modo automático confunde ambos, se puede elegir Mouse o Pad en Cámara y velocidad. Faltan pruebas con ruedas físicas de precisión y con distintos controladores de panel táctil.
- Puentes sobre desniveles naturales, bifurcaciones, trazados en curva y rampas con poco espacio. La verificación de continuidad en RC25 cubre tramos rectos en terreno plano. Los cruces antiguos sin tramos elevados identificables a ambos lados pueden necesitar volver a trazar la parte elevada.
- En la primera apertura en celular vertical, el aviso de bienvenida puede tapar el borde superior de Mostrar etiquetas. Se cierra con × o al cabo de once segundos. También se observó en RC24.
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
