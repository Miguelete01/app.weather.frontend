import { useMemo } from 'react';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconType } from 'react-icons';

type NavigationItemProps = {
  name: string;
  path: string;
  Icon: IconType;
};

const NavigationItem = ({
  name,
  path,
  Icon,
}: NavigationItemProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const isModuleActive = useMemo(
    () => location?.pathname === path,
    [location?.pathname, path]
  );

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <ListItem
      disablePadding
      sx={{
        minHeight: 44,
        mb: 0.5,
        width: '100%',
        borderRadius: 2,
        cursor: 'pointer',
        textDecoration: 'none!important',
        transition: 'all 0.4s ease',
        color: theme.palette.text.primary,
        opacity: isModuleActive ? 1 : 0.7,
        bgcolor: isModuleActive
          ? 'rgba(255, 255, 255, 0.1)'
          : 'transparent',
        '&:hover': {
          opacity: 0.9,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
        },
        pointerEvents: isModuleActive ? 'none' : 'auto',
      }}
    >
      <ListItemButton
        onClick={() => handleNavigate(path)}
      >
        <ListItemIcon sx={{ minWidth: 35 }}>
          <Icon size={24} color="white" />
        </ListItemIcon>

        <ListItemText
          primary={
            <Typography
              sx={{
                fontSize: 13,
                fontFamily: `'Inter var', Roboto, Helvetica, Arial, sans-serif`,
                fontWeight: 500,
                letterSpacing: '0.05em',
                lineHeight: '20px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                color: 'white',
              }}
            >
              {name}
            </Typography>
          }
        />
      </ListItemButton>
    </ListItem>
  );
};

export default NavigationItem;
