"use client"

export function GridOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(to right, currentColor 1px, transparent 1px),
          linear-gradient(to bottom, currentColor 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    />
  )
}

