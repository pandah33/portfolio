// Tiny static server for previewing dist/ (no dependencies).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TYPES: Record<string, string> = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml" };
const port = Number(process.env.PORT ?? 4321);
createServer(async (req, res) => {
  const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
  let path = normalize(join("dist", url)).replace(/^(\.\.[/\\])+/, "");
  if (!path.startsWith("dist")) { res.writeHead(400).end(); return; }
  if (url.endsWith("/")) path = join(path, "index.html");
  try {
    const body = await readFile(path);
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": TYPES[".html"] }).end(await readFile("dist/404.html").catch(() => "Not found"));
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
