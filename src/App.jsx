import { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';

export default function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleSignup = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  if (user) {
    return <Home user={user} onLogout={handleLogout} />;
  }

  return (
    <>
      {currentView === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onSignupClick={() => setCurrentView('signup')} 
          onForgotPasswordClick={() => setCurrentView('forgot-password')}
        />
      )}
      {currentView === 'signup' && (
        <Signup 
          onSignup={handleSignup} 
          onLoginClick={() => setCurrentView('login')} 
        />
      )}
      {currentView === 'forgot-password' && (
        <ForgotPassword onBackToLogin={() => setCurrentView('login')} />
      )}
    </>
  );
}