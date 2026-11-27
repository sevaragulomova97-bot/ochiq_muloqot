#!/usr/bin/env node
/* Mahalliy sinov serveri: `npm start` -> http://localhost:8080
 * Faqat kompyuteringizda sinash uchun. Render'da bu kerak emas —
 * u `public/` papkasini o'zi statik tarzda beradi.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, normalize, extname } from "node:path";

const PUB = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const PORT = Number(process.env.PORT) || 8080;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8",
};

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    // Papkadan tashqariga chiqishni taqiqlaymiz
    const full = join(PUB, normalize(p).replace(/^(\.\.[/\\])+/, ""));
    if (!full.startsWith(PUB)) { res.writeHead(403).end("403"); return; }
    const s = await stat(full);
    if (s.isDirectory()) { res.writeHead(403).end("403"); return; }
    const body = await readFile(full);
    res.writeHead(200, {
      "Content-Type": TYPES[extname(full).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    }).end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 — topilmadi");
  }
}).listen(PORT, () => console.log(`Ochiq Muloqot: http://localhost:${PORT}`));
