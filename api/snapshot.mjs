export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }
  const rawUrl = (process.env.PUBLIC_SNAPSHOT_BLOB_URL || "").trim();
  if (!rawUrl) {
    res.setHeader("Cache-Control", "no-store");
    res.status(404).json({ error: "snapshot_unavailable" });
    return;
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    res.status(500).json({ error: "invalid_snapshot_url" });
    return;
  }
  if (
    parsed.protocol !== "https:" ||
    !parsed.hostname.endsWith(".public.blob.vercel-storage.com")
  ) {
    res.status(500).json({ error: "disallowed_snapshot_host" });
    return;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const upstream = await fetch(parsed.href, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!upstream.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(502).json({ error: "upstream_error" });
      return;
    }
    const text = await upstream.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
    res.status(200).send(text);
  } catch {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "upstream_timeout" });
  } finally {
    clearTimeout(timer);
  }
}
