import { AppBar, Grid, IconButton, ListItem, ListItemText, Toolbar, Typography, useTheme } from "@mui/material";
import { grey } from "@mui/material/colors";
import { HiOutlineViewList } from "react-icons/hi";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../store/hooks/storeHooks";
import { handleOpenDrawer } from "../../../modules/core/store/slices/uiSlice";
import { drawerWidth } from "../constants/drawerWidth";
import { WeatherFormType } from "../types/WeatherForm";
import ControlledAutoComplete from "../../../modules/core/components/inputs/ControlledAutoComplete";
import { MetricInfoType } from "../../../modules/weather/types/MetricType";
import { metricTypes } from "../../../modules/weather/constants/metricTypes";
import ControlledDebounceAutoComplete from "../../../modules/core/components/inputs/debounce/ControlledDebounceAutocomplete";
import { ICityGeolocation } from "../../../modules/weather/interfaces/CityGeolocation";
import { getGeoLocationByCityNameRequest } from "../../../modules/weather/services/geolocationService";
import { useEffect } from "react";
import { getWeatherByCityGeolocation } from "../../../modules/weather/store/thunks/weatherThunks";
import { setUnitsSystem } from "../../../modules/weather/store/slices/weatherSlice";

const defaultValues: WeatherFormType = {
  cityGeolocation: null,
  metricType: metricTypes[0],
}

const AppTopbar = () => {
  const dispatch = useAppDispatch();
  const { isDrawerOpen } = useAppSelector((state) => state.ui);

  const theme = useTheme();
  
  const { control, watch } = useForm<WeatherFormType>({
    defaultValues,
  });

  const selectedCityGeolocation = watch('cityGeolocation');
  const selectedMetricType = watch('metricType');

  useEffect(() => {
    if (selectedCityGeolocation) {
      dispatch(getWeatherByCityGeolocation({ cityGeolocation: selectedCityGeolocation, units: selectedMetricType.value }));
    }
  }, [selectedCityGeolocation, dispatch, selectedMetricType.value]);

  useEffect(() => {
    if (selectedMetricType.value) {
      dispatch(setUnitsSystem(selectedMetricType.value));
    }
  }, [selectedMetricType.value, dispatch]);

  return (
    <AppBar
      position="fixed"
      elevation={2}
      sx={{
        backgroundColor: "white",
        transition: theme.transitions.create(["width"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
        color: grey[800],
        width: isDrawerOpen
          ? `calc(100% - ${drawerWidth}px)`
          : "100%",
        transitionTimingFunction: isDrawerOpen
          ? theme.transitions.easing.easeOut
          : theme.transitions.easing.sharp,
        transitionDuration: isDrawerOpen
          ? theme.transitions.duration.enteringScreen
          : theme.transitions.duration.leavingScreen,
      }}
    >
      <Toolbar variant="regular">
        <Grid
          container
          size={12}
          direction="row"
          sx={{
            alignItems: "center",
          }}
        >
          <Grid>
            {!isDrawerOpen && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => dispatch(handleOpenDrawer())}
              >
                <HiOutlineViewList
                  size={20}
                  color={grey[700]}
                />
              </IconButton>
            )}
          </Grid>

          <Grid size="grow">
            <Grid
              container
              size={12}
              direction="row"
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                padding: '0 2rem'
              }}
            >
              <Grid size={{ xs: 8, sm: 7, md: 5 }}>
                <ControlledDebounceAutoComplete<WeatherFormType, ICityGeolocation>
                  getOptionsService={getGeoLocationByCityNameRequest}
                  name="cityGeolocation"
                  control={control}
                  label="Seleccionar una ciudad"
                  getOptionIdentifier={(city) => `${city.name}-${city.state}`}
                  labelKey="name"
                  renderOption={(props, option) => (
                    <ListItem {...props} key={option.name + option.lat + option.lon}>
                      <ListItemText
                        primary={option.name}
                        secondary={`${option?.country} - ${option?.state}`}
                      />
                    </ListItem>
                  )}
                  renderValue={(value) => (
                    <Typography variant="body2">
                      {value?.name}, {value.state} - {value.country}
                    </Typography>
                  )}
                  selectFullObject
                />
              </Grid>
              <Grid size={{ xs: 4, sm: 3, md: 2 }}>
                <ControlledAutoComplete<WeatherFormType, MetricInfoType>
                  control={control}
                  codeKey="value"
                  labelKey="label"
                  name="metricType"
                  options={metricTypes}
                  label="Unidad de medida"
                  selectFullObject
                  disableClearable
                />
              </Grid>
            </Grid> 
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
};

export default AppTopbar;
