import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, MapPin, Sparkles, AlertCircle, ShoppingBag, Coffee, Plus, 
  ChevronRight, Calendar, Heart, ShieldAlert, Navigation, Trash 
} from 'lucide-react';
import axios from 'axios';
import Navbar from './Homepage/Navbar';
import { getStoredUser } from '../utils/auth';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  // Availability / Booking Form
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [availabilityMessage, setAvailabilityMessage] = useState('');

  // 360 Degree View Simulation
  const [show360, setShow360] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  // AI Sentiment analysis
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // Review Form
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const token = localStorage.getItem('token');
  const user = getStoredUser();

  // Leaflet map container ref
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const poiMarkersRef = useRef([]);
  const [poiFilters, setPoiFilters] = useState({
    food: true,
    atm: true,
    hospital: true,
    transport: true,
    tourism: false
  });

  useEffect(() => {
    fetchHotelDetails();
  }, [id]);

  useEffect(() => {
    // If hotel is loaded, trigger Leaflet initialization
    if (hotel && mapContainerRef.current) {
      initLeafletMap();
    }
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [hotel, show360]);

  useEffect(() => {
    if (mapInstanceRef.current && hotel) {
      updatePOIMarkers();
    }
  }, [poiFilters, hotel]);

  const fetchHotelDetails = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/services/hotels/${id}`);
      setHotel(res.data);
      if (res.data.roomTypes?.length > 0) {
        setSelectedRoom(res.data.roomTypes[0]);
      }
      // Trigger AI Review analysis
      fetchAIAnalysis();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAIAnalysis = async () => {
    setLoadingAI(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/ai/review-analyze/${id}`);
      setAiAnalysis(res.data);
    } catch (err) {
      console.error('AI Review analyzer failed:', err);
    } finally {
      setLoadingAI(false);
    }
  };

  // Helper to dynamically load Leaflet CDN assets and render the map
  const initLeafletMap = () => {
    if (window.L) {
      renderMap();
    } else {
      // Load Leaflet CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      // Load Leaflet JS
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => renderMap();
      document.head.appendChild(script);
    }
  };

  const updatePOIMarkers = () => {
    const map = mapInstanceRef.current;
    if (!map || !hotel) return;

    const L = window.L;
    if (!L) return;

    // Clear existing markers
    poiMarkersRef.current.forEach(marker => marker.remove());
    poiMarkersRef.current = [];

    const lat = hotel.lat || 15.2189;
    const lng = hotel.lng || 73.9312;

    const mockPOIs = [
      { name: 'Gourmet India Restaurant', lat: lat + 0.003, lng: lng - 0.002, category: 'food', icon: '🍔' },
      { name: 'Local Chai Tapri & Snacks', lat: lat - 0.002, lng: lng + 0.004, category: 'food', icon: '☕' },
      { name: 'SBI ATM & Cash Machine', lat: lat + 0.001, lng: lng + 0.005, category: 'atm', icon: '🏪' },
      { name: 'HDFC Bank & ATM', lat: lat - 0.003, lng: lng - 0.004, category: 'atm', icon: '💰' },
      { name: 'City Civil Hospital', lat: lat - 0.004, lng: lng + 0.003, category: 'hospital', icon: '🏥' },
      { name: 'Apollo Pharmacy & Clinic', lat: lat + 0.004, lng: lng - 0.003, category: 'hospital', icon: '💊' },
      { name: 'Local Metro & Bus Terminus', lat: lat + 0.005, lng: lng + 0.001, category: 'transport', icon: '🚌' },
      { name: 'Prepaid Taxi Stand', lat: lat - 0.001, lng: lng - 0.005, category: 'transport', icon: '🚖' },
      { name: 'Tourist Information Centre', lat: lat - 0.005, lng: lng - 0.006, category: 'tourism', icon: '🌴' }
    ];

    mockPOIs.forEach(poi => {
      if (poiFilters[poi.category]) {
        const poiIcon = L.divIcon({
          html: `<div class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 p-1.5 rounded-full shadow-md text-sm flex items-center justify-center">${poi.icon}</div>`,
          className: 'poi-icon',
          iconSize: [28, 28]
        });
        const marker = L.marker([poi.lat, poi.lng], { icon: poiIcon })
          .addTo(map)
          .bindPopup(`<b>${poi.name}</b><br/>Category: ${poi.category.toUpperCase()}`);
        poiMarkersRef.current.push(marker);
      }
    });
  };

  const renderMap = () => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const lat = hotel.lat || 15.2189;
    const lng = hotel.lng || 73.9312;

    const L = window.L;
    const map = L.map(mapContainerRef.current).setView([lat, lng], 14);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add main hotel marker
    const hotelIcon = L.divIcon({
      html: `<div class="bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-white"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg></div>`,
      className: 'custom-leaflet-icon',
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });
    L.marker([lat, lng], { icon: hotelIcon }).addTo(map).bindPopup(`<b>${hotel.name}</b>`).openPopup();

    updatePOIMarkers();
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert('Please Sign In to leave a review.');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await axios.post(`http://localhost:5000/api/services/hotels/${id}/reviews`, {
        rating: newRating,
        comment: newComment
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      setHotel(res.data);
      setNewComment('');
      fetchAIAnalysis(); // Recalculate AI score
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleBookingSubmit = () => {
    if (!token) {
      navigate('/signin');
      return;
    }
    if (!checkIn) {
      setAvailabilityMessage('Please select a check-in date');
      return;
    }

    const cIn = new Date(checkIn);
    const cOut = new Date(checkOut || checkIn);
    const days = Math.max(1, Math.round((cOut - cIn) / (1000 * 60 * 60 * 24))) || 1;
    const totalPrice = selectedRoom.price * days;

    navigate(`/checkout?type=hotel&id=${id}&roomType=${selectedRoom.name}&days=${days}&checkIn=${checkIn}&checkOut=${checkOut || checkIn}&price=${totalPrice}`);
  };

  // 360 degree drag event handlers
  const handleDragStart = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX || e.touches?.[0]?.clientX || 0;
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const x = e.clientX || e.touches?.[0]?.clientX || 0;
    const diff = x - dragStartX.current;
    
    // Increment frame simulation index based on drag difference
    setDragOffset(prev => (prev - Math.round(diff / 5) + 360) % 360);
    dragStartX.current = x;
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500 font-semibold">Loading hotel details & interactive map...</span>
        </div>
      </div>
    );
  }

  if (!hotel) return <div className="text-center p-12">Hotel not found.</div>;

  // Simulate 360° frame image shift
  const simulated360Images = [
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
  ];
  const active360ImageIdx = Math.floor(dragOffset / 120) % 3;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header Breadcrumbs & Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
              {hotel.state} <ChevronRight className="w-3 h-3" /> {hotel.city}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">{hotel.name}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
              <MapPin className="w-4 h-4 text-rose-500" /> Lat: {hotel.lat}, Lng: {hotel.lng}
            </p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setShow360(!show360)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>{show360 ? 'Close 360° Room' : 'Simulated 360° Tour'}</span>
            </button>
          </div>
        </div>

        {/* Gallery or 360 drag simulation (PHASE 8 & 20) */}
        <div className="relative h-[450px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl mb-8">
          <AnimatePresence mode="wait">
            {show360 ? (
              <motion.div 
                key="360"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
              >
                <img 
                  src={simulated360Images[active360ImageIdx]} 
                  alt="360 View" 
                  className="w-full h-full object-cover pointer-events-none filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex flex-col justify-end items-center p-6 pointer-events-none">
                  <span className="bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs px-4 py-2 rounded-full flex items-center gap-1.5 font-bold">
                    👈 Drag Left / Right to Spin Room View 👉
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="gallery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full"
              >
                <img 
                  src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left / Middle: Description & Reviews */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description & Amenities */}
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
              <h2 className="font-extrabold text-lg mb-3">About the Property</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {hotel.description || 'Welcome to this beautiful estate. Positioned in a pristine sector with premium gardens, spa retreats, and dining configurations.'}
              </p>
              
              <h3 className="font-bold text-sm mb-3">Hotel Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {hotel.amenities?.map((am, idx) => (
                  <span key={idx} className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900 text-xs px-3.5 py-1.5 rounded-xl font-semibold">
                    {am}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Review Analyzer Summary (PHASE 9) */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/20 p-6 rounded-3xl border border-blue-200/50 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-extrabold text-base flex items-center gap-1.5 text-blue-800 dark:text-blue-400">
                  <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" /> AI Review Sentiment Summary
                </h3>
                {loadingAI && <span className="text-[10px] text-slate-400">Analyzing...</span>}
              </div>

              {aiAnalysis ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Gauge */}
                  <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/50">
                    <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                      {Math.round((aiAnalysis.sentimentScore + 1) * 50)}%
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Sentiment Score</span>
                  </div>

                  <div className="flex flex-col justify-center gap-1 sm:col-span-2">
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span>Positive feedback</span>
                      <span className="text-emerald-500">{aiAnalysis.positivePercent}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${aiAnalysis.positivePercent}%` }}></div>
                    </div>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-3 leading-relaxed">
                      "{aiAnalysis.summary}"
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-500">Wait, loading AI sentiment review summary.</div>
              )}
            </div>

            {/* Interactive map (PHASE 7) */}
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-extrabold text-lg mb-1">Interactive Map & Nearby POIs</h3>
                  <p className="text-xs text-slate-400">View location context including local transport, hospitals, restaurants, and sights</p>
                </div>
                {/* POI Layer Toggles */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: 'food', label: 'Restaurants', icon: '🍴' },
                    { key: 'atm', label: 'ATMs', icon: '🏪' },
                    { key: 'hospital', label: 'Hospitals', icon: '🏥' },
                    { key: 'transport', label: 'Transit', icon: '🚌' },
                    { key: 'tourism', label: 'Sights', icon: '🌴' }
                  ].map(filter => (
                    <button
                      key={filter.key}
                      onClick={() => setPoiFilters(prev => ({ ...prev, [filter.key]: !prev[filter.key] }))}
                      className={`text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1 transition-all shadow-sm active:scale-95 ${
                        poiFilters[filter.key]
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850'
                      }`}
                    >
                      <span>{filter.icon}</span>
                      <span>{filter.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Leaflet map frame */}
              <div className="relative">
                <div 
                  ref={mapContainerRef} 
                  className="w-full h-80 bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300/40 dark:border-slate-800 z-10"
                ></div>
              </div>
            </div>

            {/* Reviews list & new review form */}
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-6">
              <h3 className="font-extrabold text-lg">Reviews ({hotel.reviews?.length || 0})</h3>
              
              {/* Form */}
              {token ? (
                <form onSubmit={handleReviewSubmit} className="space-y-4 bg-slate-50/50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-xs uppercase text-slate-400">Add a Review</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">Rating:</span>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(parseInt(e.target.value))}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 text-xs"
                    >
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                      <option value="2">2 Stars</option>
                      <option value="1">1 Star</option>
                    </select>
                  </div>
                  
                  <textarea
                    required
                    placeholder="Tell us what you liked or disliked about this stay..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white h-24"
                  />

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {submittingReview ? 'Submitting...' : 'Post Review'}
                  </button>
                </form>
              ) : (
                <div className="text-xs text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center">
                  Please <span className="text-blue-500 font-bold hover:underline cursor-pointer" onClick={() => navigate('/signin')}>Sign In</span> to leave a review and post sentiment flags.
                </div>
              )}

              {/* List */}
              <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
                {hotel.reviews?.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No reviews yet. Be the first to add one!</p>
                ) : (
                  hotel.reviews.map((rev, idx) => (
                    <div key={idx} className={`pt-4 ${idx === 0 ? 'pt-0 border-t-0' : ''}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm">{rev.userName || 'Anonymous Guest'}</h4>
                          <div className="flex gap-0.5 text-xs text-amber-500 mt-0.5">
                            {[...Array(Math.floor(rev.rating || 5))].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-400">{new Date(rev.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{rev.comment}</p>
                      {rev.sentimentScore !== undefined && (
                        <span className="inline-flex items-center gap-1 mt-2 text-[9px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">
                          AI Sentiment Score: {rev.sentimentScore}
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right sidebar: Booking availability engine (PHASE 8 & 15) */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-lg sticky top-24">
              <h3 className="font-extrabold text-lg mb-4">Book Room</h3>
              
              <div className="space-y-4">
                {/* Check In */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Check-in Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                  />
                </div>

                {/* Check Out */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Check-out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                  />
                </div>

                {/* Room type selection */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Room Categories</span>
                  <div className="space-y-2">
                    {hotel.roomTypes?.map((room, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setSelectedRoom(room)}
                        className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                          selectedRoom?.name === room.name 
                            ? 'border-blue-500 bg-blue-50/30 dark:bg-blue-950/20' 
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex justify-between items-center font-bold">
                          <span>{room.name}</span>
                          <span className="text-blue-600 dark:text-blue-400">₹{room.price}/night</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
                          <span>Max Capacity: {room.capacity} Guests</span>
                          <span className={`${room.available > 0 ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}`}>
                            {room.available > 0 ? `${room.available} Left` : 'Sold Out'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {availabilityMessage && (
                  <div className="text-xs text-rose-500 flex items-center gap-1 mt-2">
                    <AlertCircle className="w-4 h-4" /> {availabilityMessage}
                  </div>
                )}

                {/* CTA */}
                <button
                  onClick={handleBookingSubmit}
                  disabled={!selectedRoom || selectedRoom.available <= 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl py-4 flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <span>Proceed to Checkout</span>
                </button>
              </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};

export default HotelDetails;
