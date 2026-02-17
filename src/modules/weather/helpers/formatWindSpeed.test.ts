import { formatWindSpeed } from "./formatWindSpeed";
import type { MetricValueType } from "../types/MetricType"; // ✅ ajusta ruta

describe("formatWindSpeed", () => {
  it("retorna '' si windSpeed es null/undefined/NaN", () => {
    expect(formatWindSpeed(undefined, "metric")).toBe("");
    expect(formatWindSpeed(null, "metric")).toBe("");
    expect(formatWindSpeed(Number.NaN, "metric")).toBe("");
  });

  it("formatea mph en imperial", () => {
    const units: MetricValueType = "imperial";
    expect(formatWindSpeed(10, units)).toBe("10 mph");
    expect(formatWindSpeed(10.4, units)).toBe("10 mph"); // Math.round
  });

  it("convierte a km/h en metric", () => {
    const units: MetricValueType = "metric";
    expect(formatWindSpeed(5, units)).toBe("18 km/h");
  });

  it("en standard usa el mismo camino que metric (km/h)", () => {
    const units: MetricValueType = "standard";
    expect(formatWindSpeed(5, units)).toBe("18 km/h");
  });
});
