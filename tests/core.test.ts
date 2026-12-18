import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { explore, demo, graficoSvg, PLANETS } from "../src/core.ts";
import { makeServer } from "../src/servidor.ts";

test("uranus demo sane", () => {
  const r = demo();
  assert.equal(r.planet, "uranus");
  assert.ok(r.angular_diameter_arcsec > 3 && r.angular_diameter_arcsec < 4.5);
  assert.ok(r.travel_years > 4 && r.travel_years < 7);
  assert.equal(r.tilt_deg, 97.77);
});
test("neptune farther, fainter, slower", () => {
  const u = explore("uranus", "2026-12-18", 17);
  const ne = explore("neptune", "2026-12-18", 17);
  assert.ok(ne.distance_au > u.distance_au && ne.magnitude > u.magnitude);
  assert.ok(ne.travel_years > u.travel_years && ne.period_years > u.period_years);
  assert.equal(PLANETS.neptune.moons, 16);
  assert.throws(() => explore("pluto", "2026-12-18", 17));
  assert.throws(() => explore("uranus", "2026-12-18", 0));
});
test("longitude advances with period", () => {
  const a = explore("neptune", "2026-01-01", 17).longitude_deg;
  const b = explore("neptune", "2036-01-01", 17).longitude_deg;
  const adv = ((b - a) % 360 + 360) % 360;
  assert.ok(Math.abs(adv - 3600 / 164.8) < 0.5, `adv ${adv}`);
});
test("i18n parity and readmes", () => {
  const page = readFileSync(new URL("../src/pagina.html", import.meta.url), "utf-8");
  const m = page.match(/const I18N = (\{.*?\});/s);
  assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  assert.ok(page.includes("localStorage") && page.includes('data-lang="es"'));
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    assert.ok(txt.includes("assets/demo.gif"), f);
  }
});
test("grafico deterministic + health", async () => {
  assert.equal(graficoSvg(), graficoSvg());
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  try {
    const port = (srv.address() as any).port;
    const data = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(data, { ok: true, agente: "ara1453", porta: 14530 });
  } finally { srv.close(); }
});
