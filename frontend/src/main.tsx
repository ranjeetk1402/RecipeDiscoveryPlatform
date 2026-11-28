import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink } from '@apollo/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';

const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: '/graphql' }),
  cache: new InMemoryCache()
});

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#5265d8' },
    secondary: { main: '#f08b55' },
    background: { default: '#f7f8fc', paper: '#ffffff' }
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.04em' },
    h5: { fontWeight: 750, letterSpacing: '-0.03em' },
    button: { textTransform: 'none', fontWeight: 700 }
  },
  components: {
    MuiCard: { styleOverrides: { root: { borderRadius: 18 } } },
    MuiButton: { defaultProps: { disableElevation: true } }
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={apolloClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </ApolloProvider>
  </React.StrictMode>
);
