import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { useStore } from '../store';
import { soundManager } from '../utils/sound';

export const AuthView: React.FC = () => {
  const { login } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      soundManager.play('success');
      login();
    } else {
      soundManager.play('click'); // Using click as error sound fallback
      setError('Access Denied');
    }
  };

  return (
    <div className="min-h-screen bg-premium-bg flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-premium-card border border-premium-border p-8 rounded-2xl shadow-2xl"
      >
        <div className="flex justify-center mb-8 text-premium-accent">
          <Lock size={48} strokeWidth={1} />
        </div>
        
        <h1 className="text-3xl font-serif text-center text-gray-100 mb-2">Welcome Back</h1>
        <p className="text-center text-premium-muted mb-8 text-sm">Enter your credentials to access your system.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-premium-muted mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-premium-bg border border-premium-border text-white rounded-lg p-3 focus:outline-none focus:border-premium-accent transition-colors"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-premium-muted mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-premium-bg border border-premium-border text-white rounded-lg p-3 focus:outline-none focus:border-premium-accent transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }}
                className="flex items-center gap-2 text-red-400 text-sm"
            >
                <AlertCircle size={14} />
                {error}
            </motion.div>
          )}

          <button 
            type="submit"
            className="w-full bg-premium-accent text-black font-semibold py-3 rounded-lg mt-4 hover:bg-white transition-colors flex items-center justify-center gap-2"
          >
            Access System <ArrowRight size={18} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};