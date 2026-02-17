import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import AppLayout from "../layouts/AppLayout/AppLayout";
import CityWeatherPage from "../modules/weather/CityWeatherPage";

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="weather" replace />
      },
      { path: 'weather', element: <CityWeatherPage />, },
    ],
  },
]);

const AppRouter = () => {
  return (<RouterProvider router={router} />)
}

export default AppRouter;