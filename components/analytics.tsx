"use client"

import { useEffect } from "react"
import { loadGA4, loadGTM, loadMetaPixel, loadTikTokPixel } from "@/lib/analytics"

export function Analytics() {
  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID
    const gtmId = process.env.NEXT_PUBLIC_GTM_ID
    const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID
    const tiktokPixelId = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID

    if (gtmId) {
      loadGTM(gtmId)
    } else if (gaId) {
      loadGA4(gaId)
    }

    if (metaPixelId) {
      loadMetaPixel(metaPixelId)
    }

    if (tiktokPixelId) {
      loadTikTokPixel(tiktokPixelId)
    }
  }, [])

  return null
}

