"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"

interface RotatingEarthProps {
  size?: number
  showControlsHint?: boolean
  className?: string
}

export default function RotatingEarth({
  size = 420,
  showControlsHint = true,
  className = "",
}: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const W = size
    const H = size
    const dpr = window.devicePixelRatio || 1
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = `${W}px`
    canvas.style.height = `${H}px`
    ctx.scale(dpr, dpr)

    const BASE_R = W / 2.1
    let currentR = BASE_R

    const proj = d3
      .geoOrthographic()
      .scale(currentR)
      .translate([W / 2, H / 2])
      .clipAngle(90)

    const path = d3.geoPath().projection(proj).context(ctx)

    let landFeatures: any = null
    let countryFeatures: any = null
    // Ocean dots: pre-generated on a sphere grid, skip land points
    const oceanDots: [number, number][] = []
    const rotation: [number, number, number] = [0, -20, 0]
    let autoRotate = true
    let drag: { x: number; y: number; rot: [number, number, number] } | null = null

    // Front-face dot-product visibility
    function isVisible(lng: number, lat: number): boolean {
      const r = proj.rotate()
      const lon0 = (-r[0] * Math.PI) / 180
      const lat0 = (-r[1] * Math.PI) / 180
      const lngR = (lng * Math.PI) / 180
      const latR = (lat * Math.PI) / 180
      return (
        Math.sin(lat0) * Math.sin(latR) +
          Math.cos(lat0) * Math.cos(latR) * Math.cos(lngR - lon0) >
        0.05
      )
    }

    // Point-in-polygon (ray casting)
    function pointInRing(pt: [number, number], ring: number[][]): boolean {
      const [x, y] = pt
      let inside = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i]
        const [xj, yj] = ring[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
          inside = !inside
      }
      return inside
    }

    function inFeature(pt: [number, number], feat: any): boolean {
      const g = feat.geometry
      if (!g) return false
      const polys: number[][][][] =
        g.type === "Polygon" ? [g.coordinates] : g.coordinates
      for (const poly of polys) {
        if (!pointInRing(pt, poly[0])) continue
        let hole = false
        for (let i = 1; i < poly.length; i++) {
          if (pointInRing(pt, poly[i])) { hole = true; break }
        }
        if (!hole) return true
      }
      return false
    }

    function isOnLand(pt: [number, number], features: any[]): boolean {
      for (const feat of features) {
        if (inFeature(pt, feat)) return true
      }
      return false
    }

    // Get country centroid for label
    function getCentroid(feat: any): [number, number] | null {
      try {
        const c = d3.geoCentroid(feat)
        if (isNaN(c[0]) || isNaN(c[1])) return null
        return c
      } catch {
        return null
      }
    }

    function render() {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)
      const r = proj.scale()
      const sf = r / BASE_R

      // Ocean background (globe sphere)
      ctx.beginPath()
      ctx.arc(W / 2, H / 2, r, 0, 2 * Math.PI)
      ctx.fillStyle = "#060606"
      ctx.fill()

      if (!landFeatures || !countryFeatures) return

      // Graticule — manual lines to avoid pole singularity spiral
      ctx.strokeStyle = "rgba(255,255,255,0.07)"
      ctx.lineWidth = 0.5 * sf
      // Latitude lines (stop at ±75 to avoid pole artifacts)
      for (let lat = -75; lat <= 75; lat += 15) {
        ctx.beginPath()
        path({ type: "LineString", coordinates: Array.from({ length: 73 }, (_, i) => [-180 + i * 5, lat]) } as any)
        ctx.stroke()
      }
      // Longitude lines
      for (let lng = -180; lng < 180; lng += 15) {
        ctx.beginPath()
        path({ type: "LineString", coordinates: Array.from({ length: 31 }, (_, i) => [lng, -75 + i * 5]) } as any)
        ctx.stroke()
      }

      // Land fill
      ctx.beginPath()
      landFeatures.features.forEach((f: any) => path(f))
      ctx.fillStyle = "#0a0a0a"
      ctx.fill()

      // Land outline
      ctx.beginPath()
      landFeatures.features.forEach((f: any) => path(f))
      ctx.strokeStyle = "rgba(255,255,255,0.3)"
      ctx.lineWidth = 0.6 * sf
      ctx.stroke()

      // Ocean dots
      ctx.fillStyle = "rgba(180,180,180,0.55)"
      oceanDots.forEach(([lng, lat]) => {
        if (!isVisible(lng, lat)) return
        const p = proj([lng, lat])
        if (!p) return
        ctx.beginPath()
        ctx.arc(p[0], p[1], 1.1 * sf, 0, 2 * Math.PI)
        ctx.fill()
      })

      // Country name labels
      const r2 = proj.rotate()
      const lon0 = -r2[0]
      const lat0 = -r2[1]

      countryFeatures.features.forEach((feat: any) => {
        const name: string =
          feat.properties?.NAME ||
          feat.properties?.name ||
          feat.properties?.ADMIN ||
          ""
        if (!name) return
        const centroid = getCentroid(feat)
        if (!centroid) return
        const [lng, lat] = centroid

        // Visibility check for label
        const dlon = ((lng - lon0 + 540) % 360) - 180
        const dlat = lat - lat0
        if (Math.abs(dlon) > 85 || Math.abs(dlat) > 85) return
        const dot =
          Math.sin((lat0 * Math.PI) / 180) * Math.sin((lat * Math.PI) / 180) +
          Math.cos((lat0 * Math.PI) / 180) *
            Math.cos((lat * Math.PI) / 180) *
            Math.cos((dlon * Math.PI) / 180)
        if (dot < 0.15) return

        const p = proj([lng, lat])
        if (!p) return

        const fontSize = Math.max(6, Math.min(10, 8 * sf))
        ctx.font = `${fontSize}px sans-serif`
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"

        // Shadow for readability
        ctx.fillStyle = "rgba(0,0,0,0.7)"
        ctx.fillText(name, p[0] + 0.5, p[1] + 0.5)
        ctx.fillStyle = "rgba(255,255,255,0.85)"
        ctx.fillText(name, p[0], p[1])
      })

      // Globe border
      ctx.beginPath()
      ctx.arc(W / 2, H / 2, r, 0, 2 * Math.PI)
      ctx.strokeStyle = "rgba(255,255,255,0.12)"
      ctx.lineWidth = 1.5 * sf
      ctx.stroke()
    }

    async function load() {
      try {
        const [landRes, countryRes] = await Promise.all([
          fetch(
            "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"
          ),
          fetch(
            "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson"
          ),
        ])
        if (!landRes.ok || !countryRes.ok) throw new Error("Network error")

        landFeatures = await landRes.json()
        countryFeatures = await countryRes.json()

        // Generate ocean dots (skip land)
        const step = 2.5
        for (let lng = -180; lng <= 180; lng += step) {
          for (let lat = -90; lat <= 90; lat += step) {
            // Skip Antarctica mess below -80
            if (lat < -80) continue
            if (!isOnLand([lng, lat], landFeatures.features)) {
              oceanDots.push([lng, lat])
            }
          }
        }

        render()
      } catch {
        setError("Failed to load map data")
      }
    }

    load()

    const timer = d3.timer(() => {
      if (!autoRotate) return
      rotation[0] += 0.2
      proj.rotate(rotation)
      render()
    })

    function onMouseDown(e: MouseEvent) {
      autoRotate = false
      canvas?.style && (canvas.style.cursor = "grabbing")
      drag = { x: e.clientX, y: e.clientY, rot: [...rotation] as [number, number, number] }
    }
    function onMouseMove(e: MouseEvent) {
      if (!drag) return
      rotation[0] = drag.rot[0] + (e.clientX - drag.x) * 0.4
      rotation[1] = Math.max(-90, Math.min(90, drag.rot[1] - (e.clientY - drag.y) * 0.4))
      proj.rotate(rotation)
      render()
    }
    function onMouseUp() {
      if (!drag) return
      drag = null
      canvas?.style && (canvas.style.cursor = "grab")
      setTimeout(() => { autoRotate = true }, 800)
    }
    function onTouchStart(e: TouchEvent) {
      if (e.touches.length !== 1) return
      autoRotate = false
      const t = e.touches[0]
      drag = { x: t.clientX, y: t.clientY, rot: [...rotation] as [number, number, number] }
    }
    function onTouchMove(e: TouchEvent) {
      if (!drag || e.touches.length !== 1) return
      const t = e.touches[0]
      rotation[0] = drag.rot[0] + (t.clientX - drag.x) * 0.4
      rotation[1] = Math.max(-90, Math.min(90, drag.rot[1] - (t.clientY - drag.y) * 0.4))
      proj.rotate(rotation)
      render()
    }
    function onTouchEnd() {
      drag = null
      setTimeout(() => { autoRotate = true }, 800)
    }
    function onWheel(e: WheelEvent) {
      e.preventDefault()
      currentR = Math.max(BASE_R * 0.5, Math.min(BASE_R * 2.5, proj.scale() * (e.deltaY > 0 ? 0.92 : 1.08)))
      proj.scale(currentR)
      render()
    }

    canvas?.addEventListener("mousedown", onMouseDown)
    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
    canvas?.addEventListener("touchstart", onTouchStart, { passive: true })
    document.addEventListener("touchmove", onTouchMove, { passive: true })
    document.addEventListener("touchend", onTouchEnd)
    canvas?.addEventListener("wheel", onWheel, { passive: false })

    return () => {
      timer.stop()
      canvas?.removeEventListener("mousedown", onMouseDown)
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
      canvas?.removeEventListener("touchstart", onTouchStart)
      document.removeEventListener("touchmove", onTouchMove)
      document.removeEventListener("touchend", onTouchEnd)
      canvas?.removeEventListener("wheel", onWheel)
    }
  }, [size])

  if (error) {
    return (
      <div className={`flex items-center justify-center rounded-2xl p-8 bg-neutral-950 ${className}`}>
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className={`relative inline-block ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ cursor: "grab", display: "block" }}
      />
      {showControlsHint && (
        <div className="absolute bottom-3 left-3 text-xs text-neutral-500 bg-neutral-900 px-2 py-1 rounded-md">
          Drag · Scroll to zoom
        </div>
      )}
    </div>
  )
}