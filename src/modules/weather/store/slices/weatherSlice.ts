import { createSlice } from '@reduxjs/toolkit';
import { ReduxStatus } from '../../../core/enums/reduxStatusEnum';
import { ICityWeather } from '../../interfaces/CityWeather';
import { getWeatherByCityGeolocation } from '../thunks/weatherThunks';
import { toast } from 'react-toastify';
import { MetricValueType } from '../../types/MetricType';
import { metricTypes } from '../../constants/metricTypes';

type WeatherSliceState = {
  cityWeather: ICityWeather | undefined,
  unitsSystem: MetricValueType,
  cityWeatherStatus: ReduxStatus,
};

const initialState: WeatherSliceState = {
  cityWeather: undefined,
  cityWeatherStatus: ReduxStatus.idle,
  unitsSystem: metricTypes[0].value,
};

export const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    resetWeatherSlice: () => initialState,
    cleanCityWeather: (state) => {
      state.cityWeather = initialState.cityWeather;
    },
    setUnitsSystem: (state, action) => {
      state.unitsSystem = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getWeatherByCityGeolocation.pending, (state) => {
      state.cityWeatherStatus = ReduxStatus.pending;
    });
    builder.addCase(getWeatherByCityGeolocation.rejected, (state) => {
      state.cityWeatherStatus = ReduxStatus.failed;
      state.cityWeather = initialState.cityWeather;
      toast.error('Ha ocurrido un error al obtener el clima de la ciudad');
    });
    builder.addCase(getWeatherByCityGeolocation.fulfilled, (state, action) => {
      state.cityWeatherStatus = ReduxStatus.succeeded;
      state.cityWeather = action.payload;
    });
  }
});

export const { resetWeatherSlice, cleanCityWeather, setUnitsSystem } = weatherSlice.actions;
