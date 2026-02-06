import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Exhibition from './pages/Exhibition';
import LoveTarot from './pages/LoveTarot';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <LanguageProvider>
      <Router>
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <Routes>
          <Route path="/" element={<Exhibition isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />} />
          <Route path="/exhibition" element={<Exhibition isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />} />
          <Route path="/tarot" element={<LoveTarot />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
