import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Plane, Train, Bus, Hotel, MapPin, Landmark, Car, Bike, Star } from 'lucide-react';
import axios from 'axios';
import {
  searchIndianLocations,
  searchRailwayStations,
  searchBusStands,
  searchCitiesAndStates,
} from '../data/indianLocations';

const MODE_LABELS = {
  hotel: 'Hotels & Cities',
  flight: 'Indian Airports',
  train: 'Indian Railway Stations',
  bus: 'Bus Stands & Stops',
  car: 'Car Rental Cities',
  bike: 'Bike Rental Cities',
  tour: 'Tour Destinations',
  city: 'Indian Cities & States',
};

const LocationAutocomplete = ({
  value,
  onChange,
  placeholder,
  required = false,
  mode = 'city', // 'hotel' | 'flight' | 'train' | 'bus' | 'car' | 'bike' | 'tour' | 'city'
  variant = 'hero', // 'hero' | 'surface'
  nearbyHotels = [],
  onSelectHotel,
}) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hotelData, setHotelData] = useState({ cities: [], hotels: [] });
  const [loadingHotels, setLoadingHotels] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live MongoDB suggestions for Hotels tab
  useEffect(() => {
    if (mode !== 'hotel' || !open) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoadingHotels(true);
      try {
        const res = await axios.get('http://localhost:5000/api/hotels/suggest', {
          params: { q: value.trim() },
        });
        if (!cancelled) {
          setHotelData({
            cities: res.data.cities || [],
            hotels: res.data.hotels || [],
          });
        }
      } catch {
        if (!cancelled) {
          setHotelData({ cities: [], hotels: [] });
        }
      } finally {
        if (!cancelled) setLoadingHotels(false);
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [mode, value, open]);

  const items = useMemo(() => {
    if (mode === 'flight') {
      return searchIndianLocations(value, { airportsOnly: true, limit: 60 }).map((loc) => ({
        kind: 'airport',
        selectValue: loc.city,
        title: loc.city,
        titleSub: `, ${loc.state}`,
        subtitle: loc.airportName,
        badge: loc.airportCode,
        icon: Plane,
        iconColor: 'text-sky-400',
        badgeClass: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
      }));
    }

    if (mode === 'train') {
      return searchRailwayStations(value, { limit: 60 }).map((st) => ({
        kind: 'station',
        selectValue: st.city,
        title: st.stationName,
        titleSub: '',
        subtitle: `${st.city}, ${st.state}`,
        badge: st.stationCode,
        icon: Train,
        iconColor: 'text-emerald-400',
        badgeClass: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300',
      }));
    }

    if (mode === 'bus') {
      return searchBusStands(value, { limit: 60 }).map((b) => ({
        kind: 'bus',
        selectValue: b.city,
        title: b.standName,
        titleSub: '',
        subtitle: `${b.city}, ${b.state}`,
        badge: b.tag,
        icon: Bus,
        iconColor: 'text-amber-400',
        badgeClass: 'bg-amber-500/20 border-amber-400/30 text-amber-300',
      }));
    }

    if (mode === 'hotel') {
      const list = [];

      // When query is empty and we detected nearby hotels, prioritize them at the top
      if (!value.trim() && nearbyHotels.length > 0) {
        nearbyHotels.slice(0, 5).forEach((h) => {
          list.push({
            kind: 'hotel',
            hotel: h,
            selectValue: h.city,
            title: h.name,
            titleSub: '',
            subtitle: `${h.city}, ${h.state} • Nearby (${h.distanceKm} km) • ★ ${h.rating}`,
            badge: `₹${Number(h.pricePerNight).toLocaleString('en-IN')}`,
            icon: Hotel,
            iconColor: 'text-blue-400',
            badgeClass: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300',
          });
        });
      }

      // Cities with actual available hotel counts from MongoDB
      hotelData.cities.forEach((c) => {
        list.push({
          kind: 'city',
          selectValue: c.city,
          title: c.city,
          titleSub: `, ${c.state}`,
          subtitle: `${c.count} hotel${c.count === 1 ? '' : 's'} available • from ₹${Number(c.minPrice).toLocaleString('en-IN')}/night`,
          badge: `${c.count} stays`,
          icon: MapPin,
          iconColor: 'text-rose-400',
          badgeClass: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
        });
      });

      // Individual matching hotels from MongoDB
      hotelData.hotels.forEach((h) => {
        if (list.some((existing) => existing.kind === 'hotel' && existing.hotel?._id === h._id)) return;
        list.push({
          kind: 'hotel',
          hotel: h,
          selectValue: h.city,
          title: h.name,
          titleSub: '',
          subtitle: `${h.city}, ${h.state}`,
          rating: h.rating,
          badge: `₹${Number(h.pricePerNight).toLocaleString('en-IN')}`,
          icon: Hotel,
          iconColor: 'text-indigo-400',
          badgeClass: 'bg-indigo-500/20 border-indigo-400/30 text-indigo-300',
        });
      });

      // Fallback if backend returned nothing
      if (list.length === 0 && !loadingHotels) {
        return searchCitiesAndStates(value, { limit: 30 }).map((loc) => ({
          kind: loc.type,
          selectValue: loc.city,
          title: loc.city,
          titleSub: loc.type === 'state' ? '' : `, ${loc.state}`,
          subtitle: loc.state,
          icon: loc.type === 'state' ? Landmark : MapPin,
          iconColor: loc.type === 'state' ? 'text-amber-400' : 'text-rose-400',
        }));
      }

      return list;
    }

    // Cars, Bikes, Tours, generic City selector — NO airports!
    const IconForMode = mode === 'car' ? Car : mode === 'bike' ? Bike : MapPin;
    const colorForMode = mode === 'car' ? 'text-cyan-400' : mode === 'bike' ? 'text-purple-400' : 'text-rose-400';

    return searchCitiesAndStates(value, { limit: 60 }).map((loc) => ({
      kind: loc.type,
      selectValue: loc.city,
      title: loc.city,
      titleSub: loc.type === 'state' ? '' : `, ${loc.state}`,
      subtitle: loc.type === 'state' ? 'State / Union Territory' : loc.state,
      icon: loc.type === 'state' ? Landmark : IconForMode,
      iconColor: loc.type === 'state' ? 'text-amber-400' : colorForMode,
    }));
  }, [mode, value, hotelData, nearbyHotels, loadingHotels]);

  const handleSelect = (item) => {
    if (item.kind === 'hotel' && item.hotel && onSelectHotel) {
      setOpen(false);
      setActiveIndex(-1);
      onSelectHotel(item.hotel);
      return;
    }
    onChange(item.selectValue);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (!open || items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? items.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(items[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  const inputClass =
    variant === 'hero'
      ? 'w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400 focus:bg-white/20 focus:ring-2 focus:ring-blue-500 focus:outline-none'
      : 'w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white';

  return (
    <div ref={containerRef} className="relative w-full">
      <input
        type="text"
        required={required}
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        className={inputClass}
      />

      {open && (
        <div className="absolute left-0 mt-2 w-full min-w-[290px] sm:min-w-[360px] max-w-[calc(100vw-2rem)] bg-slate-900/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl z-50 overflow-hidden text-left">
          <div className="px-3.5 py-2 border-b border-white/10 flex justify-between items-center text-[10px] uppercase tracking-wider font-bold text-slate-400">
            <span>{MODE_LABELS[mode] || 'Locations'}</span>
            <span>{mode === 'hotel' && loadingHotels ? 'Loading...' : `${items.length} found`}</span>
          </div>

          {items.length === 0 ? (
            <div className="px-4 py-4 text-xs text-slate-400">
              {mode === 'hotel' && loadingHotels
                ? 'Searching available hotels...'
                : `No matching ${MODE_LABELS[mode]?.toLowerCase() || 'locations'} found for "${value}".`}
            </div>
          ) : (
            <ul className="max-h-72 overflow-y-auto divide-y divide-white/5">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const Icon = item.icon;

                return (
                  <li
                    key={`${item.kind}-${item.hotel?._id || item.badge || ''}-${item.title}-${idx}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(item);
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      isActive ? 'bg-blue-600/40 text-white' : 'hover:bg-white/10 text-slate-100'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${item.iconColor}`} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {item.title}
                          {item.titleSub && (
                            <span className="font-normal text-slate-300">{item.titleSub}</span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                          <span>{item.subtitle}</span>
                          {item.rating && (
                            <span className="inline-flex items-center gap-0.5 text-amber-400 font-semibold ml-1">
                              • <Star className="w-2.5 h-2.5 fill-amber-400" /> {item.rating}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {item.badge && (
                      <span
                        className={`shrink-0 border font-mono font-bold text-[10px] px-2 py-0.5 rounded-md ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationAutocomplete;
