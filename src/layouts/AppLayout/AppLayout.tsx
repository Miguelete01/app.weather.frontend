import { Outlet } from "react-router";
import { Grid } from "@mui/material";

import AppTopbar from "./templates/AppTopbar";
import AppDrawer from "./templates/AppDrawer";
import AppContentWrapper from "./templates/AppContentWrapper";


const AppLayout = () => {
  return (
    <Grid container>
      <AppTopbar />
      <AppDrawer />

      <AppContentWrapper>
        <Outlet />
      </AppContentWrapper>
    </Grid>
  )
}

export default AppLayout;
