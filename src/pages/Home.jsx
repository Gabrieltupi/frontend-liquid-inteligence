import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Liquid Location Intelligence</h1>
          <p className="hero-subtitle">
            Descubra o lugar ideal para sua vida com dados técnicos e objetivos.
          </p>
          <Link to="/login">
            <Button variant="primary">Começar Agora</Button>
          </Link>
        </div>
      </section>

      <section className="features-section">
        <h2 className="features-title">Por que escolher a Liquid?</h2>
        <div className="features-grid">
          <Card className="feature-card">
            <h3>Dados Geográficos</h3>
            <p>Informações detalhadas sobre regiões, cidades e bairros.</p>
          </Card>
          <Card className="feature-card">
            <h3>Indicadores Econômicos</h3>
            <p>Taxa de juros, inflação e outros dados do Banco Central.</p>
          </Card>
          <Card className="feature-card">
            <h3>Clima e Qualidade do Ar</h3>
            <p>Condições climáticas e qualidade do ar em tempo real.</p>
          </Card>
          <Card className="feature-card">
            <h3>Decisões Inteligentes</h3>
            <p>Dados objetivos para você tomar as melhores decisões imobiliárias.</p>
          </Card>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2025 Liquid Location Intelligence. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;
