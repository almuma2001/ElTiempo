<script setup>
/**
 * COMPONENTE: CabeceraTiempo
 * Muestra la barra superior con el nombre de la web y el contador de ciudades guardadas.
 *
 * defineProps declara los datos que llegan desde el componente padre (App.vue).
 */
defineProps({
  totalGuardadas: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <header class="cabecera">
    <div class="cabecera-contenido">
      <div class="marca">
        <span aria-hidden="true">🌤️</span>
        <span class="marca-nombre">El<span>Tiempo</span></span>
      </div>

      <!-- Este contador cambia en directo cuando el usuario guarda o quita una ciudad -->
      <div class="contador-guardadas">
        <span>Ciudades guardadas</span>
        <span class="contador-numero">{{ totalGuardadas }}</span>
      </div>
    </div>
  </header>
</template>
