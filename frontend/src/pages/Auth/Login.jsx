import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Film, Mail, Lock, Shield, ArrowRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login, adminLogin } = useContext(AuthContext);

  const [isAdminMode, setIsAdminMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const res = isAdminMode
      ? await adminLogin(email, password)
      : await login(email, password);

    if (res.success) {
      if (isAdminMode || res.user.role === 'Admin' || res.user.role === 'SuperAdmin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setErrorMsg(res.message);
    }
    setSubmitting(false);
  };

  const fillDemoUser = () => {
    setIsAdminMode(false);
    setEmail('john@example.com');
    setPassword('user123');
  };

  const fillDemoAdmin = () => {
    setIsAdminMode(true);
    setEmail('admin@cinema.com');
    setPassword('admin123');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      
      <div className="glass-card p-8 rounded-3xl border border-gray-800 space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Top Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white mx-auto shadow-lg glow-red">
            <Film className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white">
            {isAdminMode ? 'Admin Portal Access' : 'Welcome Back'}
          </h1>
          <p className="text-xs text-gray-400">
            {isAdminMode ? 'Sign in to access cinema management dashboard' : 'Enter your credentials to access your ticket account'}
          </p>
        </div>

        {/* Mode Selector Toggle */}
        <div className="grid grid-cols-2 gap-2 bg-[#0b0f19] p-1.5 rounded-2xl border border-gray-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setIsAdminMode(false)}
            className={`py-2 rounded-xl transition-all ${!isAdminMode ? 'bg-red-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            User Login
          </button>
          <button
            type="button"
            onClick={() => setIsAdminMode(true)}
            className={`py-2 rounded-xl transition-all flex items-center justify-center space-x-1 ${isAdminMode ? 'bg-amber-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-950/80 border border-red-800 text-red-300 text-xs rounded-xl">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="text-gray-400 font-bold block mb-1 uppercase tracking-wider">EMAIL</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-red-500"
                placeholder="your.email@example.com"
                required
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-gray-400 font-bold block uppercase tracking-wider">PASSWORD</label>
              <Link to="/forgot-password" className="text-red-400 text-[11px] hover:underline font-semibold">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-red-500"
                placeholder="••••••••"
                required
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl transition-all ${
              isAdminMode
                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white glow-red'
            }`}
          >
            <span>{submitting ? 'Authenticating...' : (isAdminMode ? 'Sign In as Admin' : 'Sign In')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Login Shortcuts */}
        <div className="pt-2 border-t border-gray-800 space-y-2">
          <p className="text-[10px] text-gray-500 font-bold uppercase text-center">Quick Demo Credentials</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={fillDemoUser}
              className="py-1.5 px-2 bg-[#0b0f19] hover:bg-gray-800 border border-gray-800 rounded-xl text-[11px] font-semibold text-gray-300"
            >
              Fill Demo User
            </button>
            <button
              onClick={fillDemoAdmin}
              className="py-1.5 px-2 bg-[#0b0f19] hover:bg-amber-950/40 border border-amber-900/60 rounded-xl text-[11px] font-semibold text-amber-400"
            >
              Fill Demo Admin
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 pt-1">
          Don't have an account?{' '}
          <Link to="/register" className="text-red-400 font-bold hover:underline">
            Register now
          </Link>
        </div>

      </div>

    </div>
  );
}
