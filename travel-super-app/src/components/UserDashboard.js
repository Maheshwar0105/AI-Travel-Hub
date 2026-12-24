import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, Calendar, RefreshCw, XCircle, FileText, 
  Trash, Heart, PieChart as PieIcon, Compass 
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import axios from 'axios';
import Navbar from './Homepage/Navbar';
import { getStoredUser } from '../utils/auth';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [savedHotels, setSavedHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  // Date rescheduling
  const [reschedulingId, setReschedulingId] = useState(null);
  const [newCheckIn, setNewCheckIn] = useState('');

  const token = localStorage.getItem('token');
  const user = getStoredUser();

  useEffect(() => {
    if (!token || !user) {
      navigate('/signin');
      return;
    }
    fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const bookingsRes = await axios.get('http://localhost:5000/api/bookings/my-bookings', { headers });
      setBookings(bookingsRes.data);

      const savedRes = await axios.get('http://localhost:5000/api/users/saved-hotels', { headers });
      setSavedHotels(savedRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await axios.post(`http://localhost:5000/api/bookings/cancel/${bookingId}`, {}, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      alert('Booking cancelled successfully.');
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Cancellation failed.');
    }
  };

  const handleRescheduleSubmit = async (bookingId) => {
    if (!newCheckIn) return;
    try {
      await axios.post(`http://localhost:5000/api/bookings/reschedule/${bookingId}`, {
        newCheckIn
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      alert('Trip rescheduled successfully.');
      setReschedulingId(null);
      setNewCheckIn('');
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Rescheduling failed.');
    }
  };

  const handleRemoveWishlist = async (hotelId) => {
    try {
      await axios.post('http://localhost:5000/api/users/unsave-hotel', { hotelId }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setSavedHotels(prev => prev.filter(h => h._id !== hotelId));
    } catch (err) {
      console.error(err);
    }
  };

  // Prepare expense data for Recharts Pie Chart
  const getExpenseData = () => {
    const categories = {
      hotel: 0,
      flight: 0,
      train: 0,
      bus: 0,
      taxi: 0,
      bike: 0,
      car: 0,
      tour: 0
    };

    bookings.forEach(b => {
      if (b.status !== 'cancelled') {
        categories[b.type] += b.totalPrice;
      }
    });

    const colors = {
      hotel: '#3b82f6',
      flight: '#6366f1',
      train: '#10b981',
      bus: '#f59e0b',
      taxi: '#ec4899',
      bike: '#8b5cf6',
      car: '#14b8a6',
      tour: '#f43f5e'
    };

    return Object.keys(categories)
      .filter(key => categories[key] > 0)
      .map(key => ({
        name: key.toUpperCase(),
        value: categories[key],
        color: colors[key]
      }));
  };

  const expenseData = getExpenseData();

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500 font-semibold">Generating dashboard analytics & trips...</span>
        </div>
      </div>
    );
  }

  const activeBookings = bookings.filter(b => b.status !== 'cancelled');

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* User Header */}
        <div className="mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Namaste, {user?.name || 'Traveler'}!</h1>
            <p className="text-xs text-blue-100 mt-1">Manage your active itineraries, saved hotels, and expenses.</p>
          </div>
          <span className="bg-white/20 border border-white/20 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
            User Account
          </span>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left / Center column: Bookings */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="flex justify-between items-center bg-slate-100/40 dark:bg-slate-900/40 px-5 py-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <h2 className="font-extrabold text-base flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-500" /> Active Itineraries ({activeBookings.length})
              </h2>
            </div>

            {activeBookings.length === 0 ? (
              <div className="glass p-12 text-center rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
                <Compass className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-base font-bold">No active bookings found</h3>
                <p className="text-xs text-slate-500 mt-1">Ready for a holiday? Browse hotels or ask the AI Planner for help.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeBookings.map((booking) => (
                  <div 
                    key={booking._id} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {booking.type}
                        </span>
                        <h3 className="font-bold text-base mt-2 text-slate-800 dark:text-white">
                          {booking.details?.name || 'Booking ID: ' + booking.invoiceNumber}
                        </h3>
                        {booking.details?.roomType && <p className="text-xs text-slate-500">Room: {booking.details.roomType}</p>}
                        {booking.details?.source && (
                          <p className="text-xs text-slate-500 mt-1">
                            Route: {booking.details.source} ➡️ {booking.details.destination}
                          </p>
                        )}
                      </div>

                      <div className="text-right">
                        <span className="font-extrabold text-base block text-slate-850 dark:text-white">
                          ₹{booking.totalPrice?.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Invoice: {booking.invoiceNumber}</span>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded mt-2 inline-block ${
                          booking.status === 'rescheduled' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-500 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-slate-400" /> Start: {booking.checkInDate}
                      </span>
                      {booking.checkOutDate && booking.checkOutDate !== booking.checkInDate && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-slate-400" /> End: {booking.checkOutDate}
                        </span>
                      )}
                    </div>

                    {/* Reschedule forms */}
                    {reschedulingId === booking._id && (
                      <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block">Select New Start Date</label>
                          <input
                            type="date"
                            required
                            value={newCheckIn}
                            onChange={(e) => setNewCheckIn(e.target.value)}
                            className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white w-full sm:w-auto"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleRescheduleSubmit(booking._id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
                          >
                            Save Dates
                          </button>
                          <button
                            onClick={() => setReschedulingId(null)}
                            className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs px-4 py-2 rounded-xl transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                      <button
                        onClick={() => navigate(`/checkout?type=${booking.type}&id=${booking.serviceId}&price=${booking.totalPrice}&roomType=${booking.details.roomType}&checkIn=${booking.checkInDate}&checkOut=${booking.checkOutDate || booking.checkInDate}&days=${booking.details.days || 1}`)}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 hover:dark:bg-slate-700 font-bold text-[11px] px-3.5 py-2 rounded-xl shadow-sm flex items-center gap-1 transition-all"
                      >
                        <FileText className="w-3.5 h-3.5" /> Invoice Receipt
                      </button>

                      <button
                        onClick={() => setReschedulingId(booking._id)}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 hover:dark:bg-slate-700 font-bold text-[11px] px-3.5 py-2 rounded-xl shadow-sm flex items-center gap-1 transition-all"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Reschedule Date
                      </button>

                      <button
                        onClick={() => handleCancel(booking._id)}
                        className="bg-rose-50 dark:bg-rose-950/20 text-rose-600 hover:bg-rose-100 font-bold text-[11px] px-3.5 py-2 rounded-xl shadow-sm flex items-center gap-1 transition-all ml-auto"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Cancel Reservation
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Right column: Expense Analytics & Saved Wishlist */}
          <div className="space-y-6">
            
            {/* Expense Chart (PHASE 12 & 14) */}
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-4">
              <h3 className="font-extrabold text-base flex items-center gap-1.5">
                <PieIcon className="w-5 h-5 text-blue-500" /> Travel Expenses Chart
              </h3>

              {expenseData.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No expenses to display. Book a stay or flight to build stats.</p>
              ) : (
                <div className="space-y-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={expenseData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={3}
                        >
                          {expenseData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => `₹${v}`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Legends */}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    {expenseData.map((d, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                        <span className="font-semibold">{d.name}</span>
                        <span className="text-slate-400 ml-auto">₹{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Saved Wishlist (PHASE 12) */}
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-4">
              <h3 className="font-extrabold text-base flex items-center gap-1.5">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> Saved Hotels Wishlist
              </h3>

              {savedHotels.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">Your wishlist is currently empty.</p>
              ) : (
                <div className="space-y-3">
                  {savedHotels.map((hotel) => (
                    <div 
                      key={hotel._id}
                      className="flex gap-3 items-center justify-between bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-800"
                    >
                      <div 
                        onClick={() => navigate(`/hotels/${hotel._id}`)}
                        className="flex gap-2.5 items-center cursor-pointer flex-1 min-w-0"
                      >
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                          <img 
                            src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=100&q=80'} 
                            alt={hotel.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-800 dark:text-white truncate">{hotel.name}</h4>
                          <span className="text-[9px] text-slate-400 block">{hotel.city}, {hotel.state}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveWishlist(hotel._id)}
                        className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Remove"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </main>
    </div>
  );
};

export default UserDashboard;
