import { capitalizeFirstLetter } from "./capitalizeFirstLetter";

describe("capitalizeFirstLetter", () => {
  it("retorna '' si value es undefined", () => {
    expect(capitalizeFirstLetter(undefined)).toBe("");
  });

  it("retorna '' si value es null", () => {
    expect(capitalizeFirstLetter(null)).toBe("");
  });

  it("retorna '' si value es string vacío", () => {
    expect(capitalizeFirstLetter("")).toBe("");
  });

  it("retorna '' si value solo tiene espacios", () => {
    expect(capitalizeFirstLetter("     ")).toBe("");
  });

  it("capitaliza la primera letra correctamente", () => {
    expect(capitalizeFirstLetter("lluvia ligera")).toBe("Lluvia ligera");
  });

  it("remueve espacios al inicio antes de capitalizar", () => {
    expect(capitalizeFirstLetter("   viento fuerte")).toBe("Viento fuerte");
  });

  it("no altera el resto del string", () => {
    expect(capitalizeFirstLetter("hola Mundo")).toBe("Hola Mundo");
  });

  it("maneja correctamente una sola letra", () => {
    expect(capitalizeFirstLetter("a")).toBe("A");
  });

  it("si ya está capitalizado, lo mantiene igual", () => {
    expect(capitalizeFirstLetter("Sol")).toBe("Sol");
  });
});
