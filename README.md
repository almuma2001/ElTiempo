# ElTiempo - Previsión Meteorológica (Vue 3)

Proyecto desarrollado para la asignatura **Desarrollo Web en Entorno Cliente (2.º DAW)** dentro de la práctica *"Una web, tres frameworks"*.

## 🌐 Web publicada

**https://el-tiempo-chi.vercel.app**

Desplegada en Vercel: se actualiza automáticamente con cada `git push` a `main`.

## Autores
- **Álvaro Muñoz Martínez**
- **Juan Diego Borrego Ramos**

## Tema y qué hace la web
**ElTiempo** es una aplicación web de consulta meteorológica conectada a la API pública de **Open-Meteo**.

Funcionalidades principales:
- Muestra el tiempo actual (temperatura, sensación térmica, humedad, viento y estado del cielo) al entrar en la web (por defecto carga Madrid).
- Permite buscar cualquier ciudad mediante un formulario controlado (`v-model`) con validación (avisa si está vacío o tiene menos de 2 letras) y botones rápidos de ciudades de España.
- Muestra la previsión diaria de los próximos **7 días** con temperaturas máxima/mínima y probabilidad de lluvia.
- Permite guardar y eliminar **ciudades favoritas** con persistencia en `localStorage` y un contador en vivo en la cabecera.
- Diseño claro propio tipo cielo azul adaptado tanto a ordenador como a móvil.

## Cómo arrancarla en local

1. Clona el repositorio y entra en la carpeta del proyecto:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd ElTiempo
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre en el navegador la dirección que te indique la terminal (normalmente `http://localhost:5173`).

## Captura de pantalla

![Captura de ElTiempo](./captura.png)
