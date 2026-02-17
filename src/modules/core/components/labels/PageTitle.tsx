import { Grid, Typography } from '@mui/material';
import { grey } from '@mui/material/colors';
import { IconType } from 'react-icons';

type Props = {
  title: string;
  subtitle?: string;
  Icon?: IconType;
  Action?: JSX.Element;
};

const PageTitle = ({
  title,
  subtitle,
  Icon,
  Action,
}: Props) => {
  return (
    <Grid
      container
      size={12}
      sx={{ justifyContent: 'space-between', alignItems: 'center' }}
    >
      <Grid>
        <Grid
          container
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center' }}
        >
          {Icon && (
            <Grid>
              <Icon size={37} color="#4f46e5" />
            </Grid>
          )}
          <Grid>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 600,
                color: grey[900],
              }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: grey[700],
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Grid>
        </Grid>
      </Grid>

      {
        (Action) && (Action)
      }
    </Grid>
  );
};

export default PageTitle;
