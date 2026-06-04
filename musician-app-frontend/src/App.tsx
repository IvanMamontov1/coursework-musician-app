import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import HomePage from './pages/HomePage';
import AddMusicianPage from './pages/AddMusicianPage';
import EditMusicianPage from './pages/EditMusicianPage';
import MusicianDetailPage from './pages/MusicianDetailPage';
import { login as apiLogin, register as apiRegister } from './api/musicianApi';

interface PrivateRouteProps {
  isAuth: boolean;
  children: React.ReactElement;
}

function PrivateRoute({ isAuth, children }: PrivateRouteProps) {
  if (!isAuth) return <Navigate to="/login" replace />;
  return children;
}

function AppContent() {
  const [isAuth, setIsAuth] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('username');
    if (token && savedUser) {
      setIsAuth(true);
      setUsername(savedUser);
    }
  }, []);

  const handleLogin = async (user: string, pass: string) => {
    const res = await apiLogin(user, pass);
    localStorage.setItem('token', res.token);
    localStorage.setItem('username', res.username);
    setIsAuth(true);
    setUsername(res.username);
    navigate('/');
  };

  const handleRegister = async (user: string, email: string, pass: string) => {
    const res = await apiRegister(user, email, pass);
    localStorage.setItem('token', res.token);
    localStorage.setItem('username', res.username);
    setIsAuth(true);
    setUsername(res.username);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsAuth(false);
    setUsername('');
  };

  return (
    <>
      <Navbar isAuth={isAuth} username={username} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HomePage isAuth={isAuth} />} />
        <Route
          path="/login"
          element={
            isAuth ? <Navigate to="/" replace /> :
            <LoginForm onLogin={handleLogin} onRegister={handleRegister} />
          }
        />
        <Route
          path="/add"
          element={
            <PrivateRoute isAuth={isAuth}>
              <AddMusicianPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <PrivateRoute isAuth={isAuth}>
              <EditMusicianPage />
            </PrivateRoute>
          }
        />
        <Route path="/musician/:id" element={<MusicianDetailPage isAuth={isAuth} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
