import { render } from "@testing-library/react";
import CityWeatherPage from "./CityWeatherPage";
import { ReduxStatus } from "../core/enums/reduxStatusEnum";

jest.mock("../../store/hooks/storeHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

jest.mock("./store/slices/weatherSlice", () => ({
  resetWeatherSlice: jest.fn(() => ({ type: "weather/resetWeatherSlice" })),
}));

jest.mock("../core/components/labels/PageTitle", () => ({
  __esModule: true,
  default: ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div data-testid="PageTitle">
      <div>{title}</div>
      {subtitle && <div>{subtitle}</div>}
    </div>
  ),
}));

jest.mock("./templates/CityTemperature", () => ({
  __esModule: true,
  default: () => <div data-testid="CityTemperature">CityTemperature</div>,
}));

jest.mock("./templates/CityWeatherDetails", () => ({
  __esModule: true,
  default: () => <div data-testid="CityWeatherDetails">CityWeatherDetails</div>,
}));

jest.mock("./components/EmptyCityInfo", () => ({
  __esModule: true,
  default: () => <div data-testid="EmptyCityInfo">EmptyCityInfo</div>,
}));

import { useAppDispatch, useAppSelector } from "../../store/hooks/storeHooks";
import { resetWeatherSlice } from "./store/slices/weatherSlice";

type MockRootState = {
  weather: {
    cityWeather: unknown;
    cityWeatherStatus: ReduxStatus;
  };
};

describe("CityWeatherPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("si status=pending, muestra loading y NO renderiza contenido", () => {
    const dispatch = jest.fn();
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(dispatch);

    const mockState: MockRootState = {
      weather: {
        cityWeather: null,
        cityWeatherStatus: ReduxStatus.pending,
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByText, queryByTestId } = render(<CityWeatherPage />);

    expect(getByText("Clima actual")).toBeInTheDocument();
    expect(getByText("Cargando...")).toBeInTheDocument();

    expect(queryByTestId("EmptyCityInfo")).not.toBeInTheDocument();
    expect(queryByTestId("CityTemperature")).not.toBeInTheDocument();
    expect(queryByTestId("CityWeatherDetails")).not.toBeInTheDocument();
  });

  it("si status=succeeded y NO hay cityWeather, muestra EmptyCityInfo", () => {
    const dispatch = jest.fn();
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(dispatch);

    const mockState: MockRootState = {
      weather: {
        cityWeather: null,
        cityWeatherStatus: ReduxStatus.succeeded,
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByTestId, queryByText } = render(<CityWeatherPage />);

    expect(getByTestId("EmptyCityInfo")).toBeInTheDocument();
    expect(queryByText("Cargando...")).not.toBeInTheDocument();
  });

  it("si status=succeeded y hay cityWeather, renderiza contenido", () => {
    const dispatch = jest.fn();
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(dispatch);

    const mockState: MockRootState = {
      weather: {
        cityWeather: { data: true },
        cityWeatherStatus: ReduxStatus.succeeded,
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { getByTestId, queryByText } = render(<CityWeatherPage />);

    expect(getByTestId("CityTemperature")).toBeInTheDocument();
    expect(getByTestId("CityWeatherDetails")).toBeInTheDocument();
    expect(queryByText("Cargando...")).not.toBeInTheDocument();
  });

  it("al desmontar ejecuta dispatch(resetWeatherSlice())", () => {
    const dispatch = jest.fn();
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(dispatch);

    const mockState: MockRootState = {
      weather: {
        cityWeather: null,
        cityWeatherStatus: ReduxStatus.idle,
      },
    };

    (useAppSelector as unknown as jest.Mock).mockImplementation(
      (selector: (s: MockRootState) => unknown) => selector(mockState)
    );

    const { unmount } = render(<CityWeatherPage />);

    unmount();

    expect(resetWeatherSlice).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({ type: "weather/resetWeatherSlice" });
  });
});
