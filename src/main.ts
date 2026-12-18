import { readFileSync, writeFileSync } from "node:fs";
import { demo, explore, graficoSvg } from "./core.ts";
import { serve } from "./servidor.ts";
const TITLES: Record<string, string> = { en: "Ice Giants Explorer", pt: "Explorador dos Gigantes de Gelo", es: "Explorador de los Gigantes de Hielo" };
function show(r: ReturnType<typeof demo>, lang: string): void {
  console.log(`ARA 1453 · ${TITLES[lang] ?? TITLES.en} — ${r.planet_name} ${r.date}`);
  console.log(`  ${r.distance_au} AU from Sun · longitude ${r.longitude_deg}° · disc ${r.angular_diameter_arcsec} arcsec · mag ${r.magnitude}`);
  console.log(`  tilt ${r.tilt_deg}° · ${r.moons} moons · period ${r.period_years} yr · trip ${r.travel_years} yr · ${r.verdict}`);
}
const argv = process.argv.slice(2);
let lang = "en"; const clean: string[] = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--lang") lang = argv[++i]; else clean.push(argv[i]);
}
const cmd = clean[0] ?? "demo";
if (cmd === "--version") console.log("1.0.0");
else if (cmd === "demo") show(demo(), lang);
else if (cmd === "explore") {
  const p = JSON.parse(readFileSync(clean[1], "utf-8"));
  show(explore(p.planet ?? "uranus", p.date ?? "2026-12-18", Number(p.speed_km_s ?? 17)), lang);
} else if (cmd === "grafico") {
  if (clean[1]) { writeFileSync(clean[1], graficoSvg()); console.log(clean[1]); }
  else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1453 [demo|explore FILE|grafico [PATH]|serve|--version] [--lang en|pt|es]"); process.exit(2); }
