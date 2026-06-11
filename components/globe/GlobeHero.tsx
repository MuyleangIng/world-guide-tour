"use client"

import { useEffect, useRef, useState } from "react"
import RotatingEarth from "./RotatingEarth"

export function GlobeHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState(320)

  useEffect(() => {
    if (!containerRef.current) return
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      // Use the smaller dimension so globe always fits, minus padding
      setSize(Math.min(width, height) - 32)
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        background: "#ffffff",
        boxShadow: "0px 20px 60px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(0, 0, 0, 0.05)",
      }}
      className="relative mx-auto flex h-[300px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-3xl sm:h-[360px] md:h-[420px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.18),transparent_58%)]" />
      <div className="relative flex h-full w-full items-center justify-center">
        <RotatingEarth size={size} showControlsHint={false} />
      </div>
    </div>
  )
}