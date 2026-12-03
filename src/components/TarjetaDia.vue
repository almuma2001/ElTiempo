<script setup>
/**
 * COMPONENTE: TarjetaDia
 * Representa la ficha de un solo día dentro de la previsión de la semana.
 * Recibe el objeto "dia" por props desde ListaPrevision.vue.
 */
defineProps({
  dia: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="tarjeta-dia">
    <p class="dia-nombre">{{ dia.etiquetaDia }}</p>
    <span class="dia-icono" aria-hidden="true">{{ dia.icono }}</span>
    <p class="dia-descripcion">{{ dia.descripcion }}</p>

    <div class="dia-temperaturas">
      <span class="temp-max">{{ dia.max }}°</span>
      <span class="temp-min">{{ dia.min }}°</span>
    </div>

    <span class="dia-lluvia">💧 {{ dia.lluvia }}%</span>
  </article>
</template>
