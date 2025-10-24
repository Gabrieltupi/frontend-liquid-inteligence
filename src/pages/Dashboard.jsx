import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [locationInput, setLocationInput] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (locationInput.trim()) {
      navigate(`/results?location=${encodeURIComponent(locationInput)}`);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Olá, {user?.name || 'Usuário'}!</h1>
        <Button onClick={logout} variant="outline">Sair</Button>
      </header>

      <main className="dashboard-main">
        <Card className="search-card fade-in">
          <h2 className="search-title">Encontre o lugar ideal para você</h2>
          <form onSubmit={handleSearch} className="search-form">
            <Input
              id="locationSearch"
              placeholder="Digite um CEP, endereço, bairro ou cidade (ex: São Paulo, 01310-100)"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
            />
            <Button type="submit" variant="primary">Pesquisar</Button>
          </form>
        </Card>

        <section className="info-section">
          <h2 className="info-title">Comece sua jornada de descoberta</h2>
          <p className="info-text">
            Utilize a barra de pesquisa acima para obter informações detalhadas sobre qualquer localização no Brasil.
            Nossa inteligência de localização fornece dados geográficos, econômicos e climáticos para auxiliar suas decisões.
          </p>
        </section>
      </main>

      <footer className="dashboard-footer">
        <p>&copy; 2025 Liquid Location Intelligence.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
