# Verificación de publicación RC22

Versión de distribución: **1.0.0-rc.22.1**. Base: paquete RC22 original, conservado en `backup/rc22-original`.

## Resultado de preparación

**66/66 casos aprobados**, sin errores de JavaScript o del motor capturados por la prueba. Ejecución [Calidad RC22 #11](https://github.com/lastlabforcriticalai/liam-city/actions/runs/47472406126), commit `108d07315885811a80fe34eb1984e32c22c3fa4c`.

| Motor | Casos aprobados |
| --- | --- |
| Chromium | 22/22 |
| Firefox | 22/22 |
| WebKit | 22/22 |

Registro durable: [qa/rc22.1-summary.json](qa/rc22.1-summary.json). La comprobación de instalación de la dirección pública se registra por separado en el workflow de main.

## Código conservado

Se compararon los cinco scripts internos del juego con los recibidos. Se conservaron modalidades, modelos, herramientas, emergencias y guardado. Las modificaciones del juego son las referencias de versión y la corrección de las posiciones iniciales de los colectivos automáticos, incluida la recuperación de posiciones inválidas en partidas anteriores. La instalación PWA se trasladó a archivos separados. No se reconstruyó el juego.

## Matriz funcional

Las pruebas abren cada modalidad desde la portada y comprueban construcción de calle y vía, cámara, guardado y carga, pausa, velocidades 1×/2×/4×/8×, cambio de vista y zoom con dos dedos. En Ciudad con desafíos esperan la creación de la línea automática y comprueban sus posiciones, además de importar un guardado con una posición inválida para verificar la recuperación. Registran errores JavaScript y capturas.

| Perfil | Tamaño |
| --- | --- |
| Computadora | 1366 × 900 |
| Celular vertical | 390 × 844 |
| Celular horizontal | 844 × 390 |
| Tablet vertical | 768 × 1024 |
| Tablet horizontal | 1024 × 768 |

Se comprueban las cuatro modalidades en cada tamaño y en Chromium, Firefox y WebKit. Los informes identifican si se usó WebGL o el respaldo Canvas 2D. WebKit se ejecuta con ventana bajo Xvfb; los otros dos motores, sin ventana. Estos son navegadores automatizados en Linux, con tamaños y controles emulados; no certifican por sí solos dispositivos físicos, Safari de Apple, Edge, Windows o macOS.

## PWA y actualización

Se comprueba la primera preparación del paquete, cierre y reapertura con red desactivada, carga de una ciudad guardada y una actualización simulada. La prueba de actualización intenta primero descargar un paquete incompleto: debe conservarse la versión anterior. Luego activa un paquete completo y verifica que sigue abriendo sin conexión y conserva el almacenamiento local.

El workflow incluye una comprobación adicional de la dirección pública: HTTPS, tipo HTML y huella SHA-256 idéntica al archivo probado. En un perfil descartable de Chrome normal se intenta instalar la PWA, lanzarla en modo independiente y volver a abrir la ciudad guardada sin conexión. El resultado exacto queda en `published-report.json`.

## Correcciones aplicadas

- Corregido un divisor inexistente al crear colectivos automáticos: producía NaN y podía detener la simulación. Los guardados antiguos con posiciones inválidas se recuperan conservando las posiciones válidas.
- Etiquetas RC1, RC6 y RC21 sincronizadas con la distribución RC22.1.
- Descarga completa de cada recurso antes de guardar la versión offline; se evita dejar respuestas grandes sin consumir.
- Se espera a la activación del worker antes de anunciar disponibilidad offline o reiniciar por actualización.
- Las versiones nuevas esperan en segundo plano; la portada ofrece aplicarlas.
- Huella del paquete comprobada automáticamente para impedir publicar archivos nuevos sin actualizar el worker.
- Cachés limitadas al juego y a la ruta del repositorio. Las partidas locales se conservan.
- Instalación integrada en la portada, sin botón flotante sobre los controles del mapa.

## Límites pendientes

La instalación y el rendimiento en teléfonos y tablets físicos siguen pendientes de comprobación. También quedan las auditorías prolongadas de tráfico, emergencias, colisiones, curvas y monumentos descritas en [ISSUES.md](ISSUES.md). La primera entrega no afirma resolverlas.

Las partidas anteriores deben exportarse e importarse: un navegador no puede leer automáticamente los guardados de un HTML local u otro dispositivo.
