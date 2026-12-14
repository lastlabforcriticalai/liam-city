# Desarrollo y publicación

## Fuente y respaldo

El código recibido se conserva íntegro en la rama `backup/rc22-original`, commit `ef42e251c491daa5412b94617bffcbb825a83697`. Esta copia identifica el paquete recibido; no implica una certificación de compatibilidad.

`index.html` contiene el juego original, con imágenes incorporadas. No requiere bibliotecas o servicios remotos para jugar. `pwa.js`, `pwa.css`, el manifest y `sw.js` gestionan instalación y distribución. El juego conserva su puente de diagnóstico únicamente cuando la URL incluye `?liam_qa=1`.

## Versiones

### RC34

El perfil de las calles se deriva del mapa en memoria. `streetPlan34` calcula las alturas de los centros conectados, suaviza picos aislados y propaga los límites de pendiente entre vecinos. Los cruces ferroviarios fijan la cota. Cada esquina de la cuadrícula tiene una sola altura compartida por los tramos que se encuentran allí.

`gradeY34` y `fitPavement34` usan la misma diagonal que la malla de suelo. En casillas no coplanares se dividen los triángulos que cruzan la diagonal para evitar que el asfalto tape la pintura. La marcha de los vehículos se apoya en la cota de sus ejes. El puntero busca la primera intersección con el terreno visible.

Las parcelas nuevas y el pincel de nivelación reutilizan `elev` y `leveled27`. El historial conserva el estado previo y se mantiene el formato de guardado. En partidas anteriores, las casillas secundarias de cada edificio usan la altura de su origen. El cálculo de las calles no escribe elevaciones en la partida.

### RC28

Los materiales nocturnos de las mallas se codifican en el mismo atributo de color que ya usaban los monumentos. El sombreador usa el reloj del juego y distingue ventanas, ópticas y pavimento. La lista de postes se reinicia al reconstruir la malla. En Canvas 2D se usa una capa de iluminación simplificada.

Cada aeropuerto se identifica por la casilla de origen. La tabla opcional `flights28` guarda la fracción del vuelo completada. El mapa y las parcelas determinan qué aviones existen. Al abrir una partida anterior, las líneas ya servidas conservan sus vehículos. El primer paso de simulación habilita los corredores locales sin servicio.

Las pruebas de `tests/dispatch28.cjs` usan los mandos del navegador y el puente de diagnóstico que se habilita con `liam_qa=1`. Verifican un recorrido aislado, la interacción sobre la carrocería y la evolución de las parcelas. Las mediciones de la vista nocturna se complementan con revisión visual de las capturas.

### Preparar la publicación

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

## Respaldo verificado

La rama `backup/rc22-2-stable` conserva el código cuya matriz de 66 casos y publicación instalada fueron aprobadas. Los resultados durables están en `docs/qa/rc22.2-summary.json` y `docs/qa/rc22.2-published.json`.

## Recuperación

Las ciudades permanecen en localStorage, con guardado rápido, espacios independientes y respaldos automáticos del juego. Exportar archivos de ciudad constituye el respaldo transportable. La caché de la PWA no contiene las partidas y no las sustituye.

Para retirar una publicación defectuosa, crear un commit que recupere el juego de un commit comprobado y asignar un nuevo identificador de distribución. No rebobinar main de forma forzada: los navegadores necesitan detectar un worker nuevo incluso cuando se recupera código anterior.

## Alcance de pruebas

Las pruebas usan puentes de diagnóstico del juego además de la interfaz visible. Comprueban construcción y continuidad del render, guardado y carga, reloj y cámaras, gestos, límites de pantalla, reapertura offline y un cambio de versión simulado con descarga fallida previa. Las capturas se revisan visualmente; no son una auditoría arquitectónica de todos los monumentos.

Chromium comprueba además el manifest procesado y los criterios de instalación que expone el navegador. La dirección pública se instala mediante el protocolo de Chrome en un perfil normal descartable; se lanza en modo independiente, se guarda una ciudad y se vuelve a abrir la aplicación sin red. La aceptación manual del diálogo del sistema y el rendimiento en Android/iOS físicos necesitan comprobación adicional.

El identificador del manifest es `/liam-city/`, independiente de la versión. No sustituirlo por `./`: a diferencia de `start_url` y `scope`, el identificador se resuelve contra el origen y quedaría asociado a la raíz del dominio. Mantener la identidad del juego entre actualizaciones.

La matriz completa se ejecuta en la rama de preparación y en pull requests. En main se verifica la publicación e instalación real en un perfil de prueba. Para repetir explícitamente la matriz en main, ejecutar el workflow con `full_matrix` activado; los cambios exclusivamente de documentación no vuelven a ejecutar las pruebas del juego.

## Orientación y maniobras de RC23

El mapa guarda el frente de cada edificio al colocarlo. Las partidas antiguas conservan el frente original. Al destruir un edificio en un accidente, su parcela registra el frente que deberá recuperar al reconstruirlo.

Los destinos de playón se buscan entre las casillas de vía compatibles y conectadas. Las órdenes pendientes, el sentido de maniobra y la posición de estacionamiento viajan con la formación en el guardado. El escenario de choque mantiene el objetivo en el mapa y usa el mismo detector de impactos que la conducción manual.

La batería de cámaras incluye eventos de rueda, desplazamiento de dos dedos del panel táctil y secuencias multitáctiles de pantalla. Se conserva la prueba de las cuatro modalidades en los tres motores de navegador.
