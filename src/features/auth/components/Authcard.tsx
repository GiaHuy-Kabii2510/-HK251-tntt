// src/features/auth/components/Authcard.tsx
import React, { useState } from 'react';
import Spinner from '../../../components/ui/Spinner/Spinner.tsx'; 
import GlassInput from '../../../components/ui/GlassInput/GlassInput.tsx'; 
import '../../../styles/pages/_login.css';

interface AuthCardProps {
 onLoginSuccess: () => void;
}

const AuthCard: React.FC<AuthCardProps> = ({ onLoginSuccess }) => {
 const [username, setUsername] = useState('');
 const [password, setPassword] = useState('');
 const [error, setError] = useState('');
 const [isLoading, setIsLoading] = useState(false);

 const handleTransferProcess = async(e: React.FormEvent) => {
   e.preventDefault();
   setError('');

   const HARDCODE_USERNAME = 'hcmut123@';
   const HARDCODE_PASSWORD = '123';

   if (!username || !password) {
   setError('Please enter both username/email and password.');
   return;
   }

   if (username !== HARDCODE_USERNAME || password !== HARDCODE_PASSWORD) {
   setError('Username or password is incorrect.');
   return;
   }

   setIsLoading(true);

   try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    onLoginSuccess();
   } catch (error) {
    console.error('Login process failed:', error);
   } finally {
    setIsLoading(false);
   }
 };

return (
 <div
  className="glass-card auth-card-container"
  style={{
   width: '400px',
   padding: '40px',
   borderRadius: '16px',
   display: 'flex',
   flexDirection: 'column',
   alignItems: 'center',
   boxSizing: 'border-box'
  }}
 >
 {isLoading && (
  <div className="loading-overlay">
  <Spinner />
  <p style={{ color: 'white', marginTop: '20px' }}>Loading...</p>
  </div>
 )}
 
 <h2 style={{
   color: 'var(--color-text-dark)',
   marginBottom: '30px', 
   fontWeight: 'bold'
  }}>
   SIGN IN
  </h2>
 
 <form onSubmit={handleTransferProcess} style={{ width: '100%' }}>
 
    <GlassInput
      type="text"
      placeholder="Username / Email"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />
    
    <GlassInput
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
    
    {error && (
      <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px', fontWeight: 'bold' }}>
        {error}
      </p>
    )}

  <button
  type="submit"
  disabled={isLoading}
  className="login-button"
  >
  LOG IN
  </button>

 </form>
    
 </div>
);
};

export default AuthCard;