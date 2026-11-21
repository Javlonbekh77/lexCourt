/** Fayl mavjudligini tekshiradi (Vite SPA fallback HTML qaytarishini hisobga oladi). */
export async function assetExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok && !(res.headers.get("content-type") ?? "").includes("text/html");
  } catch {
    return false;
  }
}
