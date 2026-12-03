<script setup>
import TarjetaDia from './TarjetaDia.vue'

/**
 * COMPONENTE: ListaPrevision
 * Recibe un array con la previsión de los próximos 7 días y dibuja una TarjetaDia por cada uno.
 */
defineProps({
  dias: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section aria-label="Previsión semanal">
    <h2 class="prevision-titulo">Previsión para los próximos 7 días</h2>

    <div class="prevision-rejilla">
      <!-- Recorremos el array de días con v-for y pasamos cada objeto "dia" al hijo TarjetaDia.
           Usamos :key="dia.fecha" (clave única) para que Vue identifique cada tarjeta sin avisos. -->
      <TarjetaDia v-for="dia in dias" :key="dia.fecha" :dia="dia" />
    </div>
  </section>
</template>
