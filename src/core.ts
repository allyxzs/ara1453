// ARA 1453 Ice Giants Explorer — mean-longitude approximation, zero deps.
export interface Planet {
  id: string; name: string; distanceAu: number; periodYears: number;
  diameterKm: number; tiltDeg: number; moons: number; baseMagnitude: number;
  meanLon2000: number; // heliocentric mean longitude at J2000, degrees
}
export const PLANETS: Record<string, Planet> = {
  uranus: { id: "uranus", name: "Uranus", distanceAu: 19.19, periodYears: 84.02,
    diameterKm: 50724, tiltDeg: 97.77, moons: 28, baseMagnitude: 5.7, meanLon2000: 316.23 },
  neptune: { id: "neptune", name: "Neptune", distanceAu: 30.07, periodYears: 164.8,
    diameterKm: 49244, tiltDeg: 28.32, moons: 16, baseMagnitude: 7.9, meanLon2000: 304.88 },
};
const AU_KM = 149597870.7;
const round2 = (v: number): number => Math.round(v * 100) / 100;

export function explore(planetId: string, dateStr: string, speedKmS: number) {
  const p = PLANETS[planetId];
  if (!p) throw new Error("planet must be uranus or neptune");
  if (!(speedKmS > 0 && speedKmS <= 300)) throw new Error("speed_km_s must be in (0, 300]");
  const d = new Date(dateStr + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) throw new Error("date must be YYYY-MM-DD");
  const yearsSince2000 = (d.getTime() - Date.UTC(2000, 0, 1)) / (365.25 * 86400e3);
  const longitude = ((p.meanLon2000 + 360 * yearsSince2000 / p.periodYears) % 360 + 360) % 360;
  // Earth-planet distance varies between a-1 and a+1; use mean geometry factor
  const earthLon = ((100.46 + 360 * yearsSince2000) % 360 + 360) % 360;
  const dLon = (longitude - earthLon) * Math.PI / 180;
  const geoAu = Math.sqrt(p.distanceAu ** 2 + 1 - 2 * p.distanceAu * Math.cos(dLon));
  const angular = 2 * Math.atan((p.diameterKm / 2) / (geoAu * AU_KM)) * 180 / Math.PI * 3600;
  const magnitude = p.baseMagnitude + 5 * Math.log10(geoAu / (p.distanceAu - 1));
  const travelYears = (geoAu * AU_KM) / speedKmS / (365.25 * 86400);
  return {
    planet: p.id, planet_name: p.name, date: dateStr,
    distance_au: round2(p.distanceAu), earth_distance_au: round2(geoAu),
    longitude_deg: round2(longitude), angular_diameter_arcsec: round2(angular),
    magnitude: round2(magnitude), tilt_deg: p.tiltDeg, moons: p.moons,
    period_years: p.periodYears, travel_years: round2(travelYears),
    verdict: magnitude <= 6.5 ? "visible" : "faint",
  };
}
export const demo = () => explore("uranus", "2026-12-18", 17);

export function graficoSvg(): string {
  const rows: Array<[string, number, number, string]> = [
    ["Diameter (1000 km)", 50.7, 49.2, "#67e8f9"],
    ["Period (years/2)", 42.0, 82.4, "#3b82f6"],
    ["Axial tilt (deg)", 97.8, 28.3, "#a5f3fc"],
    ["Distance (AU x3)", 57.6, 90.2, "#2563eb"],
  ];
  let bars = "";
  rows.forEach(([label, u, ne, color], i) => {
    const y = 90 + i * 64;
    bars += `<text x="60" y="${y - 8}" fill="#cbd5e1" font-family="sans-serif" font-size="14">${label}</text>`;
    bars += `<rect x="60" y="${y}" width="${(u * 3.6).toFixed(1)}" height="16" rx="8" fill="${color}"/>`;
    bars += `<rect x="60" y="${y + 22}" width="${(ne * 3.6).toFixed(1)}" height="16" rx="8" fill="#1e40af"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 380"><rect width="900" height="380" fill="#07090f"/>` +
    `<text x="60" y="40" fill="#67e8f9" font-family="sans-serif" font-size="20" font-weight="bold">Ice giants compared — Uranus (bright) vs Neptune (deep)</text>` +
    bars + `<text x="60" y="364" fill="#94a3b8" font-family="sans-serif" font-size="13">ARA 1453</text></svg>\n`;
}
