import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Loading from '../components/Loading';
import './Auth.css';

const Register = () => {
  const { register: authRegister, loading } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const success = await authRegister(data.name, data.email, data.password);
    if (success) {
      navigate('/login');
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card fade-in">
        <h2 className="auth-title">Crie sua conta!</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <Input
            label="Nome"
            id="name"
            type="text"
            placeholder="Seu nome completo"
            {...register('name', { required: 'Nome é obrigatório' })}
            error={errors.name?.message}
          />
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
            {...register('password', {
              required: 'Senha é obrigatória',
              minLength: {
                value: 8,
                message: 'A senha deve ter pelo menos 8 caracteres',
              },
            })}
            error={errors.password?.message}
          />
          <Input
            label="Confirmar Senha"
            id="confirmPassword"
            type="password"
            placeholder="********"
            {...register('confirmPassword', {
              required: 'Confirmação de senha é obrigatória',
              validate: (value) =>
                value === watch('password') || 'As senhas não coincidem',
            })}
            error={errors.confirmPassword?.message}
          />
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? <Loading type="spinner" /> : 'Cadastrar'}
          </Button>
        </form>
        <p className="auth-footer-text">
          Já tem uma conta? <Link to="/login">Faça login</Link>
        </p>
      </Card>
    </div>
  );
};

export default Register;
