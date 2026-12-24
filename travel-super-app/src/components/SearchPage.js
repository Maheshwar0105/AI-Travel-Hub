import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  SlidersHorizontal, Star, MapPin, Wifi, BatteryCharging, UtensilsCrossed, 
  Wind, ArrowUpDown, ShieldCheck, HelpCircle, Compass, HelpCircle as ParkingIcon
} from 'lucide-react';
import axios from 'axios';
import Navbar from './Homepage/Navbar';

const SearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const initialType = queryParams.get('type') || 'hotel';
  const initialDest = queryParams.get('destination') || '';
  const initialSource = queryParams.get('source') || '';
  const initialDate = queryParams.get('date') || '';

  const [type, setType] = useState(initialType);
  const [destination, setDestination] = useState(initialDest);
  const [source, setSource] = useState(initialSource);
  const [date, setDate] = useState(initialDate);

  // Filter States
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(15000);
  const [ratingMin, setRatingMin] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sortBy, setSortBy] = useState('ratingDesc');

  // Results & UI
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const amenitiesList = [
    { id: 'Free WiFi', label: 'Free WiFi', icon: Wifi },
    { id: 'Swimming Pool', label: 'Swimming Pool', icon: Compass },
    { id: 'Spa & Wellness', label: 'Spa', icon: SlidersHorizontal },
    { id: 'AC Rooms', label: 'AC Rooms', icon: Wind },
    { id: 'Restaurant', label: 'Food Included', icon: UtensilsCrossed }
  ];

  const fetchResults = async () => {
    setLoading(true);
    try {
      const amsQuery = selectedAmenities.length > 0 ? selectedAmenities.join(',') : '';
      const response = await axios.get('http://localhost:5000/api/services/search', {
        params: {
          type,
          source,
          destination,
          date,
          priceMin,
          priceMax,
          ratingMin,
          amenities: amsQuery,
          sortBy
        }
      });
      setResults(response.data);
    } catch (err) {
      console.error('Error fetching search results:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, [type, destination, source, date, priceMax, ratingMin, selectedAmenities, sortBy]);

  const handleAmenityChange = (amenity) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(prev => prev.filter(a => a !== amenity));
    } else {
      setSelectedAmenities(prev => [...prev, amenity]);
    }
  };

  const getServiceLabel = () => {
    switch(type) {
      case 'hotel': return 'Hotel Stays';
      case 'flight': return 'Flights';
      case 'train': return 'Train routes';
      case 'bus': return 'Buses';
      case 'taxi': return 'Taxis';
      case 'bike': return 'Bikes';
      case 'car': return 'Car Rentals';
      case 'tour': return 'Tours';
      default: return 'Hotels';
    }
  };

  // Skeleton Loader component
  const Skeleton = () => (
    <div className="space-y-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 flex flex-col md:flex-row gap-5 animate-pulse">
          <div className="w-full md:w-56 h-40 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
          <div className="flex-1 space-y-3 py-1">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
            <div className="flex gap-2">
              <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
              <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md h-fit space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-blue-500" /> Filters
            </h3>
            <button 
              onClick={() => {
                setPriceMax(15000);
                setRatingMin(0);
                setSelectedAmenities([]);
                setSortBy('ratingDesc');
              }}
              className="text-xs text-blue-500 hover:underline font-bold"
            >
              Reset
            </button>
          </div>

          {/* Type Selector inside Search */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 block uppercase">Booking Category</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
            >
              <option value="hotel">Hotels & Resorts</option>
              <option value="flight">Flights</option>
              <option value="train">Trains</option>
              <option value="bus">Buses</option>
              <option value="taxi">Taxis</option>
              <option value="bike">Bike Rental</option>
              <option value="car">Car Rental</option>
              <option value="tour">Tour Packages</option>
            </select>
          </div>

          {/* Price Filter */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 block uppercase">
              Max Price: {type === 'hotel' || type === 'tour' ? '₹' + priceMax : '₹' + priceMax}
            </span>
            <input 
              type="range"
              min="200"
              max={type === 'tour' ? "50000" : "20000"}
              step="100"
              value={priceMax}
              onChange={(e) => setPriceMax(parseInt(e.target.value))}
              className="w-full accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>Min: ₹200</span>
              <span>Max: {type === 'tour' ? '₹50,000' : '₹20,000'}</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 block uppercase">Minimum Rating</span>
            <div className="flex gap-2">
              {[0, 3, 4, 4.5].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setRatingMin(stars)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-0.5 border ${
                    ratingMin === stars 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {stars === 0 ? 'All' : <>{stars} <Star className="w-3 h-3 fill-current text-amber-400" /></>}
                </button>
              ))}
            </div>
          </div>

          {/* Amenities Filter (Only for Hotels) */}
          {type === 'hotel' && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 block uppercase">Amenities Included</span>
              <div className="space-y-2">
                {amenitiesList.map((amenity) => {
                  const Icon = amenity.icon;
                  return (
                    <label key={amenity.id} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity.id)}
                        onChange={() => handleAmenityChange(amenity.id)}
                        className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500"
                      />
                      <Icon className="w-4 h-4 text-slate-400" />
                      <span>{amenity.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sorting */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 block uppercase">Sort Results</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
              >
                <option value="ratingDesc">Rating: High to Low</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Header Summary */}
          <div className="flex justify-between items-center bg-slate-100/40 dark:bg-slate-900/40 px-5 py-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Available {getServiceLabel()}</h2>
              {destination && <p className="text-xs text-slate-500 mt-0.5">Found matches in or near "{destination}"</p>}
            </div>
            <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-extrabold px-3 py-1.5 rounded-full">
              {results.length} Deals Found
            </span>
          </div>

          {loading ? (
            <Skeleton />
          ) : results.length === 0 ? (
            <div className="glass p-12 text-center rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
              <Compass className="w-16 h-16 text-slate-400 mx-auto mb-4 animate-bounce" />
              <h3 className="text-lg font-bold">No Match Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try loosening your filters, reducing minimum rating or extending your maximum price range slider.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 flex flex-col md:flex-row gap-5 shadow-sm hover:shadow-xl transition-all"
                >
                  {/* Left: Image / Art */}
                  <div className="w-full md:w-56 h-40 bg-slate-100 dark:bg-slate-850 rounded-2xl overflow-hidden relative self-center shrink-0">
                    <img 
                      src={
                        item.images?.[0] || item.image || 
                        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80'
                      } 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                    {item.rating && (
                      <span className="absolute top-3 right-3 bg-white/90 dark:bg-slate-950/90 text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-0.5 text-slate-900 dark:text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {item.rating}
                      </span>
                    )}
                  </div>

                  {/* Center & Right content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span>
                          {item.city || item.destCity || 'India'}{item.state || item.destState ? `, ${item.state || item.destState}` : ''}
                        </span>
                        {item.number && (
                          <span className="ml-2 bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">
                            {item.number}
                          </span>
                        )}
                      </div>

                      <h3 className="font-extrabold text-lg mt-1 leading-tight text-slate-800 dark:text-slate-100 hover:text-blue-500 cursor-pointer">
                        {item.name}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                        {item.description || item.specs?.engine || 'Premium service connecting major business and tourism hubs across India with comfortable amenities.'}
                      </p>

                      {/* Amenities chips */}
                      {item.amenities && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {item.amenities.slice(0, 3).map((am, i) => (
                            <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                              {am}
                            </span>
                          ))}
                          {item.amenities.length > 3 && (
                            <span className="text-[10px] text-slate-400 self-center font-bold">
                              +{item.amenities.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-end mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Price starts at</span>
                        <span className="font-extrabold text-xl text-slate-800 dark:text-white">
                          ₹{(item.pricePerNight || item.price || item.pricePerDay)?.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {type === 'hotel' ? '/night' : type === 'tour' ? '/package' : ['car', 'bike'].includes(type) ? '/day' : '/seat'}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          if (type === 'hotel') {
                            navigate(`/hotels/${item._id}`);
                          } else {
                            navigate(`/checkout?type=${type}&id=${item._id}`);
                          }
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        {type === 'hotel' ? 'View Availability' : 'Book Instantly'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
