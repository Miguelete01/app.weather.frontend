import { CssBaseline, ThemeProvider } from '@mui/material';
import { ToastContainer, Bounce } from 'react-toastify';

import AppRouter from './router/AppRouter';
import theme from './themes/theme';

import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRouter />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
        style={{ width: '500px', zIndex: 99999 }}
      />
    </ThemeProvider>
  )
}

export default App
