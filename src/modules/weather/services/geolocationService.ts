import { createApiInstance } from "../../core/services/createWeatherApiInstance";
import { ICityGeolocation } from "../interfaces/CityGeolocation";

const API_KEY: string = import.meta.env.VITE_WEATHER_API_KEY;

const geoLocationInstance = createApiInstance({
  baseURL: 'geo/1.0/',
});

export const getGeoLocationByCityNameRequest = (cityName: string) => geoLocationInstance
  .get<ICityGeolocation[]>('direct', {
    params: {
      q: cityName,
      limit: 10,
      appid: API_KEY,
    }
  });
