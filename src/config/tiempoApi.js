// ============================================================================
// CONEXIÓN CON LA API PÚBLICA DE OPEN-METEO
// ============================================================================
// Open-Meteo es gratuita, no necesita API Key y funciona directo en el navegador.
// Se divide en dos pasos muy fáciles:
// 1) Geocoding: pasamos el nombre de una ciudad ("Sevilla") y nos da sus coordenadas.
// 2) Forecast: con esas coordenadas (latitud y longitud) nos da el tiempo y la previsión.

const URL_GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search'
const URL_FORECAST = 'https://api.open-meteo.com/v1/forecast'

// Lista de ciudades rápidas de España para probar con un clic
export const CIUDADES_RAPIDAS = [
  'Madrid',
  'Sevilla',
  'Barcelona',
  'Valencia',
  'Málaga',
  'Bilbao',
]

/**
 * Traduce el código numérico de tiempo (estándar WMO de Open-Meteo)
 * a un icono y un texto sencillo en español.
 */
export function interpretarCodigoTiempo(codigo) {
  const mapaCodigos = {
    0: { icono: '☀️', texto: 'Despejado' },
    1: { icono: '🌤️', texto: 'Mayormente despejado' },
    2: { icono: '⛅', texto: 'Parcialmente nublado' },
    3: { icono: '☁️', texto: 'Nublado' },
    45: { icono: '🌫️', texto: 'Niebla' },
    48: { icono: '🌫️', texto: 'Niebla helada' },
    51: { icono: '🌦️', texto: 'Llovizna débil' },
    53: { icono: '🌦️', texto: 'Llovizna moderada' },
    55: { icono: '🌧️', texto: 'Llovizna intensa' },
    61: { icono: '🌧️', texto: 'Lluvia débil' },
    63: { icono: '🌧️', texto: 'Lluvia moderada' },
    65: { icono: '🌧️', texto: 'Lluvia fuerte' },
    71: { icono: '❄️', texto: 'Nieve débil' },
    73: { icono: '❄️', texto: 'Nieve moderada' },
    75: { icono: '❄️', texto: 'Nieve intensa' },
    80: { icono: '🌦️', texto: 'Chubascos débiles' },
    81: { icono: '🌧️', texto: 'Chubascos moderados' },
    82: { icono: '⛈️', texto: 'Chubascos fuertes' },
    95: { icono: '⛈️', texto: 'Tormenta' },
    96: { icono: '⛈️', texto: 'Tormenta con granizo' },
    99: { icono: '⛈️', texto: 'Tormenta fuerte' },
  }

  return mapaCodigos[codigo] || { icono: '🌡️', texto: 'Variable' }
}

/**
 * Convierte una fecha "2026-12-03" en un texto corto legible ("Hoy", "Mañana" o "vie, 5 dic").
 */
function formatearFechaDia(fechaTexto, indice) {
  if (indice === 0) return 'Hoy'
  if (indice === 1) return 'Mañana'

  // Añadimos T12:00:00 para evitar que el cambio de zona horaria reste un día
  const fecha = new Date(`${fechaTexto}T12:00:00`)
  return fecha.toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

/**
 * Paso 1: Busca una ciudad por su nombre y devuelve su posición geográfica.
 */
export async function buscarCiudadPorNombre(nombreCiudad) {
  const textoSeguro = encodeURIComponent(nombreCiudad.trim())
  const url = `${URL_GEOCODING}?name=${textoSeguro}&count=1&language=es&format=json`

  const respuesta = await fetch(url)
  if (!respuesta.ok) {
    throw new Error('No se pudo conectar con el buscador de ciudades.')
  }

  const datos = await respuesta.json()

  // Si no hay resultados, avisamos con un mensaje claro
  if (!datos.results || datos.results.length === 0) {
    throw new Error(`No hemos encontrado ninguna ciudad llamada "${nombreCiudad}".`)
  }

  const lugar = datos.results[0]
  return {
    id: lugar.id,
    nombre: lugar.name,
    region: lugar.admin1 || '',
    pais: lugar.country || '',
    latitud: lugar.latitude,
    longitud: lugar.longitude,
  }
}

/**
 * Paso 2: Pide el tiempo actual y la previsión de 7 días usando latitud y longitud.
 */
export async function obtenerPrevisionCiudad(ciudad) {
  const parametros = new URLSearchParams({
    latitude: ciudad.latitud,
    longitude: ciudad.longitud,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  })

  const respuesta = await fetch(`${URL_FORECAST}?${parametros.toString()}`)
  if (!respuesta.ok) {
    throw new Error('No se pudo obtener la previsión del tiempo en este momento.')
  }

  const datos = await respuesta.json()
  const estadoActual = interpretarCodigoTiempo(datos.current.weather_code)

  // Dejamos preparado un objeto limpio para el componente TiempoActual
  const tiempoActual = {
    temperatura: Math.round(datos.current.temperature_2m),
    sensacion: Math.round(datos.current.apparent_temperature),
    humedad: datos.current.relative_humidity_2m,
    viento: Math.round(datos.current.wind_speed_10m),
    icono: estadoActual.icono,
    descripcion: estadoActual.texto,
  }

  // Transformamos los arrays paralelos de Open-Meteo en una lista fácil de recorrer con v-for
  const previsionDias = datos.daily.time.map((fecha, indice) => {
    const infoCielo = interpretarCodigoTiempo(datos.daily.weather_code[indice])

    return {
      fecha,
      etiquetaDia: formatearFechaDia(fecha, indice),
      icono: infoCielo.icono,
      descripcion: infoCielo.texto,
      max: Math.round(datos.daily.temperature_2m_max[indice]),
      min: Math.round(datos.daily.temperature_2m_min[indice]),
      lluvia: datos.daily.precipitation_probability_max?.[indice] ?? 0,
    }
  })

  return {
    tiempoActual,
    previsionDias,
  }
}
