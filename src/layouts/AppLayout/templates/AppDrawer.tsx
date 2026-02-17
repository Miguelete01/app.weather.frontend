import { Link } from 'react-router-dom';

import { Box, Drawer, IconButton, List, useTheme } from '@mui/material';

import { HiOutlineViewList } from 'react-icons/hi';
import { TiWeatherPartlySunny } from "react-icons/ti";

import { drawerWidth } from '../constants/drawerWidth';
import { useAppDispatch, useAppSelector } from '../../../store/hooks/storeHooks';
import { handleCloseDrawer } from '../../../modules/core/store/slices/uiSlice';
import NavigationItem from '../components/NavigationItem';

import WeatherIcon from '../../../assets/WeatherIcon.png';

const AppDrawer = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { isDrawerOpen } = useAppSelector((state) => state.ui);

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={isDrawerOpen}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          backgroundColor: 'rgb(17, 24, 39)',
          color: 'white',
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: 'rgb(17, 24, 39)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            margin: '0.25rem 1rem',
            padding: theme.spacing(0, 1),
            ...theme.mixins.toolbar,
            justifyContent: 'space-between',
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <Box
              component="img"
              src={WeatherIcon}
              alt="Logo Weather"
              sx={{ width: "6rem", height: "auto" }}
            />
          </Box>
    
          <IconButton
            size="small"
            onClick={() => dispatch(handleCloseDrawer())}
          >
            <HiOutlineViewList
              size={20}
              color="white"
            />
          </IconButton>
        </Box>
      </Box>
      <Box>
        <List>
          <NavigationItem
            name="Clima"
            path="/weather"
            Icon={TiWeatherPartlySunny}
          />
        </List>
      </Box>
    </Drawer>
  )
}

export default AppDrawer;
