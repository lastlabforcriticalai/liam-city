# Desarrollo y publicación

## Fuente y respaldo

El código recibido se conserva íntegro en la rama `backup/rc22-original`, commit `ef42e251c491daa5412b94617bffcbb825a83697`. Esta copia identifica el paquete recibido; no implica una certificación de compatibilidad.

`index.html` contiene el juego original, con imágenes incorporadas. No requiere bibliotecas o servicios remotos para jugar. `pwa.js`, `pwa.css`, el manifest y `sw.js` gestionan instalación y distribución. El juego conserva su puente de diagnóstico únicamente cuando la URL incluye `?liam_qa=1`.

## Versiones

Antes de publicar, ejecutar `npm run release -- 1.0.0-rc.23` (con el número correspondiente). El comando sincroniza la versión y calcula la huella de los archivos que componen el paquete. `npm run check` verifica esa huella: si cambia cualquier archivo distribuido sin preparar el worker, falla. Nunca publicar un HTML nuevo manteniendo un worker idéntico.

El worker descarga todo el paquete antes de quedar listo. Una descarga fallida no reemplaza la versión activa. Una versión nueva espera a que se cierren las pestañas anteriores o a que el usuario elija **Actualizar y reiniciar** en la portada. Esa operación no elimina localStorage ni las ciudades guardadas.

La caché lleva la ruta de la aplicación en su nombre. Solo se retiran cachés antiguas de esta aplicación y de esa ruta. El código no modifica otros repositorios ni sus datos.

## Flujo de publicación

1. Trabajar en una rama desde main y conservar un commit anterior identificable.
2. Mantener la prueba de sintaxis como control inicial y ejecutar además las pruebas de navegador.
3. Revisar informes y capturas. Investigar fallos y distinguir errores del juego, del test y limitaciones del entorno.
4. No incorporar regresiones conocidas. Registrar limitaciones sin afirmar que fueron verificadas.
5. Incorporar a main. GitHub Pages publica la carpeta raíz.
6. Verificar HTTPS, tipo `text/html`, versión servida, arranque del juego y archivos PWA en la dirección pública.
7. Actualizar QA.md con la ejecución y el commit comprobados.

## Recuperación

Las ciudades permanecen en localStorage, con guardado rápido, espacios independientes y respaldos automáticos del juego. Exportar archivos de ciudad constituye el respaldo transportable. La caché de la PWA no contiene las partidas y no las sustituye.

Para retirar una publicación defectuosa, crear un commit que recupere el juego de un commit comprobado y asignar un nuevo identificador de distribución. No rebobinar main de forma forzada: los navegadores necesitan detectar un worker nuevo incluso cuando se recupera código anterior.

## Alcance de pruebas

Las pruebas usan puentes de diagnóstico del juego además de la interfaz visible. Comprueban construcción y continuidad del render, guardado y carga, reloj y cámaras, gestos, límites de pantalla, reapertura offline y un cambio de versión simulado con descarga fallida previa. Las capturas se revisan visualmente; no son una auditoría arquitectónica de todos los monumentos.

Chromium comprueba además los criterios de instalación que expone el navegador. La instalación real desde la interfaz del sistema operativo y el rendimiento en Android/iOS físicos necesitan comprobación adicional.

La matriz completa se ejecuta en la rama de preparación y en pull requests. En main se verifica la publicación e instalación real en un perfil de prueba. Para repetir explícitamente la matriz en main, ejecutar el workflow con `full_matrix` activado; los cambios exclusivamente de documentación no vuelven a ejecutar las pruebas del juego.
