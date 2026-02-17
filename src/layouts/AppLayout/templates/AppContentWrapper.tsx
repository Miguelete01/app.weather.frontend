import { Box, useTheme } from '@mui/material';
import { drawerWidth } from '../constants/drawerWidth';
import { useAppSelector } from '../../../store/hooks/storeHooks';

type AppContenWrapperProps = {
  children: JSX.Element;
} 

const AppContentWrapper = ({ children }: AppContenWrapperProps) => {
  const theme = useTheme();
  const { isDrawerOpen } = useAppSelector((state) => state.ui);

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        px: 3,
        minHeight: '100vh',
        backgroundColor: 'rgb(245, 248, 250)',
        transition: theme.transitions.create(['margin', 'width'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
        ml: isDrawerOpen ? 0 : `-${drawerWidth}px`,
        width: isDrawerOpen ? `calc(100% - ${drawerWidth}px)` : '100%',
        transitionProperty: 'margin,width',
        transitionTimingFunction: isDrawerOpen
          ? theme.transitions.easing.easeOut
          : theme.transitions.easing.sharp,
        transitionDuration: isDrawerOpen
          ? theme.transitions.duration.enteringScreen
          : theme.transitions.duration.leavingScreen,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          margin: '0.25rem 1rem',
          px: 1,
          ...theme.mixins.toolbar,
          justifyContent: 'space-between',
        }}
      />

      <Box sx={{ width: '100%' }}>
        {children}
      </Box>
    </Box>
  );
};

export default AppContentWrapper;