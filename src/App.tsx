import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Checkout from './features/checkout/Checkout';


const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>   
      <CssBaseline /> 
      <Checkout />
    </ThemeProvider>
  );
}

export default App;