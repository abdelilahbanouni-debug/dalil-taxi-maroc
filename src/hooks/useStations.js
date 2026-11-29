import { useState, useEffect, useMemo } from "react"
import { linesOf } from "../data/stations"

export function useStations() {
  const [rawStations, setRawStations] = useState([])
  const [rawRoutes, setRawRoutes] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = () => {
    setLoading(true)
    Promise.all([
      fetch("/data/stations.json").then((r) => r.json()).catch(() => []),
      fetch("/data/routes.json").then((r) => r.json()).catch(() => []),
    ]).then(([stList, rtList]) => {
      setRawStations(Array.isArray(stList) ? stList.map((x) => x.data || x) : [])
      setRawRoutes(Array.isArray(rtList) ? rtList.map((x) => x.data || x) : [])
      setLoading(false)
    })
  }

  useEffect(() => {
    loadData()
  }, [])

  const stations = useMemo(() => {
    return rawStations
      .filter((s) => s && s.id && s.cityId && s.name && String(s.name).trim())
      .map((s) => {
        const existingLines = linesOf(s)
        const matchingRoutes = rawRoutes
          .filter((r) => r && (r.stationId === s.id || r.from === s.cityId))
          .map((r) => ({
            to: r.to || "",
            type: s.kind === "local" ? "local" : s.kind === "intercity" ? "intercity" : "suburb",
            price: Number(r.seat || r.price) || null,
            minutes: Number(r.minutes) || null,
            via: r.via || "",
          }))
        const combined = existingLines.length > 0 ? existingLines : matchingRoutes
        return { ...s, lines: combined }
      })
  }, [rawStations, rawRoutes])

  return { stations, loading, error: null, refetch: loadData }
}
