import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks/storeHooks";
import { resetWeatherSlice } from "./store/slices/weatherSlice";
import { Grid } from "@mui/material";
import PageTitle from "../core/components/labels/PageTitle";
import { TiWeatherPartlySunny } from "react-icons/ti";
import HandleLoadingState from "../core/layouts/HandleLoadingState";
import { ReduxStatus } from "../core/enums/reduxStatusEnum";
import CityTemperature from "./templates/CityTemperature";
import CityWeatherDetails from "./templates/CityWeatherDetails";
import EmptyCityInfo from "./components/EmptyCityInfo";

function CityWeatherPage() {
  const dispatch = useAppDispatch();
  const { cityWeather, cityWeatherStatus } = useAppSelector((state) => state.weather);

  useEffect(() => {
    return () => {
      dispatch(resetWeatherSlice());
    }
  }, [dispatch]);

  return (
    <Grid container size={12}>
      <PageTitle
        title="Clima actual"
        subtitle="Selecciona una ciudad para ver su clima actual"
        Icon={TiWeatherPartlySunny}
      />

      <HandleLoadingState
        isLoading={cityWeatherStatus === ReduxStatus.pending}
        areThereItems={!!cityWeather}
        noItemsLabel={<EmptyCityInfo />}
      >
        <CityTemperature />
        <CityWeatherDetails />
      </HandleLoadingState>
    </Grid>
  )
}

export default CityWeatherPage;
