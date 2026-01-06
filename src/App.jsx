// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profil from './pages/Profil';
import Program from './pages/Program';
import Fasilitas from './pages/Fasilitas';
import Berita from './pages/Berita';
import Kontak from './pages/Kontak';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profil" element={<Profil />} />
              <Route path="/program" element={<Program />} />
              <Route path="/fasilitas" element={<Fasilitas />} />
              <Route path="/berita" element={<Berita />} />
              <Route path="/kontak" element={<Kontak />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;