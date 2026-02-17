import { render } from "@testing-library/react";
import CityWeatherDetails from "./CityWeatherDetails";

import type { MetricValueType } from "../types/MetricType"; // ✅ ajusta ruta real

jest.mock("../../../store/hooks/storeHooks", () => ({
  useAppSelector: jest.fn(),
}));

jest.mock("../helpers/formatWeatherTime", () => ({
  formatWeatherTime: jest.fn(() => "07:00 a. m."),
}));

jest.mock("../helpers/formatWindSpeed", () => ({
  formatWindSpeed: jest.fn(() => "18 km/h"),
}));

jest.mock("../components/WeatherDetailLabel", () => ({
  __esModule: true,
  default: ({ title, description }: { title: string; description: string }) => (
    <div data-testid={`detail-${title}`}>
      <span>{title}</span>
      <span>{description}</span>
    </div>
  ),
}));

import { useAppSelector } from "../../../store/hooks/storeHooks";
import { formatWeatherTime } from "../helpers/formatWeatherTime";
import { formatWindSpeed } from "../helpers/formatWindSpeed";

type WeatherSliceState = {
  cityWeather: {
    wind: { speed: number };
    main: { humidity: number; pressure: number };
    visibility?: number | null;
    sys: { sunrise: number; sunset: number };
    timezone: number;
  };
  unitsSystem: MetricValueType;
};

type MockRootState = {
  weather: WeatherSliceState;
};

describe("CityWeatherDetails", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza 6 labels con descripciones correctas y llama a los helpers con args correctos", () => {
    const mockState: MockRootState = {
      weather: {
        unitsSystem: "metric",
        cityWeather: {
          wind: { speed: 5 },
          main: { humidity: 80, pressure: 1013 },
          visibility: 10000,
          sys: { sunrise: 1700000000, sunset: 1700030000 },
          timezone: -21600,
        },
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByTestId } = render(<CityWeatherDetails />);

    expect(formatWindSpeed).toHaveBeenCalledWith(5, "metric");
    expect(formatWeatherTime).toHaveBeenCalledWith(1700000000, -21600);
    expect(formatWeatherTime).toHaveBeenCalledWith(1700030000, -21600);

    expect(getByTestId("detail-Viento")).toHaveTextContent("Viento");
    expect(getByTestId("detail-Viento")).toHaveTextContent("18 km/h");

    expect(getByTestId("detail-Humedad")).toHaveTextContent("Humedad");
    expect(getByTestId("detail-Humedad")).toHaveTextContent("80 %");

    expect(getByTestId("detail-Presión")).toHaveTextContent("Presión");
    expect(getByTestId("detail-Presión")).toHaveTextContent("1013 mb");

    expect(getByTestId("detail-Visibilidad")).toHaveTextContent("Visibilidad");
    expect(getByTestId("detail-Visibilidad")).toHaveTextContent("10 KM");

    expect(getByTestId("detail-Salida del sol")).toHaveTextContent("Salida del sol");
    expect(getByTestId("detail-Salida del sol")).toHaveTextContent("07:00 a. m.");

    expect(getByTestId("detail-Puesta del sol")).toHaveTextContent("Puesta del sol");
    expect(getByTestId("detail-Puesta del sol")).toHaveTextContent("07:00 a. m.");
  });

  it("usa 0 KM cuando visibility es null/undefined", () => {
    const mockStateNull: MockRootState = {
      weather: {
        unitsSystem: "metric",
        cityWeather: {
          wind: { speed: 1 },
          main: { humidity: 1, pressure: 1 },
          visibility: null,
          sys: { sunrise: 1, sunset: 1 },
          timezone: 1,
        },
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockStateNull)
    );

    const { getByTestId, rerender } = render(<CityWeatherDetails />);
    expect(getByTestId("detail-Visibilidad")).toHaveTextContent("0 KM");

    const mockStateUndef: MockRootState = {
      weather: {
        unitsSystem: "metric",
        cityWeather: {
          wind: { speed: 1 },
          main: { humidity: 1, pressure: 1 },
          visibility: undefined,
          sys: { sunrise: 1, sunset: 1 },
          timezone: 1,
        },
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockStateUndef)
    );

    rerender(<CityWeatherDetails />);
    expect(getByTestId("detail-Visibilidad")).toHaveTextContent("0 KM");
  });

  it("pasa unitsSystem='standard' o 'imperial' correctamente a formatWindSpeed", () => {
    const base: Omit<WeatherSliceState, "unitsSystem"> = {
      cityWeather: {
        wind: { speed: 10 },
        main: { humidity: 50, pressure: 1000 },
        visibility: 5000,
        sys: { sunrise: 1700000000, sunset: 1700030000 },
        timezone: 0,
      },
    };

    const mockStateStandard: MockRootState = {
      weather: { ...base, unitsSystem: "standard" },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockStateStandard)
    );

    render(<CityWeatherDetails />);
    expect(formatWindSpeed).toHaveBeenCalledWith(10, "standard");

    jest.clearAllMocks();

    const mockStateImperial: MockRootState = {
      weather: { ...base, unitsSystem: "imperial" },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockStateImperial)
    );

    render(<CityWeatherDetails />);
    expect(formatWindSpeed).toHaveBeenCalledWith(10, "imperial");
  });
});
