import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import NavBar from './components/NavBar';
import AnimatedBg from './components/AnimatedBg';
import Projects from './pages/Projects';
import AboutMe from './pages/AboutMe'; 

//
function AppContent() {
  const location = useLocation();
  return (
    <div className="App min-h-screen">
      <div className="relative">
        <AnimatedBg/>
        <NavBar active={location.pathname} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<AboutMe />} />
          </Routes>
      </div>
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
