import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plane, Train, Bus, Car, Bike, ArrowLeftRight, Navigation, MapPin, 
  Search, ShieldCheck, Compass, ArrowLeft, Clock, Info, CheckCircle, Sparkles 
} from 'lucide-react';
import axios from 'axios';
import Navbar from './Homepage/Navbar';
import LocationAutocomplete from './LocationAutocomplete';

const RoutePlanner = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const [from, setFrom] = useState(queryParams.get('from') || 'Ranchi');
  const [to, setTo] = useState(queryParams.get('to') || 'Delhi');

  const [routeData, setRouteData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (routeData && mapContainerRef.current) {
      initRouteMap();
    }
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [routeData]);

  const initRouteMap = () => {
    if (window.L) {
      renderRouteMap();
    } else {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => renderRouteMap();
      document.head.appendChild(script);
    }
  };

  const renderRouteMap = () => {
    if (!mapContainerRef.current || !routeData || !routeData.routeSummary) return;

    const summary = routeData.routeSummary;
    const fromCoords = summary.fromCoords;
    const toCoords = summary.toCoords;

    if (!fromCoords || !toCoords) return;

    const L = window.L;
    if (!L) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current).setView([fromCoords.lat, fromCoords.lng], 6);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const srcIcon = L.divIcon({
      html: `<div class="bg-blue-600 text-white p-1 rounded-full shadow-lg border-2 border-white flex items-center justify-center font-bold text-[10px] w-6 h-6">S</div>`,
      className: 'custom-map-marker',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    L.marker([fromCoords.lat, fromCoords.lng], { icon: srcIcon })
      .addTo(map)
      .bindPopup(`<b>Source:</b> ${summary.from}`)
      .openPopup();

    const destIcon = L.divIcon({
      html: `<div class="bg-rose-600 text-white p-1 rounded-full shadow-lg border-2 border-white flex items-center justify-center font-bold text-[10px] w-6 h-6">D</div>`,
      className: 'custom-map-marker',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    L.marker([toCoords.lat, toCoords.lng], { icon: destIcon })
      .addTo(map)
      .bindPopup(`<b>Destination:</b> ${summary.to}`);

    if (summary.routeGeometry && summary.routeGeometry.length > 0) {
      const latLngs = summary.routeGeometry.map(coord => [coord[1], coord[0]]);
      const polyline = L.polyline(latLngs, { color: '#2563eb', weight: 4, opacity: 0.8 }).addTo(map);
      map.fitBounds(polyline.getBounds(), { padding: [30, 30] });
    } else {
      const latLngs = [
        [fromCoords.lat, fromCoords.lng],
        [toCoords.lat, toCoords.lng]
      ];
      const polyline = L.polyline(latLngs, { color: '#e11d48', weight: 3, dashArray: '5, 5' }).addTo(map);
      map.fitBounds(polyline.getBounds(), { padding: [30, 30] });
    }
  };

  const fetchRoutes = async () => {
    if (!from || !to) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await axios.get('http://localhost:5000/api/services/route-planner', {
        params: { from, to }
      });
      setRouteData(response.data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Could not fetch routes. Check spelling of cities.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchRoutes();
  };

  const swapCities = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const getModeIcon = (type) => {
    switch(type) {
      case 'flight': return <Plane className="w-5 h-5 text-blue-500" />;
      case 'train': return <Train className="w-5 h-5 text-emerald-500" />;
      case 'bus': return <Bus className="w-5 h-5 text-amber-500" />;
      case 'cab': return <Car className="w-5 h-5 text-indigo-500" />;
      default: return <Compass className="w-5 h-5 text-slate-500" />;
    }
  };

  const renderOptionRow = (item, type) => {
    return (
      <div 
        key={item._id || Math.random()} 
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-lg transition-all"
      >
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
            {getModeIcon(type)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm">{item.name}</span>
              {item.number && (
                <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 text-[10px] px-2 py-0.5 rounded font-mono">
                  {item.number}
                </span>
              )}
            </div>
            <div className="flex gap-4 text-xs text-slate-400 mt-1">
              <span>Dep: <span className="text-slate-600 dark:text-slate-300 font-semibold">{item.departureTime}</span></span>
              <span>Arr: <span className="text-slate-600 dark:text-slate-300 font-semibold">{item.arrivalTime}</span></span>
            </div>
            {item.amenities && (
              <div className="flex gap-1.5 mt-2">
                {item.amenities.map((am, i) => (
                  <span key={i} className="text-[9px] bg-slate-50 dark:bg-slate-950 text-slate-500 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-850">
                    {am}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-5 self-end md:self-center">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Seats Left: {item.seatsAvailable}</span>
            <span className="font-black text-xl text-slate-850 dark:text-white block mt-0.5">₹{item.price?.toLocaleString('en-IN')}</span>
          </div>

          <button
            onClick={() => navigate(`/checkout?type=${type}&id=${item._id || 'mock'}&price=${item.price}&checkIn=${new Date().toISOString().split('T')[0]}&checkOut=${new Date().toISOString().split('T')[0]}`)}
            className="bg-blue-600 hover:bg-blue-750 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Breadcrumb back to home */}
        <div className="flex items-center gap-2 mb-6 cursor-pointer text-slate-400 hover:text-slate-200" onClick={() => navigate('/')}>
          <ArrowLeft className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider">Back to home</span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Dynamic Intercity Route Planner</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time distance calculations, aerial versus road comparisons, and routing coordinates.</p>
        </div>

        {/* Input Bar */}
        <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md mb-8">
          <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-end gap-4">
            <div className="flex-1 space-y-1 text-xs w-full">
              <label className="font-bold text-slate-400 uppercase flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5 text-blue-500" /> Source Location
              </label>
              <LocationAutocomplete
                required
                value={from}
                onChange={setFrom}
                mode="city"
                variant="surface"
                placeholder="From (e.g. Vijayawada)"
              />
            </div>

            <button 
              type="button" 
              onClick={swapCities}
              className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 hover:dark:bg-slate-700 rounded-full transition-all self-center mb-0.5"
              title="Swap cities"
            >
              <ArrowLeftRight className="w-4 h-4 rotate-90 md:rotate-0" />
            </button>

            <div className="flex-1 space-y-1 text-xs w-full">
              <label className="font-bold text-slate-400 uppercase flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" /> Destination Location
              </label>
              <LocationAutocomplete
                required
                value={to}
                onChange={setTo}
                mode="city"
                variant="surface"
                placeholder="To (e.g. Mallikarjuna)"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer w-full md:w-auto justify-center"
            >
              <Search className="w-4 h-4" />
              <span>Calculate Route</span>
            </button>
          </form>
        </div>

        {errorMsg && (
          <p className="bg-rose-50 dark:bg-rose-950/20 text-rose-500 text-xs p-4 rounded-2xl text-center font-bold mb-8">
            {errorMsg}
          </p>
        )}

        {/* Results Two Column Layout */}
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-56 gap-3">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xs text-slate-400 font-semibold">Contacting routing servers & calculating road coordinates...</span>
            </div>
          ) : routeData ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: Stats & Transport Lists */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Route Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/20 p-5 rounded-3xl border border-blue-100/30 dark:border-slate-800 flex flex-wrap gap-6 items-center justify-between text-xs shadow-sm">
                  <div>
                    <h3 className="font-extrabold text-sm mb-1 text-slate-800 dark:text-white">Route Calculation Summary</h3>
                    <p className="text-slate-400">Direct query results from <b>{routeData.routeSummary?.from}</b> to <b>{routeData.routeSummary?.to}</b>.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-right">
                      <span className="text-slate-400 font-bold block uppercase text-[9px]">Road Distance</span>
                      <span className="font-extrabold text-sm text-slate-850 dark:text-white">{routeData.routeSummary?.estimatedRoadDistanceKm} km</span>
                    </div>
                    <div className="text-right border-l border-slate-200 dark:border-slate-800 pl-4">
                      <span className="text-slate-400 font-bold block uppercase text-[9px]">Aerial Distance</span>
                      <span className="font-extrabold text-sm text-slate-850 dark:text-white">{routeData.routeSummary?.straightLineDistanceKm} km</span>
                    </div>
                  </div>
                </div>

                {/* Flights Section */}
                <div className="space-y-3">
                  <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Plane className="w-4 h-4 text-blue-500" /> Flights Available
                  </h3>
                  {routeData.flights && routeData.flights.length > 0 ? (
                    routeData.flights.map(f => (
                      <div key={f._id || Math.random()} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 hover:shadow-lg transition-all">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
                              <Plane className="w-5 h-5 text-blue-500" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-sm">{f.name}</span>
                                <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 text-[10px] px-2 py-0.5 rounded font-mono">
                                  {f.number}
                                </span>
                              </div>
                              <div className="flex gap-4 text-xs text-slate-400 mt-1">
                                <span>Dep: <span className="text-slate-600 dark:text-slate-300 font-semibold">{f.departureTime}</span></span>
                                <span>Arr: <span className="text-slate-600 dark:text-slate-300 font-semibold">{f.arrivalTime}</span></span>
                                <span>Duration: <span className="text-slate-600 dark:text-slate-300 font-semibold">{f.flightDuration}</span></span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 self-end sm:self-center">
                            <div className="text-right">
                              <span className="font-black text-xl text-slate-855 dark:text-white block">₹{f.price?.toLocaleString('en-IN')}</span>
                            </div>
                            <button
                              onClick={() => navigate(`/checkout?type=flight&id=${f._id || 'mock'}&price=${f.price}`)}
                              className="bg-blue-600 hover:bg-blue-750 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer"
                            >
                              Book Flight
                            </button>
                          </div>
                        </div>
                        
                        <div className="text-[10px] bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-100 dark:border-slate-850 space-y-1 text-slate-450 leading-relaxed">
                          <p>🛫 <b>Origin Airport:</b> {f.srcAirport} (approx. {f.srcAirportDistanceKm} km from {from})</p>
                          <p>🛬 <b>Destination Airport:</b> {f.destAirport} (approx. {f.destAirportDistanceKm} km from {to})</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-xs text-slate-400 italic text-center">
                      No commercial airports exist within 100km of both locations. Air travel is not recommended for this route.
                    </div>
                  )}
                </div>

                {/* Trains Section */}
                <div className="space-y-3">
                  <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Train className="w-4 h-4 text-emerald-500" /> Train Services
                  </h3>
                  {routeData.trains && routeData.trains.length > 0 ? (
                    routeData.trains.map(t => (
                      <div key={t._id || Math.random()} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 hover:shadow-lg transition-all">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
                              <Train className="w-5 h-5 text-emerald-500" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-sm">{t.name}</span>
                                <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 text-[10px] px-2 py-0.5 rounded font-mono">
                                  {t.number}
                                </span>
                              </div>
                              <div className="flex gap-4 text-xs text-slate-400 mt-1">
                                <span>Dep: <span className="text-slate-600 dark:text-slate-300 font-semibold">{t.departureTime}</span></span>
                                <span>Arr: <span className="text-slate-600 dark:text-slate-300 font-semibold">{t.arrivalTime}</span></span>
                                <span>Duration: <span className="text-slate-600 dark:text-slate-300 font-semibold">{t.duration}</span></span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 self-end sm:self-center">
                            <div className="text-right">
                              <span className="font-black text-xl text-slate-855 dark:text-white block">₹{t.price?.toLocaleString('en-IN')}</span>
                            </div>
                            <button
                              onClick={() => navigate(`/checkout?type=train&id=${t._id || 'mock'}&price=${t.price}`)}
                              className="bg-blue-600 hover:bg-blue-750 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer"
                            >
                              Book Train
                            </button>
                          </div>
                        </div>

                        <div className="text-[10px] bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-100 dark:border-slate-850 space-y-1 text-slate-450 leading-relaxed">
                          <p>🚉 <b>Nearest Source Station:</b> {t.srcStation} (approx. {t.srcStationDistanceKm} km from {from})</p>
                          <p>🚉 <b>Nearest Dest Station:</b> {t.destStation} (approx. {t.destStationDistanceKm} km from {to})</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-xs text-slate-400 italic text-center">
                      No railway stations found within travel radius.
                    </div>
                  )}
                </div>

                {/* Buses Section */}
                <div className="space-y-3">
                  <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Bus className="w-4 h-4 text-amber-500" /> Bus Routes
                  </h3>
                  {routeData.buses && routeData.buses.length > 0 ? (
                    routeData.buses.map(b => (
                      <div key={b._id || Math.random()} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 hover:shadow-lg transition-all">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
                              <Bus className="w-5 h-5 text-amber-500" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-sm">{b.name}</span>
                              </div>
                              <div className="flex gap-4 text-xs text-slate-400 mt-1">
                                <span>Dep: <span className="text-slate-600 dark:text-slate-300 font-semibold">{b.departureTime}</span></span>
                                <span>Arr: <span className="text-slate-600 dark:text-slate-300 font-semibold">{b.arrivalTime}</span></span>
                                <span>Duration: <span className="text-slate-600 dark:text-slate-300 font-semibold">{b.duration}</span></span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 self-end sm:self-center">
                            <div className="text-right">
                              <span className="font-black text-xl text-slate-855 dark:text-white block">₹{b.price?.toLocaleString('en-IN')}</span>
                            </div>
                            <button
                              onClick={() => navigate(`/checkout?type=bus&id=${b._id || 'mock'}&price=${b.price}`)}
                              className="bg-blue-600 hover:bg-blue-750 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer"
                            >
                              Book Bus
                            </button>
                          </div>
                        </div>

                        <div className="text-[10px] bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-100 dark:border-slate-850 text-slate-450">
                          🛣️ <b>Bus Route Travel Distance:</b> {b.routeDistanceKm} km
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-xs text-slate-400 italic text-center">
                      No bus routes operating.
                    </div>
                  )}
                </div>

                {/* Private Cab Section */}
                {routeData.cab && (
                  <div className="space-y-3">
                    <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-indigo-500" /> Car & Private Cab Booking
                    </h3>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 hover:shadow-lg transition-all">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex gap-4 items-center">
                          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
                            <Car className="w-5 h-5 text-indigo-500" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-extrabold text-sm">{routeData.cab.name}</span>
                            </div>
                            <div className="flex gap-4 text-xs text-slate-400 mt-1">
                              <span>Travel Time: <span className="text-slate-600 dark:text-slate-300 font-semibold">{routeData.cab.duration}</span></span>
                              <span>Availability: <span className="text-emerald-500 font-semibold">Immediate</span></span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 self-end sm:self-center">
                          <div className="text-right">
                            <span className="font-black text-xl text-slate-855 dark:text-white block">₹{routeData.cab.price?.toLocaleString('en-IN')}</span>
                          </div>
                          <button
                            onClick={() => navigate(`/checkout?type=taxi&id=cab-1&price=${routeData.cab.price}`)}
                            className="bg-blue-600 hover:bg-blue-750 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer"
                          >
                            Book Cab
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 text-center text-[10px] text-slate-450">
                        <div>
                          <span className="text-slate-400 block font-bold uppercase text-[9px] mb-0.5">Est. Fuel Cost</span>
                          <span className="font-bold text-slate-800 dark:text-white text-xs">₹{routeData.cab.fuelCost}</span>
                        </div>
                        <div className="border-l border-slate-200 dark:border-slate-800">
                          <span className="text-slate-400 block font-bold uppercase text-[9px] mb-0.5">Est. Toll Fees</span>
                          <span className="font-bold text-slate-800 dark:text-white text-xs">₹{routeData.cab.tollEstimate}</span>
                        </div>
                        <div className="border-l border-slate-200 dark:border-slate-800">
                          <span className="text-slate-400 block font-bold uppercase text-[9px] mb-0.5">Cab Fare</span>
                          <span className="font-bold text-slate-800 dark:text-white text-xs">₹{routeData.cab.cabFare}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bike Section */}
                {routeData.bike && (
                  <div className="space-y-3">
                    <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                      <Bike className="w-4 h-4 text-rose-500" /> Bike Route & Rental
                    </h3>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 hover:shadow-lg transition-all">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex gap-4 items-center">
                          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-850 shrink-0">
                            <Bike className="w-5 h-5 text-rose-500" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-extrabold text-sm">{routeData.bike.name}</span>
                            </div>
                            <div className="flex gap-4 text-xs text-slate-400 mt-1">
                              <span>Travel Time: <span className="text-slate-600 dark:text-slate-300 font-semibold">{routeData.bike.duration}</span></span>
                              <span>Est. Fuel: <span className="text-slate-600 dark:text-slate-300 font-semibold">₹{routeData.bike.fuelCost}</span></span>
                            </div>
                          </div>
                        </div>
                        <div className="self-end sm:self-center">
                          <button
                            onClick={() => navigate('/search?type=bike')}
                            className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-extrabold px-4 py-2.5 rounded-xl border border-blue-100 dark:border-blue-900"
                          >
                            Rent a Bike
                          </button>
                        </div>
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2 text-[10px] text-slate-450">
                        <span className="text-slate-400 font-bold uppercase text-[9px] block">Suggested Bike Routes:</span>
                        <ul className="list-disc list-inside space-y-1">
                          {routeData.bike.suggestedRoutes?.map((routeStr, i) => (
                            <li key={i}>{routeStr}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Leaflet Map & Tourist Guides */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Map Card */}
                <div className="glass p-5 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
                  <h3 className="font-extrabold text-xs mb-3 text-slate-800 dark:text-white uppercase tracking-wider">Dynamic Route Map</h3>
                  <div 
                    ref={mapContainerRef} 
                    className="w-full h-80 md:h-[420px] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300/40 dark:border-slate-800 z-10"
                  ></div>
                </div>

                {/* Tourist Context Guide */}
                {routeData.touristContext && (
                  <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-lg bg-gradient-to-br from-indigo-50/10 to-purple-50/10 dark:from-slate-900 dark:to-indigo-950/20 space-y-6">
                    <div>
                      <span className="bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 mb-2">
                        <Sparkles className="w-3.5 h-3.5 fill-current text-amber-500 animate-pulse" /> Destination Guide
                      </span>
                      <h3 className="font-extrabold text-lg text-slate-800 dark:text-white">Explore {routeData.touristContext.name}</h3>
                      <p className="text-[11px] text-slate-400 leading-relaxed">Geospatial directory of accommodations, attractions, and local eateries around this destination.</p>
                    </div>

                    {/* Nearby Stays */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Nearby Hotels & Resorts</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {routeData.touristContext.nearbyHotels && routeData.touristContext.nearbyHotels.length > 0 ? (
                          routeData.touristContext.nearbyHotels.map(h => (
                            <div key={h._id} className="p-3 bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 rounded-2xl flex justify-between items-center text-xs">
                              <div>
                                <span className="font-bold block text-slate-800 dark:text-white">{h.name}</span>
                                <span className="text-slate-400 block text-[10px]">{h.city}, {h.state}</span>
                              </div>
                              <div className="text-right">
                                <span className="font-extrabold text-blue-600 dark:text-blue-400 block mb-1">₹{h.pricePerNight}</span>
                                <button 
                                  onClick={() => navigate(`/hotels/${h._id}`)}
                                  className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-blue-100 dark:border-blue-900 cursor-pointer"
                                >
                                  View Hotel
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-400 italic block">No hotels found within 25km radius.</span>
                        )}
                      </div>
                    </div>

                    {/* Nearby Sights */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Nearby Tourist Spots</h4>
                      <div className="flex flex-wrap gap-2">
                        {routeData.touristContext.nearbyAttractions && routeData.touristContext.nearbyAttractions.length > 0 ? (
                          routeData.touristContext.nearbyAttractions.map(a => (
                            <span key={a._id} className="bg-indigo-50 dark:bg-indigo-950 text-indigo-650 dark:text-indigo-405 border border-indigo-100 dark:border-indigo-900 text-[11px] px-3.5 py-2 rounded-xl font-bold">
                              📍 {a.name} ({a.category})
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">No alternative attractions found.</span>
                        )}
                      </div>
                    </div>

                    {/* Recommended Eateries */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Recommended Local Dining</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {routeData.touristContext.nearbyRestaurants?.map((r, i) => (
                          <div key={i} className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex justify-between items-center text-[11px]">
                            <div>
                              <span className="font-bold text-slate-800 dark:text-white block">{r.name}</span>
                              <span className="text-slate-400 text-[9px] block mt-0.5">{r.cuisine}</span>
                            </div>
                            <div className="text-right text-[10px]">
                              <span className="text-amber-500 font-bold block">★ {r.rating}</span>
                              <span className="text-slate-400 block mt-0.5">{r.distanceKm} km away</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Transit Hubs */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Nearby Airports & Stations</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {routeData.touristContext.nearbyHubs && routeData.touristContext.nearbyHubs.length > 0 ? (
                          routeData.touristContext.nearbyHubs.map(hub => (
                            <span key={hub._id} className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 text-[10px] px-3 py-1.5 rounded-xl font-semibold">
                              🚉 {hub.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">No transit hubs found within reach.</span>
                        )}
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default RoutePlanner;
