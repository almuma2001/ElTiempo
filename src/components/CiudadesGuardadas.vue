<script setup>
/**
 * COMPONENTE: CiudadesGuardadas
 * Muestra las ciudades favoritas guardadas en localStorage y permite cargarlas o borrarlas.
 */

// Datos de padre a hijo: lista de ciudades guardadas y cuál está seleccionada ahora
defineProps({
  ciudades: {
    type: Array,
    required: true,
  },
  ciudadActivaId: {
    type: Number,
    default: null,
  },
})

// Avisos de hijo a padre: seleccionar una ciudad o eliminarla de guardadas
const emit = defineEmits(['seleccionar', 'eliminar'])
</script>

<template>
  <section class="guardadas-caja">
    <h2 class="guardadas-titulo">
      <span class="guardadas-estrella" aria-hidden="true">★</span> Tus ciudades guardadas
    </h2>

    <!-- Contenido condicional: si no hay ciudades guardadas mostramos un texto informativo -->
    <p v-if="ciudades.length === 0" class="guardadas-vacio">
      Todavía no has guardado ninguna ciudad. Pulsa &quot;☆ Guardar ciudad&quot; en el panel
      del tiempo para tenerla siempre a mano.
    </p>

    <!-- Si hay ciudades, las pintamos recorriendo el array con v-for y su :key única -->
    <div v-else class="guardadas-lista">
      <div
        v-for="ciudad in ciudades"
        :key="ciudad.id"
        class="guardada-item"
        :class="{ activa: ciudad.id === ciudadActivaId }"
      >
        <button
          type="button"
          class="guardada-nombre"
          @click="emit('seleccionar', ciudad)"
        >
          {{ ciudad.nombre }}
        </button>
        <button
          type="button"
          class="guardada-borrar"
          :aria-label="`Quitar ${ciudad.nombre} de guardadas`"
          @click="emit('eliminar', ciudad)"
        >
          ×
        </button>
      </div>
    </div>
  </section>
</template>
