import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Compass } from 'lucide-react';
import axios from 'axios';
import Navbar from './Navbar';

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('user@travel.com'); // pre-filled with seed for quick test
  const [password, setPassword] = useState('password123'); // pre-filled
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950/20">
        <div className="w-full max-w-md glass p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-2xl space-y-6">
          
          <div className="text-center">
            <Compass className="w-10 h-10 text-blue-500 mx-auto animate-spin-slow mb-3" />
            <h2 className="text-2xl font-extrabold tracking-tight">Sign In</h2>
            <p className="text-xs text-slate-400 mt-1">Unlock AI Travel Planning and secure booking checkouts.</p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
              />
            </div>

            {errorMsg && <p className="text-rose-500 text-xs font-semibold">{errorMsg}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-750 text-white font-extrabold rounded-2xl py-3.5 flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer text-sm"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>
          </form>

          {/* Quick Sandbox info */}
          <div className="bg-slate-100 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800 flex items-start gap-2 text-[10px] text-slate-400 leading-normal">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <div>
              <p className="font-bold text-slate-500">Demo accounts pre-seeded:</p>
              <p>User: user@travel.com / password123</p>
              <p>Admin: admin@travel.com / password123</p>
            </div>
          </div>

          <div className="text-center text-xs pt-2">
            <span className="text-slate-400">Don't have an account? </span>
            <Link to="/register" className="text-blue-500 font-bold hover:underline">Register Here</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignIn;