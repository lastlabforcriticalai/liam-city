# Liam City: continuidad técnica

- Este repositorio es la fuente principal del juego. Usar main como base, no archivos antiguos de conversaciones. El paquete RC22 original está respaldado en backup/rc22-original.
- Dirección de publicación: https://lastlabforcriticalai.github.io/liam-city/; GitHub Pages usa main y la carpeta raíz. Mantener esa dirección para nuevas versiones.
- En Work, cada actualización solicitada de Liam City incluye, una vez superadas las pruebas, la publicación en esa dirección y la verificación del juego publicado. Proceder sin pedir otra confirmación, salvo que se indique lo contrario para esa entrega.
- No modificar otros repositorios de LAST Lab.
- Conservar las cuatro modalidades: Mini ciudad ferroviaria, Ciudad con desafíos, Ciudad ferroviaria y Ciudad desde cero. Conservar Clásico y Diorama, construcción, conducción, guardado, importación y exportación.
- Priorizar celular y tablet, controles táctiles, cámara visible y ausencia de superposiciones. El objetivo visual es un diorama ferroviario semirrealista.
- Conservar reloj interno de 24 horas, día de seis minutos a 1×, pausa y velocidades 1×/2×/4×/8×.
- No eliminar funcionalidades ni reconstruir el juego para resolver un problema localizado. Mantener transporte, servicios públicos, bienestar colectivo y economía urbana.
- Preparar cambios en una rama, ejecutar pruebas funcionales y visuales y revisar los errores capturados por el motor además de pageerror. No publicar regresiones conocidas.
- Antes de publicar, ejecutar npm run release -- VERSION y npm run check. La huella incluye recursos y worker; actualizar el identificador de distribución en cada publicación.
- Actions prueba Chromium, Firefox y WebKit en cinco tamaños y cuatro modalidades, en ramas y pull requests. WebKit usa ventana bajo Xvfb.
- En main se verifica la dirección pública y se instala y lanza la PWA en un perfil normal descartable de Chrome. Se puede repetir toda la matriz mediante workflow_dispatch/full_matrix.
- No afirmar que una emulación verifica teléfonos físicos, Safari de Apple, Edge, Windows o macOS reales.
- Para recuperar una versión, crear un commit que restaure el juego y asignar un identificador de distribución nuevo. No forzar un retroceso de main que impida detectar la actualización.
- Mantener CHANGELOG.md, docs/QA.md y docs/ISSUES.md. No agregar funcionalidades nuevas durante una publicación o corrección localizada.
