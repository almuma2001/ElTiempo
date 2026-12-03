<script setup>
/**
 * COMPONENTE: TiempoActual
 * Muestra la tarjeta principal con el tiempo que hace ahora mismo en la ciudad elegida.
 */

// Guardamos el resultado de defineProps en "props" para poder usarlo dentro del script si hace falta
const props = defineProps({
  ciudad: {
    type: Object,
    required: true,
  },
  tiempo: {
    type: Object,
    required: true,
  },
  esGuardada: {
    type: Boolean,
    required: true,
  },
})

// Aviso de hijo a padre: cuando se pulsa el botón de guardar/quitar ciudad
const emit = defineEmits(['toggle-guardar'])

function pulsarGuardar() {
  emit('toggle-guardar', props.ciudad)
}
</script>

<template>
  <section class="actual-tarjeta">
    <div class="actual-cabecera">
      <div>
        <h2 class="actual-ciudad">{{ ciudad.nombre }}</h2>
        <p class="actual-lugar">
          {{ ciudad.region ? `${ciudad.region}, ` : '' }}{{ ciudad.pais }}
        </p>
      </div>

      <!-- El botón cambia de estilo y texto según si la ciudad ya está guardada -->
      <button
        type="button"
        class="boton-guardar"
        :class="{ guardada: esGuardada }"
        @click="pulsarGuardar"
      >
        {{ esGuardada ? '★ Guardada' : '☆ Guardar ciudad' }}
      </button>
    </div>

    <div class="actual-principal">
      <div class="actual-temperatura-bloque">
        <span class="actual-icono" aria-hidden="true">{{ tiempo.icono }}</span>
        <div>
          <p class="actual-grados">{{ tiempo.temperatura }}°C</p>
          <p class="actual-estado">{{ tiempo.descripcion }}</p>
        </div>
      </div>

      <div class="actual-detalles">
        <div class="detalle-dato">
          <span class="detalle-etiqueta">Sensación</span>
          <span class="detalle-valor">{{ tiempo.sensacion }}°C</span>
        </div>
        <div class="detalle-dato">
          <span class="detalle-etiqueta">Humedad</span>
          <span class="detalle-valor">{{ tiempo.humedad }}%</span>
        </div>
        <div class="detalle-dato">
          <span class="detalle-etiqueta">Viento</span>
          <span class="detalle-valor">{{ tiempo.viento }} km/h</span>
        </div>
      </div>
    </div>
  </section>
</template>
