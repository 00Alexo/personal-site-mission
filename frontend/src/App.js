import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import NavBar from './components/NavBar';

function AppContent() {
  const location = useLocation();
  return (
    <div className="App min-h-screen">
      <NavBar active={location.pathname} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
