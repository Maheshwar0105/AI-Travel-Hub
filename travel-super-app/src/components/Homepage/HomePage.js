import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hotel as HotelIcon, Plane, Train, Bus, Car, Bike, Briefcase, Navigation, Search, MapPin, 
  Calendar, Users, ArrowRight, ShieldCheck, Clock, Award, Star, Compass, Map, Sparkles
} from 'lucide-react';
import axios from 'axios';
import Navbar from './Navbar';
import AIAssistant from '../AIAssistant';
import PremiumUtilities from '../PremiumUtilities';
import LocationAutocomplete from '../LocationAutocomplete';

const HomePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('hotel');
  
  // Search state
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2 Guests');

  // Geolocation State (PHASE 2 / LOCATION INTELLIGENCE)
  const [coords, setCoords] = useState({ lat: 28.6139, lng: 77.2090 }); // Default Delhi
  const [currentCity, setCurrentCity] = useState('New Delhi');
  const [currentState, setCurrentState] = useState('Delhi');
  const [locationStatus, setLocationStatus] = useState('Detecting...');
  
  // Nearby search outcomes
  const [nearbyHotels, setNearbyHotels] = useState([]);
  const [nearbyAttractions, setNearbyAttractions] = useState([]);
  const [nearbyTerminals, setNearbyTerminals] = useState([]);
  const [loadingNearby, setLoadingNearby] = useState(false);
  const [nearbyRadius, setNearbyRadius] = useState(10);
  const [nearbySort, setNearbySort] = useState('distance');
  const [activeNearbyTab, setActiveNearbyTab] = useState('hotel');

  const tabs = [
    { id: 'hotel', label: 'Hotels', icon: HotelIcon },
    { id: 'flight', label: 'Flights', icon: Plane },
    { id: 'train', label: 'Trains', icon: Train },
    { id: 'bus', label: 'Buses', icon: Bus },
    { id: 'car', label: 'Cars', icon: Car },
    { id: 'bike', label: 'Bikes', icon: Bike },
    { id: 'tour', label: 'Tours', icon: Briefcase }
  ];

  // Geolocation trigger on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng });
          setLocationStatus('Detected');
          
          // Reverse geocode simulation to match baseline coordinates
          const knownCities = [
            { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.68, lng: 83.21 },
            { name: 'Guwahati', state: 'Assam', lat: 26.14, lng: 91.73 },
            { name: 'Patna', state: 'Bihar', lat: 25.59, lng: 85.13 },
            { name: 'North Goa', state: 'Goa', lat: 15.55, lng: 73.75 },
            { name: 'South Goa', state: 'Goa', lat: 15.21, lng: 73.93 },
            { name: 'Ahmedabad', state: 'Gujarat', lat: 23.02, lng: 72.57 },
            { name: 'Gurugram', state: 'Haryana', lat: 28.45, lng: 77.02 },
            { name: 'Shimla', state: 'Himachal Pradesh', lat: 31.10, lng: 77.17 },
            { name: 'Ranchi', state: 'Jharkhand', lat: 23.34, lng: 85.30 },
            { name: 'Bengaluru', state: 'Karnataka', lat: 12.97, lng: 77.59 },
            { name: 'Kochi', state: 'Kerala', lat: 9.93, lng: 76.26 },
            { name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.25, lng: 77.41 },
            { name: 'Mumbai', state: 'Maharashtra', lat: 19.07, lng: 72.87 },
            { name: 'Chennai', state: 'Tamil Nadu', lat: 13.08, lng: 80.27 },
            { name: 'Hyderabad', state: 'Telangana', lat: 17.38, lng: 78.48 },
            { name: 'Agra', state: 'Uttar Pradesh', lat: 27.17, lng: 78.00 },
            { name: 'Nainital', state: 'Uttarakhand', lat: 29.39, lng: 79.45 },
            { name: 'Kolkata', state: 'West Bengal', lat: 22.57, lng: 88.36 }
          ];
          
          let closest = knownCities[0];
          let minDist = 99999;
          knownCities.forEach(c => {
            const d = Math.sqrt((c.lat - lat)**2 + (c.lng - lng)**2);
            if (d < minDist) {
              minDist = d;
              closest = c;
            }
          });
          
          setCurrentCity(closest.name);
          setCurrentState(closest.state);
          fetchNearby(lat, lng, nearbyRadius, nearbySort);
        },
        (error) => {
          console.warn('Geolocation blocked. Defaulting to New Delhi, Delhi.');
          setLocationStatus('Blocked/Defaulted');
          setCurrentCity('New Delhi');
          setCurrentState('Delhi');
          fetchNearby(28.6139, 77.2090, nearbyRadius, nearbySort);
        }
      );
    } else {
      setLocationStatus('Not Supported');
      fetchNearby(28.6139, 77.2090, nearbyRadius, nearbySort);
    }
  }, [nearbyRadius, nearbySort]);

  const fetchNearby = async (lat, lng, rad, sort) => {
    setLoadingNearby(true);
    try {
      const res = await axios.get('http://localhost:5000/api/services/nearby', {
        params: { lat, lng, radius: rad, sortBy: sort }
      });
      setNearbyHotels(res.data.hotels);
      setNearbyAttractions(res.data.attractions);
      setNearbyTerminals(res.data.terminals);
    } catch (err) {
      console.error('Nearby fetch failed:', err);
    } finally {
      setLoadingNearby(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirect transport modes to Route Planner
    if (['flight', 'train', 'bus'].includes(activeTab) && source && destination) {
      navigate(`/route-planner?from=${source}&to=${destination}`);
    } else {
      navigate(`/search?type=${activeTab}&source=${source}&destination=${destination}&date=${date}&guests=${guests}`);
    }
  };

  const popularDestinations = [
    { name: 'Goa', image: '/Goa.avif', state: 'Goa', desc: 'Beaches, parties, and shacks' },
    { name: 'Munnar', image: '/Munnar.jpeg', state: 'Kerala', desc: 'Mist-filled tea estates' },
    { name: 'Jaipur', image: '/jaipur.jpg', state: 'Rajasthan', desc: 'Royal forts and Havelis' },
    { name: 'Nainital', image: '/Nainital.jpg', state: 'Uttarakhand', desc: 'Serene mountain lakes' }
  ];

  const trendingCities = [
    { name: 'Bengaluru', image: '/banglore.jpg', state: 'Karnataka', tag: 'Tech & Gardens' },
    { name: 'New Delhi', image: '/new_delhi.jpg', state: 'Delhi', tag: 'Historic CP Trails' },
    { name: 'Mumbai', image: '/mumbai.jpg', state: 'Maharashtra', tag: 'Marine Drive Gateway' },
    { name: 'Pondicherry', image: '/Pondicherry.avif', state: 'Puducherry', tag: 'French Colony Aesthetic' }
  ];

  const travelDeals = [
    { title: 'Monsoon Goa Escape', discount: '35% OFF', desc: 'Luxury resort stays in South Goa with free scuba diving sessions.', code: 'RAINYGOA', bg: 'from-blue-600 to-cyan-500' },
    { title: 'Kerala Backwater Retreat', discount: '₹4,000 Flat Off', desc: 'Cozy private houseboats including traditional fish meals.', code: 'KERALAFUN', bg: 'from-emerald-600 to-teal-500' },
    { title: 'Himalayan Trekking Special', discount: 'Buy 1 Get 1 Free', desc: 'Guided groups in Nainital and Bhimtal mountain paths.', code: 'PEAKTRIP', bg: 'from-indigo-600 to-purple-500' }
  ];

  const blogs = [
    { title: '10 Offbeat Places to Visit in Himachal Pradesh', date: 'June 10, 2026', read: '5 min read', desc: 'Skip the crowd at Shimla and discover these hidden eco-villages surrounded by pines.' },
    { title: 'A Foodie\'s Guide to Street Food in Chandni Chowk', date: 'June 02, 2026', read: '8 min read', desc: 'The absolute best shops for rabri, paranthas, and spicy aloo tikki in Old Delhi.' },
    { title: 'Experiencing the French Quarter in Puducherry', date: 'May 28, 2026', read: '4 min read', desc: 'How to spend 48 hours renting bicycles, visiting cafes, and enjoying Auroville.' }
  ];

  const testimonials = [
    { name: 'Rohan Deshmukh', role: 'Frequent Traveler', quote: 'The AI Itinerary Planner generated a perfect 5-day route for my family. The recommended hotels matched our budget perfectly!', stars: 5 },
    { name: 'Ananya Sen', role: 'Digital Nomad', quote: 'Extremely smooth interface. Booking flights and renting Activas in North Goa took less than 2 minutes. Glassmorphic UI is gorgeous.', stars: 5 }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[650px] bg-gradient-to-tr from-slate-900 via-slate-800 to-blue-950 text-white flex flex-col justify-center items-center px-4">
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl z-10"
        >
          <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 mb-4">
            <Sparkles className="w-3.5 h-3.5 fill-current text-amber-400" /> Gravity Travel Super Platform
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-blue-300 bg-clip-text text-transparent">
            Plan, Search, & Book <br/>Your Next Indian Adventure
          </h1>
          <p className="text-sm md:text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            Experience hotel reservations, flights, trains, rentals, and customized AI travel itineraries all under a single dashboard.
          </p>
        </motion.div>

        {/* Tabbed Search Bar (PHASE 2) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative w-full max-w-5xl glass dark:glass p-6 rounded-3xl shadow-2xl z-20 border border-white/20"
        >
          {/* Tabs header */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-4 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSource('');
                    setDestination('');
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105' 
                      : 'hover:bg-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Conditional input fields depending on service type */}
            {['flight', 'train', 'bus', 'taxi'].includes(activeTab) ? (
              <>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-300 flex items-center gap-1">
                    <Navigation className="w-3 h-3 text-blue-400" />{' '}
                    {activeTab === 'flight'
                      ? 'From Airport / City'
                      : activeTab === 'train'
                      ? 'From Railway Station / City'
                      : activeTab === 'bus'
                      ? 'From Bus Stand / City'
                      : 'From State/City'}
                  </label>
                  <LocationAutocomplete
                    required
                    value={source}
                    onChange={setSource}
                    mode={activeTab}
                    placeholder={
                      activeTab === 'flight'
                        ? 'Airport or city (e.g. Ranchi, IXR)'
                        : activeTab === 'train'
                        ? 'Station or city (e.g. Ranchi, RNC)'
                        : activeTab === 'bus'
                        ? 'Bus stand or city (e.g. Ranchi)'
                        : 'Source city (e.g. Ranchi)'
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-rose-400" />{' '}
                    {activeTab === 'flight'
                      ? 'To Airport / City'
                      : activeTab === 'train'
                      ? 'To Railway Station / City'
                      : activeTab === 'bus'
                      ? 'To Bus Stand / City'
                      : 'To State/City'}
                  </label>
                  <LocationAutocomplete
                    required
                    value={destination}
                    onChange={setDestination}
                    mode={activeTab}
                    placeholder={
                      activeTab === 'flight'
                        ? 'Airport or city (e.g. Delhi, DEL)'
                        : activeTab === 'train'
                        ? 'Station or city (e.g. New Delhi, NDLS)'
                        : activeTab === 'bus'
                        ? 'Bus stand or city (e.g. Delhi ISBT)'
                        : 'Destination (e.g. Delhi)'
                    }
                  />
                </div>
              </>
            ) : (
              <div className="space-y-1 md:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-300 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-rose-400" />{' '}
                  {activeTab === 'hotel' ? 'Hotel Name / City / State' : 'Destination State / City'}
                </label>
                <LocationAutocomplete
                  required
                  value={destination}
                  onChange={setDestination}
                  mode={activeTab}
                  nearbyHotels={activeTab === 'hotel' ? nearbyHotels : []}
                  onSelectHotel={(hotel) => navigate(`/hotels/${hotel._id}`)}
                  placeholder={
                    activeTab === 'hotel'
                      ? 'Search hotel, city, or state (e.g. Goa, Ranchi, Grand)'
                      : activeTab === 'car'
                      ? 'Pickup city for car rental (e.g. Goa, Bengaluru)'
                      : activeTab === 'bike'
                      ? 'Pickup city for bike rental (e.g. Goa, Manali)'
                      : 'Where are you going? (e.g. Kerala, Goa, Munnar)'
                  }
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-300 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-emerald-400" /> Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:bg-white/20 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-300 flex items-center gap-1">
                <Users className="w-3 h-3 text-amber-400" /> Rooms / Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:bg-white/20 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="1 Guest" className="text-slate-900">1 Guest</option>
                <option value="2 Guests" className="text-slate-900">2 Guests</option>
                <option value="4 Guests" className="text-slate-900">4 Guests (Family)</option>
                <option value="Group" className="text-slate-900">Group Travel</option>
              </select>
            </div>

            <div className="md:col-span-4 mt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl py-4 flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95"
              >
                <Search className="w-5 h-5" />
                <span>Search Anything Anywhere</span>
              </button>
            </div>
          </form>
        </motion.div>
      </section>

      {/* Geolocation "Near Me" panel & Premium Utilities Grid (LOCATION INTELLIGENCE & PREMIUM FEATURES) */}
      <section className="py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Near Me Column */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-lg space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-blue-500 font-extrabold text-[10px] uppercase flex items-center gap-1">
                <Map className="w-4 h-4" /> Detected Location Status: {locationStatus}
              </span>
              <h2 className="text-xl font-extrabold tracking-tight mt-1">
                Explore Near Me ({currentCity}, {currentState})
              </h2>
            </div>

            <div className="flex gap-2">
              {/* Radius Filter */}
              <select
                value={nearbyRadius}
                onChange={(e) => setNearbyRadius(parseInt(e.target.value))}
                className="bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none dark:text-white"
              >
                <option value="2">2 km</option>
                <option value="5">5 km</option>
                <option value="10">10 km</option>
                <option value="25">25 km</option>
              </select>
              {/* Sort selector */}
              <select
                value={nearbySort}
                onChange={(e) => setNearbySort(e.target.value)}
                className="bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none dark:text-white"
              >
                <option value="distance">Sort by Distance</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="ratingDesc">Rating: High to Low</option>
              </select>
            </div>
          </div>

          {/* Near me tabs */}
          <div className="flex gap-2 text-xs">
            <button 
              onClick={() => setActiveNearbyTab('hotel')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeNearbyTab === 'hotel' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Hotels & Resorts
            </button>
            <button 
              onClick={() => setActiveNearbyTab('attraction')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeNearbyTab === 'attraction' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Attractions
            </button>
            <button 
              onClick={() => setActiveNearbyTab('terminal')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeNearbyTab === 'terminal' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Terminals
            </button>
          </div>

          {/* Near me list */}
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
            {loadingNearby ? (
              <div className="text-center py-12 text-xs text-slate-400">Loading nearby services...</div>
            ) : activeNearbyTab === 'hotel' ? (
              nearbyHotels.length === 0 ? (
                <p className="text-center text-xs text-slate-400 py-12">No hotels found within {nearbyRadius} km.</p>
              ) : (
                nearbyHotels.map(h => (
                  <div key={h._id} className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-2xl flex justify-between items-center text-xs border border-slate-100 dark:border-slate-850 hover:border-slate-200 transition-colors">
                    <div>
                      <h4 className="font-extrabold text-slate-800 dark:text-white">{h.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {h.rating} • {h.distanceKm} km away
                      </p>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div>
                        <span className="font-black text-sm block">₹{h.pricePerNight}</span>
                        <span className="text-[9px] text-slate-400 block">/night</span>
                      </div>
                      <button 
                        onClick={() => navigate(`/hotels/${h._id}`)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg text-[10px]"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))
              )
            ) : activeNearbyTab === 'attraction' ? (
              nearbyAttractions.length === 0 ? (
                <p className="text-center text-xs text-slate-400 py-12">No attractions found within {nearbyRadius} km.</p>
              ) : (
                nearbyAttractions.map(a => (
                  <div key={a._id} className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-2xl flex justify-between items-center text-xs border border-slate-100 dark:border-slate-850">
                    <div>
                      <h4 className="font-extrabold text-slate-800 dark:text-white">{a.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1">{a.category} • {a.distanceKm} km away</p>
                    </div>
                    <span className="bg-blue-50 dark:bg-blue-950 text-blue-500 font-bold px-2 py-1 rounded-lg text-[9px]">
                      ⭐ {a.rating}
                    </span>
                  </div>
                ))
              )
            ) : (
              nearbyTerminals.length === 0 ? (
                <p className="text-center text-xs text-slate-400 py-12">No transit stations detected.</p>
              ) : (
                nearbyTerminals.map((t, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-2xl flex justify-between items-center text-xs border border-slate-100 dark:border-slate-850">
                    <div>
                      <h4 className="font-extrabold text-slate-800 dark:text-white">{t.name}</h4>
                      <span className="text-[10px] text-slate-400 mt-1 block">{t.category}</span>
                    </div>
                    <span className="font-bold text-slate-500 text-[10px]">
                      📍 {t.distanceKm} km
                    </span>
                  </div>
                ))
              )
            )}
          </div>
        </div>

        {/* Premium Utilities Tab Column */}
        <PremiumUtilities />

      </section>

      {/* Popular Destinations */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Popular Tourist Hubs</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Explore top-rated Indian states and landmarks recommended by our travelers</p>
          </div>
          <button onClick={() => navigate('/search')} className="text-blue-500 text-xs font-bold flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {popularDestinations.map((dest, idx) => (
            <div 
              key={idx}
              onClick={() => navigate(`/search?destination=${dest.name}`)}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80';
                  }}
                />
                <span className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {dest.state}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-base">{dest.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal">{dest.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Cities */}
      <section className="bg-slate-100/40 dark:bg-slate-950/20 py-16 px-6 border-y border-slate-200/40 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Trending Indian Cities</h2>
            <p className="text-slate-500 mt-1">Stops that are getting popular for holidays, business retreats, and food tours</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingCities.map((city, idx) => (
              <div 
                key={idx}
                onClick={() => navigate(`/search?destination=${city.name}`)}
                className="group relative cursor-pointer h-72 rounded-3xl overflow-hidden shadow-lg border border-transparent dark:border-slate-800"
              >
                <img 
                  src={city.image} 
                  alt={city.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[10px] text-blue-300 font-extrabold uppercase tracking-wider mb-1">{city.state}</span>
                  <h3 className="text-white font-extrabold text-lg">{city.name}</h3>
                  <p className="text-slate-300 text-xs mt-1 leading-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300">{city.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Deals */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Hot Travel Deals</h2>
          <p className="text-slate-500 mt-1">Book early and save up on hotel stays, packages, and group transport</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {travelDeals.map((deal, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-3xl bg-gradient-to-br ${deal.bg} text-white shadow-xl flex flex-col justify-between h-64 border border-white/10`}
            >
              <div>
                <span className="bg-white/20 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                  {deal.discount}
                </span>
                <h3 className="font-extrabold text-xl mt-4 leading-tight">{deal.title}</h3>
                <p className="text-xs text-white/85 mt-2 leading-relaxed">{deal.desc}</p>
              </div>

              <div className="flex justify-between items-center mt-4 bg-white/10 p-3 rounded-2xl">
                <div>
                  <span className="text-[10px] text-white/70 block uppercase font-bold">Use Coupon Code</span>
                  <span className="font-mono font-extrabold text-sm tracking-wider">{deal.code}</span>
                </div>
                <button 
                  onClick={() => navigate('/search')}
                  className="bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold px-4 py-2 rounded-xl transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="bg-slate-100 dark:bg-slate-900/40 py-16 px-6 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 mb-4 shadow">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-base">Secure Bookings</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">AI Powered Fraud Detection protects credit card & wallet payments from security risks.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 mb-4 shadow">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-base">Instant Scheduling</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">Book hotels, flights, and bike rentals instantly. Cancel or reschedule dates in one tap.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 mb-4 shadow">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-base">AI Recommendations</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">Custom collaborative filtering suggests destinations and packages matching your past choices.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Customer Testimonials</h2>
          <p className="text-slate-500 mt-1">What our community of travelers say about the Super App</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, idx) => (
            <div key={idx} className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
              <div className="flex gap-1 mb-4">
                {[...Array(test.stars)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <p className="italic text-slate-600 dark:text-slate-300 text-xs leading-relaxed">"{test.quote}"</p>
              <div className="mt-4 flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center font-bold text-xs uppercase text-slate-700">
                  {test.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-xs">{test.name}</h4>
                  <span className="text-[10px] text-slate-400">{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Travel Blogs */}
      <section className="bg-slate-100/40 dark:bg-slate-950/20 py-16 px-6 border-t border-slate-200/40 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Travel Blogs & Guides</h2>
            <p className="text-slate-500 mt-1">Get inspired with smart travel tips, packing guides, and route itineraries</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((blog, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex gap-2 text-[10px] text-slate-400 mb-3">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.read}</span>
                  </div>
                  <h3 className="font-bold text-base hover:text-blue-500 cursor-pointer">{blog.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{blog.desc}</p>
                </div>
                <button className="text-blue-500 text-xs font-bold mt-4 flex items-center gap-1 hover:underline self-start">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="glass p-8 md:p-12 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-2xl text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Get Travel Deal Alerts</h2>
          <p className="text-xs md:text-sm text-slate-500 mt-2 max-w-lg mx-auto">
            Subscribe to our weekly newsletter and receive coupon codes, seasonal hotel discounts, and new AI updates.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-blue-500" />
            <span className="font-extrabold text-white text-lg">Gravity Travels</span>
          </div>
          <p className="text-xs">© 2026 Gravity Travels & Hospitality. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating AI Assistant Widget */}
      <AIAssistant />
    </div>
  );
};

export default HomePage;