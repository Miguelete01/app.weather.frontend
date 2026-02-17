import { render } from "@testing-library/react";
import CityTemperature from "./CityTemperature";

jest.mock("../../../store/hooks/storeHooks", () => ({
  useAppSelector: jest.fn(),
}));

jest.mock("../../core/helpers/capitalizeFirstLetter", () => ({
  capitalizeFirstLetter: jest.fn((value: string | undefined) =>
    value ? `CAP:${value}` : ""
  ),
}));

import { useAppSelector } from "../../../store/hooks/storeHooks";
import { capitalizeFirstLetter } from "../../core/helpers/capitalizeFirstLetter";
import { ICityWeather } from "../interfaces/CityWeather";

type WeatherSliceState = {
  cityWeather?: ICityWeather;
};

type MockRootState = {
  weather: WeatherSliceState;
};

describe("CityTemperature", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza temperatura, descripción capitalizada, detalles y el icono", () => {
    const cityWeather: ICityWeather = {
      coord: { lon: 0, lat: 0 },
      weather: [
        {
          id: 500,
          main: "Rain",
          description: "lluvia ligera",
          icon: "10d",
        },
      ],
      base: "stations",
      main: {
        temp: 25,
        feels_like: 27,
        temp_min: 20,
        temp_max: 30,
        pressure: 1013,
        humidity: 80,
        sea_level: 1013,
        grnd_level: 1000,
      },
      visibility: 10000,
      wind: { speed: 3, deg: 120, gust: 5 },
      clouds: { all: 75 },
      dt: 0,
      sys: { type: 2, id: 0, country: "NI", sunrise: 0, sunset: 0 },
      timezone: -21600,
      id: 1,
      name: "Managua",
      cod: 200,
    };

    const mockState: MockRootState = {
      weather: { cityWeather },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByText, getByAltText } = render(<CityTemperature />);

    expect(getByText("25°")).toBeInTheDocument();

    expect(capitalizeFirstLetter).toHaveBeenCalledWith("lluvia ligera");

    expect(getByText("CAP:lluvia ligera")).toBeInTheDocument();

    expect(
      getByText("Sensación térmica 27° - Máx 30° - Mín 20°")
    ).toBeInTheDocument();

    const img = getByAltText("Weather Icon");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      "src",
      "https://openweathermap.org/img/wn/10d@2x.png"
    );
  });

  it("si no hay cityWeather, no rompe y usa src con undefined (comportamiento actual)", () => {
    const mockState: MockRootState = {
      weather: { cityWeather: undefined },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByAltText } = render(<CityTemperature />);

    const img = getByAltText("Weather Icon");
    expect(img).toBeInTheDocument();

    expect(img.getAttribute("src") || "").toContain("/undefined@2x.png");
  });
});
