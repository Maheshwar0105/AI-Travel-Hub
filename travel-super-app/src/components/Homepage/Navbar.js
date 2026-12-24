import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Bell, User, LogOut, Compass } from 'lucide-react';
import io from 'socket.io-client';
import { getStoredUser } from '../../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  
  const token = localStorage.getItem('token');
  const user = getStoredUser();

  useEffect(() => {
    // Theme setup
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }

    // Connect to Socket.io for live notifications
    if (token && user) {
      const socket = io('http://localhost:5000');
      socket.emit('joinUserRoom', user.id);

      socket.on('userNotification', (data) => {
        setNotifications((prev) => [data, ...prev]);
      });

      // Load initial notifications from API
      fetch('http://localhost:5000/api/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setNotifications(data);
      })
      .catch(err => console.error(err));

      return () => socket.disconnect();
    }
  }, [token]);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    localStorage.setItem('darkMode', nextDark);
    if (nextDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  const markNotificationsRead = () => {
    if (!token) return;
    fetch('http://localhost:5000/api/notifications/read-all', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(() => {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    })
    .catch(err => console.error(err));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="sticky top-0 z-50 glass shadow-sm px-6 py-3 flex justify-between items-center transition-all">
      <Link to="/" className="flex items-center gap-2 font-extrabold text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
        <Compass className="w-8 h-8 text-blue-500 animate-spin-slow" />
        <span>Gravity Travels</span>
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="font-medium hover:text-blue-500 transition-colors">Home</Link>
        <Link to="/about" className="font-medium hover:text-blue-500 transition-colors">About India</Link>
        {token && user?.role === 'admin' && (
          <Link to="/admin" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">Admin Dashboard</Link>
        )}

        {/* Dark/Light mode toggle */}
        <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle Theme">
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        {/* Notifications Icon & Dropdown */}
        {token && (
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                if (!showNotifDropdown) markNotificationsRead();
              }}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors relative"
            >
              <Bell className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4.5 h-4.5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center pulse-emerald">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifDropdown && (
              <div className="absolute right-0 mt-3 w-80 glass rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 py-3 z-50 animate-fade-in-down overflow-hidden">
                <div className="px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <h4 className="font-bold text-sm">Notifications</h4>
                  {unreadCount > 0 && <span className="text-xs text-rose-500 font-semibold">{unreadCount} new</span>}
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">No notifications yet</div>
                  ) : (
                    notifications.map((notif) => (
                      <div key={notif._id || Math.random()} className={`px-4 py-3 border-b border-slate-100 dark:border-slate-900 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors ${!notif.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''}`}>
                        <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">{notif.title}</p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{notif.message}</p>
                        <span className="text-[9px] text-slate-400 block mt-1">
                          {new Date(notif.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* User Account / Auth buttons */}
        {token && user ? (
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex items-center gap-2 pl-3 border-l border-slate-300 dark:border-slate-700 hover:text-blue-500 transition-colors">
              <User className="w-5 h-5" />
              <span className="font-semibold text-sm max-w-[100px] truncate">{user.name}</span>
            </Link>
            <button onClick={handleLogout} className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-full transition-all" title="Logout">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/signin" className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-all">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;