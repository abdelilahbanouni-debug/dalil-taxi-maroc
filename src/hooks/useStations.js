import { useMemo } from 'react'
import { useLiveShared } from '../lib/useLive'
import { linesOf } from '../data/stations'

/**
 * المحطات المنشورة فالدليل. كتجيب غير المحطات اللي عندها مدينة واسم —
 * والباقي كيتجاهل باش الدليل ما يعرضش شي حاجة ناقصة.
 */
export function useStations() {
  const { data, loading, error, refetch } = useLiveShared('stations', { order: 'name' })

  const stations = useMemo(() => {
    const rows = Array.isArray(data) ? data : []
    return rows
      .filter((s) => s && s.id && s.cityId && s.name && String(s.name).trim())
      .map((s) => ({ ...s, lines: linesOf(s) }))
  }, [data])

  return { stations, loading, error, refetch }
}
