# Basket Teoría

Aplicación educativa en español para aprender reglas y medidas del baloncesto. Incluye un minicurso de seis lecciones y un examen de opción múltiple; guarda el progreso y la mejor puntuación en el dispositivo.

## Tecnologías

- HTML, CSS y JavaScript en `www/`
- Capacitor 6 para generar la aplicación Android
- GitHub Actions para compilar y publicar el APK de depuración

## Generar y descargar el APK

El workflow de GitHub Actions se ejecuta al subir cambios (`push`) y también puede iniciarse manualmente:

1. Sube el proyecto a un repositorio de GitHub.
2. Abre la pestaña **Actions** y selecciona la ejecución **Build APK**. También puedes iniciarla desde **Run workflow**.
3. Cuando termine la compilación, descarga el artefacto **basket-teoria-apk**.
4. Descomprime el archivo descargado para obtener `app-debug.apk`.
5. Transfiere el APK al dispositivo Android e instálalo. Es posible que debas autorizar la instalación desde esa fuente.

La compilación de Actions usa Node.js 20 y Java 17. El APK generado es una compilación de depuración.

## Modificar la aplicación

Edita `www/index.html` y sube los cambios al repositorio. El workflow volverá a compilar el APK automáticamente.

## Configuración de Android

- Nombre de la aplicación: `Basket Teoría`
- Identificador: `com.zukopolarx.basketteoria`
- Directorio web de Capacitor: `www`