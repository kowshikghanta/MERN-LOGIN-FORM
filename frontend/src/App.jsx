import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from './components/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [activeForm, setActiveForm] = useState('login');
  const [loadingSession, setLoadingSession] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch (error) {
        console.error('Session loading failed', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoadingSession(false);
  }, []);

  const handleLoginSuccess = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setActiveForm('login');
  };

  if (loadingSession) {
    return (
      <div className="bg-ambient">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Dynamic ambient blur mesh background */}
      <div className="bg-ambient">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="auth-wrapper">
        {user ? (
          <Dashboard user={user} token={token} onLogout={handleLogout} />
        ) : activeForm === 'login' ? (
          <LoginForm onLogin={handleLoginSuccess} onSwitch={() => setActiveForm('register')} />
        ) : (
          <RegisterForm onRegister={handleLoginSuccess} onSwitch={() => setActiveForm('login')} />
        )}
      </div>
    </>
  );
}

export default App;
