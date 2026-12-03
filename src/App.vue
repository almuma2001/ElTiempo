<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import BuscadorCiudad from './components/BuscadorCiudad.vue'
import CabeceraTiempo from './components/CabeceraTiempo.vue'
import CiudadesGuardadas from './components/CiudadesGuardadas.vue'
import ListaPrevision from './components/ListaPrevision.vue'
import TiempoActual from './components/TiempoActual.vue'
import {
  CIUDADES_RAPIDAS,
  buscarCiudadPorNombre,
  obtenerPrevisionCiudad,
} from './config/tiempoApi'

// Clave para guardar las ciudades favoritas en el navegador (localStorage)
const CLAVE_STORAGE = 'eltiempo_ciudades_guardadas'

/**
 * Lee las ciudades guardadas de localStorage al arrancar la web.
 * Usamos try/catch por si el navegador bloquea el almacenamiento o hay datos corruptos.
 */
function cargarCiudadesGuardadas() {
  try {
    const texto = localStorage.getItem(CLAVE_STORAGE)
    return texto ? JSON.parse(texto) : []
  } catch {
    return []
  }
}

// ---------------- ESTADOS REACTIVOS ----------------
const ciudadActual = ref(null)
const tiempoActual = ref(null)
const previsionDias = ref([])
const cargando = ref(true)
const error = ref('')
const ciudadesGuardadas = ref(cargarCiudadesGuardadas())

// computed calcula automáticamente si la ciudad que estamos viendo está en guardadas
const esCiudadGuardada = computed(() => {
  if (!ciudadActual.value) return false
  return ciudadesGuardadas.value.some((item) => item.id === ciudadActual.value.id)
})

// watch vigila la lista de ciudades guardadas; cuando cambia, la guarda en localStorage
watch(
  ciudadesGuardadas,
  (nuevaLista) => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(nuevaLista))
    } catch {
      // Si el navegador no permite guardar en localStorage, sigue funcionando en memoria
    }
  },
  { deep: true }
)

/**
 * Carga el tiempo actual y la previsión de 7 días para un objeto ciudad que ya tiene coordenadas.
 */
async function cargarPrevision(ciudad) {
  try {
    cargando.value = true
    error.value = ''
    const resultado = await obtenerPrevisionCiudad(ciudad)
    ciudadActual.value = ciudad
    tiempoActual.value = resultado.tiempoActual
    previsionDias.value = resultado.previsionDias
  } catch (err) {
    error.value = err.message || 'Ha ocurrido un error al cargar el tiempo.'
  } finally {
    cargando.value = false
  }
}

/**
 * Busca primero la ciudad por nombre en Open-Meteo y luego carga su previsión.
 */
async function buscarYCargarCiudad(nombreCiudad) {
  try {
    cargando.value = true
    error.value = ''
    const ciudad = await buscarCiudadPorNombre(nombreCiudad)
    await cargarPrevision(ciudad)
  } catch (err) {
    error.value = err.message || 'No se pudo consultar esa ciudad.'
    cargando.value = false
  }
}

/**
 * Añade la ciudad a guardadas si no estaba, o la quita si ya estaba.
 */
function alternarGuardarCiudad(ciudad) {
  const yaExiste = ciudadesGuardadas.value.some((item) => item.id === ciudad.id)

  if (yaExiste) {
    ciudadesGuardadas.value = ciudadesGuardadas.value.filter((item) => item.id !== ciudad.id)
  } else {
    ciudadesGuardadas.value = [ciudad, ...ciudadesGuardadas.value]
  }
}

/**
 * Elimina una ciudad directamente al pulsar la "×" en la lista de guardadas.
 */
function quitarCiudadGuardada(ciudad) {
  ciudadesGuardadas.value = ciudadesGuardadas.value.filter((item) => item.id !== ciudad.id)
}

// onMounted se ejecuta una sola vez al abrir la página (como useEffect(..., []) en React)
onMounted(() => {
  buscarYCargarCiudad('Madrid')
})
</script>

<template>
  <!-- Cabecera fija arriba con el contador de ciudades guardadas -->
  <CabeceraTiempo :total-guardadas="ciudadesGuardadas.length" />

  <main class="contenedor">
    <!-- Buscador con campo controlado, validación y ciudades rápidas -->
    <BuscadorCiudad
      :ciudades-rapidas="CIUDADES_RAPIDAS"
      @buscar="buscarYCargarCiudad"
    />

    <!-- Lista persistente de ciudades guardadas en localStorage -->
    <CiudadesGuardadas
      :ciudades="ciudadesGuardadas"
      :ciudad-activa-id="ciudadActual ? ciudadActual.id : null"
      @seleccionar="cargarPrevision"
      @eliminar="quitarCiudadGuardada"
    />

    <!-- CONTENIDO CONDICIONAL: carga, error o los datos del tiempo -->
    <div v-if="cargando" class="estado-caja">
      <h2>Consultando el tiempo...</h2>
      <p>Conectando con Open-Meteo para traer la previsión actualizada.</p>
    </div>

    <div v-else-if="error" class="estado-caja error">
      <h2>No se pudo cargar la previsión</h2>
      <p>{{ error }}</p>
    </div>

    <div v-else-if="ciudadActual && tiempoActual">
      <TiempoActual
        :ciudad="ciudadActual"
        :tiempo="tiempoActual"
        :es-guardada="esCiudadGuardada"
        @toggle-guardar="alternarGuardarCiudad"
      />

      <ListaPrevision :dias="previsionDias" />
    </div>
  </main>

  <footer class="pie">
    ElTiempo · Datos meteorológicos proporcionados por la API pública de Open-Meteo
  </footer>
</template>
