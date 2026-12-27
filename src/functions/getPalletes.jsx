export default async function getPalletes(keyword) {
  if (typeof keyword !== "string" || keyword.trim() === "") {
    throw new Error("Keyword belum diisi. Silakan buat palet baru.");
  }

  const response = await fetch("/api/palette", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyword: keyword.trim() }),
  });

  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    throw new Error(result?.error || "Gagal membuat palet. Coba lagi sebentar lagi.");
  }

  if (!Array.isArray(result?.palettes)) {
    throw new Error("Format respons palet tidak valid.");
  }

  return result;
}
