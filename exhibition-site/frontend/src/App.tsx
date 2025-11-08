import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import ExhibitionList from './pages/ExhibitionList';
import ExhibitionDetail from './pages/ExhibitionDetail';
import Header from './components/Header';
import Footer from './components/Footer';
import './styles/main.css';

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exhibitions" element={<ExhibitionList />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetail />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;