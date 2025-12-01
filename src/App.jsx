import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles'; // Import novo
import CssBaseline from '@mui/material/CssBaseline'; // Import novo
import TarefasPage from './pages/TarefasPage';
import CadastroTarefaPage from './pages/CadastroTarefaPage';

// Criação do Tema Escuro
const darkTheme = createTheme({
  palette: {
    mode: 'dark', 
    primary: {
      main: '#90caf9', 
    },
    background: {
      default: '#121212', 
      paper: '#1e1e1e',   
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline /> {/* Reseta o CSS para aplicar o fundo escuro em tudo */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TarefasPage />} />
          <Route path="/cadastro" element={<CadastroTarefaPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;