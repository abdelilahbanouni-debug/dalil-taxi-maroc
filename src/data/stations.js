import { cityById, cityName, normalizeSearch } from './cities'

// أنواع الخطوط: داخل المدينة، الضواحي، بين المدن
export const TRIP_TYPES = ['local', 'suburb', 'intercity']

export const TRIP_META = {
  local: {
    ar: 'داخل المدينة',
    fr: 'Dans la ville',
    dot: 'bg-[#006233]',
    chip: 'bg-[#006233]/10 text-[#006233] ring-[#006233]/20',
  },
  suburb: {
    ar: 'الضواحي',
    fr: 'Périphérie',
    dot: 'bg-[#1d4e89]',
    chip: 'bg-[#1d4e89]/10 text-[#1d4e89] ring-[#1d4e89]/20',
  },
  intercity: {
    ar: 'بين المدن',
    fr: 'Entre villes',
    dot: 'bg-[#c1272d]',
    chip: 'bg-[#c1272d]/10 text-[#a51c25] ring-[#c1272d]/20',
  },
}

export function typeLabel(type, lang) {
  const meta = TRIP_META[type] || TRIP_META.local
  return lang === 'fr' ? meta.fr : meta.ar
}

/** يدعم البيانات القديمة (type: 'city') */
export function normalizeType(type) {
  if (type === 'city') return 'local'
  return TRIP_TYPES.includes(type) ? type : 'local'
}

/** الوجهات من محطة — كل وجهة، حتى إلا كانت وحدة */
export function linesOf(station) {
  const raw = Array.isArray(station?.lines) ? station.lines : []
  return raw
    .filter((l) => l && typeof l.to === 'string' && l.to.trim())
    .map((l) => {
      const price = Number(l.price)
      const minutes = Number(l.minutes)
      return {
        to: l.to.trim(),
        type: normalizeType(l.type),
        price: Number.isFinite(price) && price > 0 ? price : null,
        minutes: Number.isFinite(minutes) && minutes > 0 ? minutes : null,
        via: typeof l.via === 'string' ? l.via.trim() : '',
      }
    })
}

export function typesOf(station) {
  const seen = new Set(linesOf(station).map((l) => l.type))
  return TRIP_TYPES.filter((t) => seen.has(t))
}

export function destinationsCount(stations) {
  return (stations || []).reduce((total, s) => total + linesOf(s).length, 0)
}

export function priceRangeOf(station) {
  const prices = linesOf(station)
    .map((l) => l.price)
    .filter((n) => Number.isFinite(n))
  if (!prices.length) return null
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function formatRange(range, currency) {
  if (!range) return null
  return range.min === range.max ? `${range.min} ${currency}` : `${range.min}–${range.max} ${currency}`
}

/** مكان المحطة كما كتبو المالك — إلا ما كانش، كنستعملو الاسم + الحي + المدينة */
export function mapsQueryOf(station, lang) {
  if (station?.mapsQuery && String(station.mapsQuery).trim()) return String(station.mapsQuery).trim()
  const city = cityById(station?.cityId)
  return [station?.name, station?.area, cityName(city, lang), 'Maroc'].filter(Boolean).join(', ')
}

export function mapsUrl(station, lang) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQueryOf(station, lang))}`
}

export function directionsUrl(station, lang) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQueryOf(station, lang))}`
}

/** عدد المحطات والوجهات لكل مدينة */
export function countsByCity(stations) {
  const map = new Map()
  for (const station of stations || []) {
    if (!station?.cityId) continue
    const current = map.get(station.cityId) || { stations: 0, destinations: 0 }
    current.stations += 1
    current.destinations += linesOf(station).length
    map.set(station.cityId, current)
  }
  return map
}

export function stationsOfCity(stations, cityId) {
  return (stations || []).filter((s) => s.cityId === cityId)
}

export function stationById(stations, id) {
  return (stations || []).find((s) => s.id === id) || null
}

/** بحث شامل: اسم المحطة، الحي، المدينة، أو أي وجهة */
export function searchStations(stations, query, lang) {
  const q = normalizeSearch(query)
  if (q.length < 2) return []

  const results = []
  for (const station of stations || []) {
    const city = cityById(station.cityId)
    const cityPart = city ? `${city.ar} ${city.fr}` : ''
    const stationBlob = normalizeSearch(`${station.name || ''} ${station.area || ''} ${cityPart}`)
    const stationHit = stationBlob.includes(q)

    if (stationHit) {
      results.push({ station, city, kind: 'station', line: null, score: 2 })
      continue
    }

    const line = linesOf(station).find((l) => normalizeSearch(`${l.to} ${l.via || ''}`).includes(q))
    if (line) results.push({ station, city, kind: 'line', line, score: 1 })
  }

  return results.sort((a, b) => b.score - a.score || String(a.station.name).localeCompare(String(b.station.name)))
}

export function publishedAtLabel(value, lang) {
  if (!value) return ''
  try {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'ar-MA', { year: 'numeric', month: 'short', day: 'numeric' })
  } catch {
    return ''
  }
}
