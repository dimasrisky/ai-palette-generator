const SYSTEM_PROMPT =
  "You are Colorize AI, a color palette generator. Reply with strict JSON only, no markdown, no explanation."

function normalizeHex(value) {
  if (typeof value !== "string") return null
  let hex = value.trim().replace(/^['"]|['"]$/g, "")
  if (!hex.startsWith("#")) hex = `#${hex}`
  if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
    hex = `#${hex
      .slice(1)
      .split("")
      .map((char) => char + char)
      .join("")}`
  }
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return null
  return hex.toUpperCase()
}

function extractJson(text) {
  if (typeof text !== "string") return null
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf("{")
    const end = cleaned.lastIndexOf("}")
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1))
      } catch {
        return null
      }
    }
    return null
  }
}

function normalizePalettes(parsed) {
  const raw = Array.isArray(parsed?.palettes)
    ? parsed.palettes
    : Array.isArray(parsed)
      ? parsed
      : []
  const seenHex = new Set()
  const palettes = []

  for (const item of raw) {
    const hex = normalizeHex(item?.hex)
    const color = typeof item?.color === "string" ? item.color.trim() : ""
    if (!hex || !color || seenHex.has(hex)) continue
    seenHex.add(hex)
    palettes.push({ color: color.slice(0, 40), hex })
  }

  return palettes.length === 5 ? palettes : null
}

function errorMessageForStatus(status) {
  if (status === 401) return "API key DeepSeek tidak valid. Periksa konfigurasi server."
  if (status === 402) return "Kredit API DeepSeek tidak cukup. Silakan isi ulang saldo DeepSeek Anda."
  if (status === 429) return "Terlalu banyak permintaan. Coba lagi sebentar lagi."
  return "Maaf, Colorize AI sedang tidak bisa membuat palet. Coba lagi sebentar lagi."
}

async function requestPalette(apiKey, keyword) {
  const upstream = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-flash",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Generate a color palette of exactly 5 distinct colors inspired by the keyword "${keyword}". Return JSON in this exact shape: {"palettes":[{"color":"Color name","hex":"#RRGGBB"}]}. Every hex code must be a valid 6-digit hex color and every color must match the keyword.`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 600,
      stream: false,
    }),
  })
  return upstream
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({ error: "Metode tidak didukung." })
  }

  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: "Layanan Colorize AI belum dikonfigurasi di server." })
  }

  const keyword = typeof req.body?.keyword === "string" ? req.body.keyword.trim() : ""
  if (!keyword || keyword.length > 80) {
    return res.status(400).json({ error: "Masukkan keyword antara 1 sampai 80 karakter." })
  }

  let lastStatus = 502

  for (let attempt = 0; attempt < 2; attempt += 1) {
    let upstream
    try {
      upstream = await requestPalette(apiKey, keyword)
    } catch {
      lastStatus = 502
      continue
    }

    if (!upstream.ok) {
      lastStatus = upstream.status
      if (upstream.status === 400 || upstream.status === 422) break
      if (upstream.status !== 500 && upstream.status !== 503) break
      continue
    }

    let data
    try {
      data = await upstream.json()
    } catch {
      lastStatus = 502
      continue
    }

    const parsed = extractJson(data?.choices?.[0]?.message?.content)
    const palettes = normalizePalettes(parsed)
    if (palettes) {
      return res.status(200).json({ palettes })
    }
    lastStatus = 502
  }

  console.error("DeepSeek palette request failed with status", lastStatus)
  const status = lastStatus === 402 ? 402 : lastStatus === 429 ? 429 : 502
  const error =
    lastStatus === 401
      ? errorMessageForStatus(401)
      : lastStatus === 402
        ? errorMessageForStatus(402)
        : lastStatus === 429
          ? errorMessageForStatus(429)
          : "Maaf, Colorize AI sedang tidak bisa membuat palet. Coba lagi sebentar lagi."
  return res.status(status).json({ error })
}
