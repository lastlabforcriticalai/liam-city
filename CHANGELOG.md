# Historial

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
