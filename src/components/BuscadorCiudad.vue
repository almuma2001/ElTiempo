<script setup>
import { ref } from 'vue'

/**
 * COMPONENTE: BuscadorCiudad
 * Formulario con campo controlado (v-model) y validación antes de buscar.
 * Incluye también botones rápidos de ciudades españolas.
 */

// Datos de padre a hijo: lista de nombres rápidos para probar con un clic
defineProps({
  ciudadesRapidas: {
    type: Array,
    required: true,
  },
})

// Aviso de hijo a padre: declaramos el evento "buscar" para avisar a App.vue
const emit = defineEmits(['buscar'])

// ref() crea variables reactivas (como useState en React)
const texto = ref('')
const errorValidacion = ref('')

// Si había un mensaje de error rojo y el usuario empieza a escribir, lo quitamos
function alEscribir() {
  if (errorValidacion.value) {
    errorValidacion.value = ''
  }
}

// Se ejecuta al pulsar "Consultar" o Enter (el .prevent del HTML evita recargar la página)
function manejarEnvio() {
  const textoLimpio = texto.value.trim()

  // VALIDACIÓN 1: No dejar buscar si la caja está vacía
  if (textoLimpio === '') {
    errorValidacion.value = 'Escribe el nombre de una ciudad antes de buscar.'
    return
  }

  // VALIDACIÓN 2: Pedir al menos 2 letras para evitar búsquedas sin sentido
  if (textoLimpio.length < 2) {
    errorValidacion.value = 'Escribe al menos 2 letras para buscar una ciudad.'
    return
  }

  // Si todo es válido, limpiamos errores y avisamos al padre con el nombre de la ciudad
  errorValidacion.value = ''
  emit('buscar', textoLimpio)
}

// Permite buscar directamente al hacer clic en uno de los botones rápidos
function seleccionarRapida(nombre) {
  texto.value = nombre
  errorValidacion.value = ''
  emit('buscar', nombre)
}
</script>

<template>
  <section class="buscador-caja">
    <h1 class="buscador-titulo">Consulta el tiempo en cualquier ciudad</h1>
    <p class="buscador-subtitulo">
      Escribe una ciudad para ver la temperatura actual y la previsión de los próximos 7 días.
    </p>

    <!-- @submit.prevent equivale a onSubmit + evento.preventDefault() en React -->
    <form class="buscador-formulario" @submit.prevent="manejarEnvio" novalidate>
      <!-- v-model conecta el input en doble dirección con la variable reactiva "texto" -->
      <input
        v-model="texto"
        type="text"
        class="buscador-input"
        :class="{ 'con-error': errorValidacion }"
        placeholder="Ej: Sevilla, Madrid, Londres, Tokio..."
        aria-label="Buscar ciudad"
        @input="alEscribir"
      />

      <button type="submit" class="boton-buscar">Consultar</button>
    </form>

    <!-- Contenido condicional: solo aparece si falla la validación del formulario -->
    <p v-if="errorValidacion" class="mensaje-validacion" role="alert">
      {{ errorValidacion }}
    </p>

    <div class="ciudades-rapidas">
      <span class="rapidas-etiqueta">Búsqueda rápida:</span>
      <!-- v-for recorre un array y necesita :key única, igual que .map() en React -->
      <button
        v-for="nombre in ciudadesRapidas"
        :key="nombre"
        type="button"
        class="chip-ciudad"
        @click="seleccionarRapida(nombre)"
      >
        {{ nombre }}
      </button>
    </div>
  </section>
</template>
