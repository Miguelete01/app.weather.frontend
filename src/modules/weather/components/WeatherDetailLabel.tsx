import { Grid, Typography } from '@mui/material';
import { IconType } from 'react-icons';

type Props = {
  title: string;
  description: string;
  Icon: IconType;
}

function WeatherDetailLabel({
  title,
  description,
  Icon
}: Props) {
  return (
    <Grid container size={12} alignItems="center" justifyContent="space-between">
      <Grid>
        <Grid container direction="row" alignItems="center">
          <Icon size={20} style={{ marginRight: 8 }} />
          <Typography variant="h6" sx={{ fontWeight: 400 }}>
            {title}
          </Typography>
        </Grid>
      </Grid>
      <Grid>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {description}
        </Typography>
      </Grid>
    </Grid>
  );
};

export default WeatherDetailLabel;
