# Pendientes y límites

La primera publicación prioriza distribuir RC22. Estos trabajos no se consideran completados por las pruebas básicas:

- Instalación y uso prolongado en Android, iPhone, iPad y tablets físicos; Windows y macOS reales.
- Rendimiento con ciudades grandes y dispositivos de memoria limitada.
- Auditoría visual completa de monumentos, fachadas y proporciones del diorama.
- Pruebas extendidas de colisiones, recuperación de material descarrilado, grúas y recorridos de emergencias.
- Tráfico, distancias de seguridad y secuencias de transporte multimodal en partidas prolongadas.
- Trazados largos, rectos y libres, con zoom y cámara variados, además de las construcciones básicas de aceptación.

## Investigación durante la preparación inicial

La primera ejecución de Actions completó 59/60 casos de modalidad y pantalla. Un caso WebKit/tablet no acumuló los fotogramas esperados antes del límite del test. Firefox pasó también la reapertura offline y la actualización. Chromium no confirmó la preparación offline; WebKit devolvió un error interno en las navegaciones con red desactivada. Se requiere diagnóstico y nueva ejecución antes de declarar la publicación verificada.
