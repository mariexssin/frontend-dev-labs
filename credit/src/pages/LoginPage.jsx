import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [username, setUsername] = useState('Марія');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/f1-traffic-light';

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username);
    navigate(from, { replace: true });
  };

  return (
    <div className="page-card">
      <h1>Авторизація</h1>
      <p className="page-description">
        Увійдіть у систему, щоб отримати доступ до захищеної сторінки «Світлофор F1».
      </p>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          className="login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Введіть ім'я користувача"
          required
        />
        <button type="submit" className="primary-link-btn save-btn">
          Увійти
        </button>
      </form>
    </div>
  );
}

export default LoginPage;