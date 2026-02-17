import { combineSlices } from '@reduxjs/toolkit';

import coreStore from '../modules/core/store/coreStore';
import { weatherSlice } from '../modules/weather/store/slices/weatherSlice';

const rootReducer = combineSlices(
  ...coreStore,
  weatherSlice,
).withLazyLoadedSlices();

export default rootReducer;
