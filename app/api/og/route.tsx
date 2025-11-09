import { ImageResponse } from "@vercel/og"
import { NextRequest } from "next/server"

export const runtime = "edge"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const title = searchParams.get("title") || "Manu Díaz"
  const subtitle = searchParams.get("subtitle") || "Carrera Cloud y $$ desde Argentina"

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          backgroundImage: "linear-gradient(to bottom, #f9fafb, #fff)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px",
            maxWidth: "1200px",
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 24,
              color: "#111827",
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 32,
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

