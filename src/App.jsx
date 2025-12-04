import React, { useState } from 'react';
import './App.css';
import WelcomePage from './components/WelcomePage';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import CatalogPage from './components/CatalogPage';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: ''
  });

  return (
    <div>
      {currentPage === 'welcome' && <WelcomePage setCurrentPage={setCurrentPage} />}
      {currentPage === 'login' && <LoginPage setCurrentPage={setCurrentPage} formData={formData} setFormData={setFormData} />}
      {currentPage === 'dashboard' && <DashboardPage setCurrentPage={setCurrentPage} formData={formData} />}
      {currentPage === 'catalog' && <CatalogPage setCurrentPage={setCurrentPage} formData={formData} />}
    </div>
  );
}

export default App;