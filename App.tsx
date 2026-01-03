
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Book from './pages/Book';
import FAQ from './pages/FAQ';
import Admin from './pages/Admin';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<Book />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <footer className="py-8 px-6 border-t border-white/5 text-center text-xs text-gray-500">
          <p>© 2025 TeslaRent Philly. All Rights Reserved. Not affiliated with Tesla, Inc.</p>
        </footer>
        <AIChat />
      </div>
    </Router>
  );
};

export default App;
