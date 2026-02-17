import { Box, Grid, Typography } from "@mui/material";
import { useAppSelector } from "../../../store/hooks/storeHooks";
import { blue } from "@mui/material/colors";
import { capitalizeFirstLetter } from "../../core/helpers/capitalizeFirstLetter";

function CityTemperature() {
  const { cityWeather } = useAppSelector((state) => state.weather);
  return (
    <Grid
      container
      size={12}
      sx={{
        borderRadius: 4,
        my: 2,
        p: 3,
        background: `linear-gradient(135deg, 
          ${blue[600]} 0%, 
          ${blue[100]} 100%
        )`
      }}
    >
      <Grid
        container
        size={12}
        alignItems="center"
      >
        <Box
          component="img"
          src={`https://openweathermap.org/img/wn/${cityWeather?.weather[0]?.icon}@2x.png`}
          alt="Weather Icon"
          sx={{ width: "7rem", height: "auto", marginRight: 1 }}
        />

        <Typography
          variant="h3"
          color="white"
          sx={{ fontWeight: 600 }}
        >
          {cityWeather?.main.temp}°
        </Typography>
      </Grid>
      <Grid
        container
        size={12}
        direction="column"
      >
        <Typography
          variant="h4"
          color="white"
          sx={{ fontWeight: 500 }}
        >
          {capitalizeFirstLetter(cityWeather?.weather[0]?.description)}
        </Typography>
        <Typography
          variant="h6"
          color="white"
          sx={{ fontWeight: 500 }}
        >
          Sensación térmica {cityWeather?.main.feels_like}° - Máx {cityWeather?.main.temp_max}° - Mín {cityWeather?.main.temp_min}°
        </Typography>
      </Grid>
    </Grid>
  );
};

export default CityTemperature;
