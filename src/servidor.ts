import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { demo, explore } from "./core.ts";
export const PORT = 14530;
const PAGE = readFileSync(new URL("./pagina.html", import.meta.url), "utf-8");
export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara1453", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/explore") {
      let data = "";
      req.on("data", (c) => (data += c));
      req.on("end", () => {
        try {
          const p = JSON.parse(data || "{}");
          send(200, JSON.stringify(explore(p.planet ?? "uranus", p.date ?? "2026-12-18", Number(p.speed_km_s ?? 17))));
        } catch (e) { send(400, JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1453 at http://127.0.0.1:${PORT}`));
}
