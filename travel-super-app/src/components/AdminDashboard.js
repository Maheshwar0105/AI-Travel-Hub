import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart as BarIcon, Plus, Trash, Edit, Star, DollarSign, 
  TrendingUp, Compass, ShoppingBag, ShieldAlert, Award, Bell 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, Cell 
} from 'recharts';
import axios from 'axios';
import io from 'socket.io-client';
import Navbar from './Homepage/Navbar';
import { getStoredUser } from '../utils/auth';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live Socket Bookings Feed
  const [liveFeed, setLiveFeed] = useState([]);

  // Add Hotel Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Goa');
  const [price, setPrice] = useState(4500);
  const [description, setDescription] = useState('');
  const [amenities, setAmenities] = useState('Free WiFi, Swimming Pool, AC');

  const token = localStorage.getItem('token');
  const user = getStoredUser();

  useEffect(() => {
    if (!token || user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchAdminData();

    // Connect to Socket.io for live booking alert feed (PHASE 15)
    const socket = io('http://localhost:5000');
    socket.on('liveBooking', (data) => {
      setLiveFeed(prev => [data, ...prev].slice(0, 5)); // Keep last 5 booking logs
    });

    return () => socket.disconnect();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const analRes = await axios.get('http://localhost:5000/api/admin/analytics', { headers });
      setAnalytics(analRes.data);

      const searchRes = await axios.get('http://localhost:5000/api/services/search?type=hotel');
      setHotels(searchRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHotel = async (hotelId) => {
    if (!window.confirm('Delete this hotel permanently?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/hotels/${hotelId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      alert('Hotel deleted successfully.');
      setHotels(prev => prev.filter(h => h._id !== hotelId));
    } catch (err) {
      alert('Delete failed.');
    }
  };

  const handleAddHotelSubmit = async (e) => {
    e.preventDefault();
    try {
      const amsArray = amenities.split(',').map(a => a.trim());
      const response = await axios.post('http://localhost:5000/api/admin/hotels', {
        name,
        city,
        state,
        pricePerNight: parseFloat(price),
        description,
        amenities: amsArray,
        lat: 15.2 + Math.random() * 0.1,
        lng: 73.9 + Math.random() * 0.1,
        roomTypes: [
          { name: 'Deluxe Room', price: parseFloat(price), capacity: 2, available: 5 }
        ]
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      alert('Hotel added successfully!');
      setHotels(prev => [response.data, ...prev]);
      setShowAddForm(false);
      setName('');
      setCity('');
      setPrice(4500);
      setDescription('');
    } catch (err) {
      alert('Failed to register hotel.');
    }
  };

  if (loading || !analytics) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500 font-semibold">Retrieving admin controls & Recharts charts...</span>
        </div>
      </div>
    );
  }

  const chartColors = ['#3b82f6', '#6366f1', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Admin Header */}
        <div className="mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">System Administration</h1>
            <p className="text-xs text-emerald-100 mt-1">Supervise travel transactions, register properties, and check real-time Socket feeds.</p>
          </div>
          <span className="bg-white/20 border border-white/20 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
            Root Admin Access
          </span>
        </div>

        {/* Live Socket Feed Alert overlay (PHASE 15) */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-3xl text-white shadow-xl space-y-4">
            <h3 className="font-extrabold text-base flex items-center gap-2 text-emerald-400">
              <Bell className="w-5 h-5 animate-pulse" /> Live Bookings Feed (Socket.io Real-Time)
            </h3>
            
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {liveFeed.length === 0 ? (
                <div className="text-xs text-slate-400 italic py-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                  Listening for checkout logs on port 5000...
                </div>
              ) : (
                liveFeed.map((f, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs flex justify-between items-center animate-fade-in-down">
                    <div>
                      <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase mr-2">{f.type}</span>
                      <span className="font-bold">{f.name}</span> in <span className="text-emerald-400 font-bold">{f.city}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-extrabold text-white">₹{f.price}</span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">{new Date(f.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow flex flex-col justify-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Total Revenue</span>
              <span className="text-2xl font-extrabold text-slate-850 dark:text-white mt-1">
                ₹{analytics.totalRevenue?.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow flex flex-col justify-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Bookings Confirmed</span>
              <span className="text-2xl font-extrabold text-slate-850 dark:text-white mt-1">
                {analytics.totalBookings}
              </span>
            </div>
          </div>

        </div>

        {/* Recharts Analytics Charts (PHASE 14) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Revenue Monthly Area Chart */}
          <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-4">
            <h3 className="font-extrabold text-base flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5 text-blue-500" /> Monthly Revenue Trends
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.monthlyTrends}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#888888" fontSize={11} />
                  <YAxis stroke="#888888" fontSize={11} />
                  <Tooltip formatter={(v) => `₹${v}`} />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Split Bar Chart */}
          <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-4">
            <h3 className="font-extrabold text-base flex items-center gap-1.5">
              <BarIcon className="w-5 h-5 text-blue-500" /> Revenue Split by Service Category
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.categoryRevenue}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={11} />
                  <YAxis stroke="#888888" fontSize={11} />
                  <Tooltip formatter={(v) => `₹${v}`} />
                  <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]}>
                    {analytics.categoryRevenue.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={chartColors[idx % chartColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Hotel management list CRUD (PHASE 13) */}
        <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-extrabold text-lg">Registered Hotel Properties ({hotels.length})</h2>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Hotel
            </button>
          </div>

          {/* Add Hotel Drawer Form */}
          {showAddForm && (
            <form onSubmit={handleAddHotelSubmit} className="bg-slate-50 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-down text-xs">
              <h3 className="font-extrabold text-sm md:col-span-2 text-blue-500 uppercase tracking-wider">Register Property</h3>
              
              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Hotel Name</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Grand Taj Palace"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">City</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Panaji"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                >
                  <option value="Goa">Goa</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Delhi">Delhi</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Base Price Per Night (₹)</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="font-bold text-slate-400 uppercase">Amenities (Comma separated)</label>
                <input
                  type="text"
                  value={amenities}
                  onChange={(e) => setAmenities(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="font-bold text-slate-400 uppercase">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white h-24"
                />
              </div>

              <div className="md:col-span-2 flex gap-2 pt-2">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-all"
                >
                  Register Hotel
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Hotels Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-250 dark:border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                  <th className="py-3 px-4">Hotel Name</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Base Cost</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {hotels.map((hotel) => (
                  <tr key={hotel._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40">
                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-white">{hotel.name}</td>
                    <td className="py-3.5 px-4 text-slate-500">{hotel.city}, {hotel.state}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold">₹{hotel.pricePerNight}</td>
                    <td className="py-3.5 px-4">
                      <span className="flex items-center gap-0.5 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {hotel.rating}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button 
                        onClick={() => navigate(`/hotels/${hotel._id}`)}
                        className="p-1.5 text-slate-400 hover:text-blue-500 rounded transition-colors inline-block"
                        title="View Property details"
                      >
                        <Compass className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteHotel(hotel._id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 rounded transition-colors inline-block"
                        title="Delete Property"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;
