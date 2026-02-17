import { CircularProgress, Grid, Typography } from "@mui/material";

function BasicLoader() {
  return (
    <Grid
      container
      size={12}
      direction="column"
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        py: 6
      }}
    >
      <Grid>
        <CircularProgress />
      </Grid>
      <Grid>
        <Typography variant="h5">
          Cargando...
        </Typography>
      </Grid>
    </Grid>
  );
}

export default BasicLoader;
