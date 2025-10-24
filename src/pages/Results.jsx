import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api';
import Card from '../components/Card';
import Loading from '../components/Loading';
import Button from '../components/Button';
import { toast } from 'react-hot-toast';
import './Results.css';

const Results = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const queryParams = new URLSearchParams(location.search);
  const locationInput = queryParams.get('location');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchAnalysis = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.post('/api/location/analyze', { location: locationInput });
        setAnalysisData(response.data.data);
        toast.success('Análise de localização concluída!');
      } catch (err) {
        console.error('Failed to fetch location analysis:', err);
        setError('Não foi possível obter dados para esta localização. Tente novamente.');
        toast.error('Erro na análise de localização.');
      } finally {
        setLoading(false);
      }
    };

    if (locationInput) {
      fetchAnalysis();
    } else {
      setError('Nenhuma localização fornecida.');
      setLoading(false);
    }
  }, [locationInput, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="results-container">
        <Loading type="spinner" message="Analisando localização..." fullScreen={false} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-container">
        <div className="results-error-card">
          <h2>Erro na Análise</h2>
          <p>{error}</p>
          <Button onClick={() => navigate('/dashboard')} variant="primary">Voltar ao Dashboard</Button>
        </div>
      </div>
    );
  }

  if (!analysisData) {
    return (
      <div className="results-container">
        <div className="results-error-card">
          <h2>Nenhum Dado Encontrado</h2>
          <p>Não foi possível encontrar informações para a localização "{locationInput}".</p>
          <Button onClick={() => navigate('/dashboard')} variant="primary">Voltar ao Dashboard</Button>
        </div>
      </div>
    );
  }

  const { geographic, economic, climate } = analysisData;

  return (
    <div className="results-container">
      <header className="results-header">
        <h1 className="results-title">Resultados para: {analysisData.location}</h1>
        <div className="results-actions">
          <Button onClick={() => navigate('/dashboard')} variant="outline">Nova Pesquisa</Button>
          <Button onClick={logout} variant="outline">Sair</Button>
        </div>
      </header>

      <main className="results-main">
        <div className="results-grid">
          {geographic && (
            <Card className="result-card fade-in">
              <h3>Dados Geográficos</h3>
              <p><strong>Endereço:</strong> {geographic.address || 'N/A'}</p>
              <p><strong>CEP:</strong> {geographic.cep || 'N/A'}</p>
              <p><strong>Bairro:</strong> {geographic.neighborhood || 'N/A'}</p>
              <p><strong>Cidade:</strong> {geographic.city || 'N/A'}</p>
              <p><strong>Estado:</strong> {geographic.state || 'N/A'}</p>
              {geographic.population && <p><strong>População:</strong> {geographic.population.toLocaleString()}</p>}
              {geographic.area && <p><strong>Área:</strong> {geographic.area} km²</p>}
            </Card>
          )}

          {economic && (
            <Card className="result-card fade-in">
              <h3>Dados Econômicos</h3>
              <p><strong>Taxa de Juros (SELIC):</strong> {economic.interest_rate}%</p>
              <p><strong>Inflação (IPCA):</strong> {economic.inflation}%</p>
              <p><strong>Moeda:</strong> {economic.currency}</p>
              <p><strong>Última Atualização:</strong> {new Date(economic.last_updated).toLocaleDateString()}</p>
            </Card>
          )}

          {climate && (
            <Card className="result-card fade-in">
              <h3>Dados Climáticos</h3>
              <p><strong>Temperatura:</strong> {climate.temperature}°C (Sensação: {climate.feels_like}°C)</p>
              <p><strong>Descrição:</strong> {climate.description}</p>
              <p><strong>Umidade:</strong> {climate.humidity}%</p>
              <p><strong>Pressão:</strong> {climate.pressure} hPa</p>
              <p><strong>Velocidade do Vento:</strong> {climate.wind_speed} m/s</p>
              {climate.air_quality && <p><strong>Qualidade do Ar:</strong> {climate.air_quality.aqi_description}</p>}
              <p><strong>Última Atualização:</strong> {new Date(climate.last_updated).toLocaleDateString()}</p>
            </Card>
          )}
        </div>
      </main>

      <footer className="results-footer">
        <p>&copy; 2025 Liquid Location Intelligence.</p>
      </footer>
    </div>
  );
};

export default Results;
