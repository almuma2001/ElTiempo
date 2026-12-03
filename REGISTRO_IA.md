# Registro de uso de IA - ElTiempo (Vue 3)

Este documento resume cómo hemos utilizado la inteligencia artificial para aprender **Vue 3** por nuestra cuenta y construir la web **ElTiempo**.

---

## 1. Herramienta utilizada
- **Google Gemini:** usada como tutor para aprender la sintaxis de Vue 3 (`<script setup>`) sin haberla visto previamente en clase, guiarnos en el desarrollo de la aplicación y añadir comentarios claros con los que estudiar el código.

---

## 2. Para qué la hemos usado
En general, fuimos consultando a Gemini para entender y construir **cada función y apartado que necesitábamos crear** en la web:
- **Estructura de componentes en Vue (`.vue`):** entender cómo se dividen `<script setup>`, `<template>` y `<style>` en archivos `.vue` (`CabeceraTiempo`, `BuscadorCiudad`, `CiudadesGuardadas`, `TiempoActual`, `ListaPrevision`, `TarjetaDia`) y cómo se comunican con `defineProps` y `defineEmits`.
- **Reactividad y ciclo de vida:** comprender cómo sustituir los hooks de React por los de Vue (`ref` para el estado, `computed` para valores derivados, `watch` para guardar cambios y `onMounted` para cargar la ciudad inicial al entrar).
- **Conexión con la API del tiempo:** implementar las peticiones `fetch` en dos pasos (buscar coordenadas por nombre de ciudad y luego obtener el tiempo actual y la previsión de 7 días), además de traducir los códigos WMO del cielo a iconos y texto en español.
- **Formulario controlado y validación:** usar `v-model` y `@submit.prevent` para validar que el nombre de la ciudad no esté vacío ni tenga menos de 2 letras.
- **Listas y contenido condicional:** aplicar `v-for` con `:key` única en la previsión semanal, en las ciudades rápidas y en las guardadas, junto con `v-if` / `v-else-if` / `v-else` para carga, errores y listas vacías.
- **Persistencia en `localStorage` y guía de estudio:** guardar las ciudades favoritas en el navegador y generar comentarios claros para defender el código en clase.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo
- **Cambio de API (AEMET → Open-Meteo):** inicialmente probamos con la API de AEMET, pero presentaba bloqueos de CORS al llamarla directamente desde el navegador y requería gestionar códigos INE de municipios y doble codificación de tildes. Decidimos cambiar a **Open-Meteo**, que permite CORS directo desde frontend, no necesita API Key y devuelve el JSON en UTF-8 limpio.
- **Desfase de fechas en la previsión diaria:** al convertir fechas tipo `"2026-12-03"` con `new Date()`, el cambio horario podía restar un día. Lo corregimos añadiendo `T12:00:00` al construir la fecha.
- **Separación de arrays paralelos de la API:** Open-Meteo devuelve `daily.time`, `daily.temperature_2m_max`, etc. en arrays separados. Los transformamos en `tiempoApi.js` a un único array de objetos para poder recorrerlos limpiamente en `ListaPrevision.vue` con `v-for` y `:key="dia.fecha"`.
- **Orden de carga en `buscarYCargarCiudad`:** al buscar una ciudad inexistente, había que asegurarse de apagar el estado `cargando` dentro del `catch` (ya que cuando el error ocurría en el primer paso de geocodificación no llegaba al `finally` de `cargarPrevision`).
