import { createAsyncThunk } from "@reduxjs/toolkit";
import { ICityGeolocation } from "../../interfaces/CityGeolocation";
import { MetricValueType } from "../../types/MetricType";
import { getWeatherByCityGeolocationRequest } from "../../services/weatherService";

export const getWeatherByCityGeolocation = createAsyncThunk('weather/getWeatherByCity', async ({ cityGeolocation, units }: { cityGeolocation: ICityGeolocation, units: MetricValueType }) => {
  const { data } = await getWeatherByCityGeolocationRequest(cityGeolocation, units);
  return data;
});
