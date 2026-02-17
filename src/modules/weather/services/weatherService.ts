import { createApiInstance } from "../../core/services/createWeatherApiInstance";
import { ICityGeolocation } from "../interfaces/CityGeolocation";
import { ICityWeather } from "../interfaces/CityWeather";
import { MetricValueType } from "../types/MetricType";

const API_KEY: string = import.meta.env.VITE_WEATHER_API_KEY;

const weatherInstance = createApiInstance({
  baseURL: '/data/2.5/',
});

export const getWeatherByCityGeolocationRequest = (cityGeolocation: ICityGeolocation, units: MetricValueType) => weatherInstance
  .get<ICityWeather>('weather', {
    params: {
      lat: cityGeolocation.lat,
      lon: cityGeolocation.lon,
      appid: API_KEY,
      lang: 'es',
      units,
    }
  });
