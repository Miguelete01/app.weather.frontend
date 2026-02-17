import { render } from "@testing-library/react";
import WeatherDetailLabel from "./WeatherDetailLabel";
import { FaThermometerHalf } from "react-icons/fa";

describe("WeatherDetailLabel", () => {
  it("renderiza el título y la descripción", () => {
    const { getByText } = render(
      <WeatherDetailLabel
        title="Temperatura"
        description="25°C"
        Icon={FaThermometerHalf}
      />
    );

    expect(getByText("Temperatura")).toBeInTheDocument();
    expect(getByText("25°C")).toBeInTheDocument();
  });

  it("renderiza el icono", () => {
    const { container } = render(
      <WeatherDetailLabel
        title="Humedad"
        description="80%"
        Icon={FaThermometerHalf}
      />
    );

    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});