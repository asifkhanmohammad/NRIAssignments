import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { Utensils, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login({ email, password });
      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: 'Welcome Back!',
          text: `Signed in successfully as ${res.user.name}`,
          confirmButtonColor: '#f59e0b',
          timer: 1500,
          background: '#0f172a',
          color: '#f8fafc'
        });
        if (res.user.role === 'admin' || res.user.role === 'manager') {
          navigate('/dashboard');
        } else {
          navigate('/my-reservations');
        }
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: err.response?.data?.message || 'Invalid email or password',
        confirmButtonColor: '#ef4444',
        background: '#0f172a',
        color: '#f8fafc'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-800 p-8 shadow-2xl space-y-8">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl gold-gradient-bg p-0.5 mx-auto shadow-md">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Utensils className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold font-serif text-slate-100">Guest Sign In</h2>
          <p className="text-xs text-slate-400">Access your table reservations and guest profile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:opacity-95 transition flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-900 space-y-2">
          <p>
            Don't have an account yet?{' '}
            <Link to="/register" className="text-amber-400 font-semibold hover:underline">
              Create Account
            </Link>
          </p>
          <div className="text-[11px] text-slate-500 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
            <strong>Demo Accounts:</strong><br/>
            Admin: <code>admin@gourmetbistro.com</code> / <code>password123</code><br/>
            Customer: <code>john@example.com</code> / <code>password123</code>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
