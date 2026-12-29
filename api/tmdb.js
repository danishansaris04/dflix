// Vercel Function: TMDB key sirf server par (repo Private rakho)
export default async function handler(req, res) {
  const path = String(req.query.path || "");
  if (req.method !== "GET" || !/^\/3\/(trending|discover|search|movie|tv)\//.test(path))
    return res.status(400).json({});
  const u = new URL("https://api.themoviedb.org" + path);
  if (u.hostname !== "api.themoviedb.org") return res.status(400).json({});
  u.searchParams.set("api_key", process.env.TMDB_KEY || "16b0f944d64a43298cf3ce5fc5852ffb");
  const r = await fetch(u);
  res.status(r.status).setHeader("content-type", "application/json");
  res.send(await r.text());
}
