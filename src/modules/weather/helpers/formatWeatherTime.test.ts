import { formatWeatherTime } from "./formatWeatherTime";

describe("formatWeatherTime", () => {
  it("devuelve un string con formato hora:minuto", () => {
    const result = formatWeatherTime(1700000000, -21600);
    expect(result).toMatch(/\d{2}:\d{2}/);
  });

  it("maneja defaults si no se pasan parámetros", () => {
    const result = formatWeatherTime();
    expect(result).toMatch(/\d{2}:\d{2}/);
  });
});