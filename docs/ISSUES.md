# Pendientes y límites

La primera publicación prioriza distribuir RC22. Estos trabajos no se consideran completados por las pruebas básicas:

- Instalación y uso prolongado en Android, iPhone, iPad y tablets físicos; Windows y macOS reales.
- Rendimiento con ciudades grandes y dispositivos de memoria limitada.
- Auditoría visual completa de monumentos, fachadas y proporciones del diorama.
- Pruebas extendidas de colisiones, recuperación de material descarrilado, grúas y recorridos de emergencias.
- Tráfico, distancias de seguridad y secuencias de transporte multimodal en partidas prolongadas.
- Trazados largos, rectos y libres, con zoom y cámara variados, además de las construcciones básicas de aceptación.

## Observaciones del entorno de pruebas

WebKit sin ventana detuvo el contador de fotogramas en dos casos de Ciudad con desafíos en tablet. Los dos casos pasaron en WebKit con ventana bajo Xvfb, incluyendo reapertura offline y actualización. La matriz definitiva usa ese modo para WebKit; Chromium y Firefox usan el modo sin ventana. No se modificó la simulación para ocultar fallos de la prueba.

La herramienta de pruebas se actualizó a Playwright 1.65.2: la anterior tenía una limitación de emulación offline en WebKit documentada en microsoft/playwright#42775.

En perfiles temporales de Chrome con ventana puede aparecer el impedimento de instalación «in-incognito». La instalación real se comprueba por separado en un perfil normal descartable, contra la dirección pública.
