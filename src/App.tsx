import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Checkout from './features/checkout/Checkout';
// import Checkout from './features/tony-checkout/Checkout';

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>   
      <CssBaseline /> 
      <Checkout />

    {/* tony */}
      {/* <Checkout /> */}


    </ThemeProvider>
  );
}

export default App;