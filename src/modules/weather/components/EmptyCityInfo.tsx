import { Box, Grid, Typography } from "@mui/material";
import NoWeatherInfo from '../../../assets/NoWeatherInfo.webp';

function EmptyCityInfo() {
  return (
    <Grid
      container
      size={12}
      justifyContent="center"
      alignItems="center"
      direction="column"
    >
      <Box
        component="img"
        src={NoWeatherInfo}
        alt="No weather info"
        sx={{ width: 450, height: "auto" }}
      />

      <Typography
        variant="h5"
        sx={{ mt: 3, fontWeight: 500 }}
      >
        No se ha encontrado información del clima
      </Typography>
    </Grid>
  )
}

export default EmptyCityInfo;