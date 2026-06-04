import React, { useState, FormEvent } from 'react';

interface Props {
  onLogin: (username: string, password: string) => Promise<void>;
  onRegister: (username: string, email: string, password: string) => Promise<void>;
}

const LoginForm: React.FC<Props> = ({ onLogin, onRegister }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await onRegister(username, email, password);
      } else {
        await onLogin(username, password);
      }
    } catch (err: any) {
      setError(err.message || 'Произошла ошибка');
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => { setIsRegister(!isRegister); setError(''); };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card-header">
          <div className="login-card-header-icon">♪</div>
          <h2>{isRegister ? 'Регистрация' : 'Вход в систему'}</h2>
          <p>
            {isRegister
              ? 'Создайте аккаунт администратора'
              : 'Войдите, чтобы управлять каталогом'}
          </p>
        </div>

        <div className="login-card-body">
          {error && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                borderRadius: '8px',
                padding: '.65rem 1rem',
                fontSize: '.85rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '.5rem',
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label className="form-label-custom">Имя пользователя</label>
              <input
                className="form-control-custom"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Введите имя пользователя"
                autoComplete="username"
                required
              />
            </div>

            {isRegister && (
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label-custom">Email</label>
                <input
                  type="email"
                  className="form-control-custom"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="example@mail.ru"
                  required
                />
              </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label-custom">Пароль</label>
              <input
                type="password"
                className="form-control-custom"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={isRegister ? 'Минимум 6 символов' : 'Введите пароль'}
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary-custom"
              style={{ width: '100%', justifyContent: 'center', padding: '.7rem' }}
              disabled={loading}
            >
              {loading ? '⏳ Загрузка...' : isRegister ? 'Зарегистрироваться' : 'Войти'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
            <button
              onClick={toggle}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontSize: '.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {isRegister ? '← Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться →'}
            </button>
          </div>

          {!isRegister && (
            <div
              style={{
                marginTop: '1.25rem',
                padding: '.75rem',
                background: 'var(--bg)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '.8rem',
                color: 'var(--muted)',
                textAlign: 'center',
              }}
            >
              Демо-доступ: <strong style={{ color: 'var(--text)' }}>admin</strong> / <strong style={{ color: 'var(--text)' }}>admin123</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
