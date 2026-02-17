import { Grid } from '@mui/material';
import { grey } from '@mui/material/colors';
import { FiSunrise, FiSunset } from "react-icons/fi";
import { FaCompressArrowsAlt, FaWind  } from "react-icons/fa";
import { IoWaterSharp } from "react-icons/io5";
import WeatherDetailLabel from '../components/WeatherDetailLabel';
import { useAppSelector } from '../../../store/hooks/storeHooks';
import { formatWeatherTime } from '../helpers/formatWeatherTime';
import { formatWindSpeed } from '../helpers/formatWindSpeed';

function CityWeatherDetails() {
  const { cityWeather, unitsSystem } = useAppSelector((state) => state.weather);
  return (
    <Grid
      container
      size={12}
      sx={{
        borderRadius: 4,
        p: 3,
        backgroundColor: grey[300],
      }}
      direction="row"
      spacing={3}
    >
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Viento"
          description={formatWindSpeed(cityWeather?.wind?.speed, unitsSystem)}
          Icon={FaWind}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Humedad"
          description={`${cityWeather?.main?.humidity} %`}
          Icon={IoWaterSharp}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Presión"
          description={`${cityWeather?.main?.pressure} mb`}
          Icon={FaCompressArrowsAlt}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Visibilidad"
          description={`${(cityWeather?.visibility ?? 0) / 1000} KM`}
          Icon={FaCompressArrowsAlt}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Salida del sol"
          description={formatWeatherTime(cityWeather?.sys?.sunrise, cityWeather?.timezone)}
          Icon={FiSunrise}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <WeatherDetailLabel
          title="Puesta del sol"
          description={formatWeatherTime(cityWeather?.sys?.sunset, cityWeather?.timezone)}
          Icon={FiSunset}
        />
      </Grid>
    </Grid>
  )
}

export default CityWeatherDetails;
