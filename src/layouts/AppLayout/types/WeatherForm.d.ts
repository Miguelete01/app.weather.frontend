import { ICityGeolocation } from "../../../modules/weather/interfaces/CityGeolocation"
import { MetricInfoType } from "../../../modules/weather/types/MetricType";

export type WeatherFormType = {
  cityGeolocation: ICityGeolocation | null;
  metricType: MetricInfoType;
};
