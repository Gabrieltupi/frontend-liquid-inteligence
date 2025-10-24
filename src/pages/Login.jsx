import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Loading from '../components/Loading';
import './Auth.css';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const success = await login(data.email, data.password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card fade-in">
        <h2 className="auth-title">Bem-vindo de volta!</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <Input
            label="Email"
            id="email"
            type="email"
            placeholder="seu@email.com"
            {...register('email', { required: 'Email é obrigatório' })}
            error={errors.email?.message}
          />
          <Input
            label="Senha"
            id="password"
            type="password"
            placeholder="********"
            {...register('password', { required: 'Senha é obrigatória' })}
            error={errors.password?.message}
          />
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? <Loading type="spinner" /> : 'Entrar'}
          </Button>
        </form>
        <p className="auth-footer-text">
          Não tem uma conta? <Link to="/register">Cadastre-se</Link>
        </p>
      </Card>
    </div>
  );
};

export default Login;
