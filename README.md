# Basket Zone

**Descripción:** Aprende reglas, medidas y señales de arbitraje de baloncesto con lecciones, exámenes FIBA/NBA y repaso de errores.

Basket Zone es una aplicación educativa en español. La versión 1.0.4 incluye siete lecciones, 72 preguntas de examen y 12 señales visuales de árbitro, con contenidos separados para FIBA y NBA. Permite practicar por tema, consultar estadísticas, repasar errores con repetición espaciada y completar un reto diario de cinco preguntas. El progreso se guarda en el dispositivo.

## Tecnologías

- HTML, CSS y JavaScript en `www/`
- Capacitor 6 para generar la aplicación Android
- GitHub Actions para compilar y publicar el APK de depuración
- Icono vectorial de balón demoníaco para Android y navegador

## Generar y descargar el APK

El workflow de GitHub Actions se ejecuta al subir cambios (`push`) y también puede iniciarse manualmente:

1. Sube el proyecto a un repositorio de GitHub.
2. Abre la pestaña **Actions** y selecciona la ejecución **Build APK**. También puedes iniciarla desde **Run workflow**.
3. Cuando termine la compilación, descarga el artefacto cuyo nombre empieza por **basket-zone-v1.0.4-build-**.
4. Descomprime el archivo descargado para obtener `basket-zone-v1.0.4.apk`.
5. Transfiere el APK al dispositivo Android e instálalo. Es posible que debas autorizar la instalación desde esa fuente.

La compilación de Actions usa Node.js 20 y Java 17. Los exámenes aprueban con 70 % de aciertos. El repaso espaciado programa las preguntas acertadas a 1, 3, 7, 14 y 30 días. El reto diario contiene cinco preguntas fijas para la fecha y el reglamento seleccionados. El APK generado es una compilación de depuración y se publica también como release con una etiqueta que incluye la versión y el número de build. Si Android no permite instalarlo sobre una versión anterior, desinstala la anterior antes; esto puede borrar el progreso guardado en el dispositivo.

## Modificar la aplicación

Edita `www/index.html` y sube los cambios al repositorio. El workflow volverá a compilar el APK automáticamente.

## Configuración de Android

- Nombre de la aplicación: `Basket Zone`
- Identificador: `com.zukopolarx.basketteoria`
- Directorio web de Capacitor: `www`
- Autoría en código: `Elaborado por ZukoPolar`
- Versión: `1.0.4` (la versión Android se toma de `package.json`)
- Copyright visible: `© ZukoPolar.Tech`
- Recursos del icono Android: `android-assets/`; favicon web: `www/favicon.svg`
- Catálogo visual de árbitro: `Señales` en la navegación y preguntas visuales dentro de los exámenes