const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const { User, Hotel, Transport, Rental, TourPackage, TouristPlace, Location, Booking, Notification } = require('../models/Schemas');
const { planItinerary, analyzeReviews, predictPrice, detectFraud } = require('../services/aiService');

const JWT_SECRET = process.env.JWT_SECRET || 'super_app_jwt_secret_token';

// JWT Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No authorization token provided' });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  });
};

// Admin check middleware
const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }
  next();
};

// --- AUTHENTICATION ROUTES ---

// Register
router.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await user.save();
    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get profile
router.get('/auth/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Helper: Haversine distance calculation in km
const getDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 99999;
  const R = 6371; // Radius of Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// State capital coordinates lookup table for route planning simulation
const cityCoordinates = {
  'delhi': { lat: 28.6139, lng: 77.2090, airport: 'DEL', station: 'NDLS' },
  'new delhi': { lat: 28.6139, lng: 77.2090, airport: 'DEL', station: 'NDLS' },
  'mumbai': { lat: 19.0760, lng: 72.8777, airport: 'BOM', station: 'CSMT' },
  'bengaluru': { lat: 12.9716, lng: 77.5946, airport: 'BLR', station: 'SBC' },
  'bangalore': { lat: 12.9716, lng: 77.5946, airport: 'BLR', station: 'SBC' },
  'chennai': { lat: 13.0827, lng: 80.2707, airport: 'MAA', station: 'MAS' },
  'kolkata': { lat: 22.5726, lng: 88.3639, airport: 'CCU', station: 'HWH' },
  'hyderabad': { lat: 17.3850, lng: 78.4867, airport: 'HYD', station: 'HYB' },
  'goa': { lat: 15.2993, lng: 74.1240, airport: 'GOI', station: 'MAO' },
  'panaji': { lat: 15.4909, lng: 73.8278, airport: 'GOI', station: 'MAO' },
  'ranchi': { lat: 23.3441, lng: 85.3096, airport: 'IXR', station: 'RNC' },
  'jaipur': { lat: 26.9124, lng: 75.7873, airport: 'JAI', station: 'JP' },
  'munnar': { lat: 10.0889, lng: 77.0595, airport: 'COK', station: 'AWY' },
  'kochi': { lat: 9.9312, lng: 76.2673, airport: 'COK', station: 'ERS' },
  'nainital': { lat: 29.3919, lng: 79.4542, airport: 'DFN', station: 'LKU' }
};

// --- ADVANCED SEARCH & FILTER ENDPOINT (PHASE 2, 3 & 6) ---
router.get('/services/search', async (req, res) => {
  try {
    const {
      type, // hotel, flight, train, bus, taxi, bike, car, tour, attraction
      source,
      destination,
      priceMin,
      priceMax,
      ratingMin,
      amenities,
      sortBy,
      state
    } = req.query;

    const limit = parseInt(req.query.limit) || 20;
    const minP = priceMin ? parseFloat(priceMin) : 0;
    const maxP = priceMax ? parseFloat(priceMax) : 999999;
    const minR = ratingMin ? parseFloat(ratingMin) : 0;

    let results = [];
    const queryTerm = destination || state || '';

    if (type === 'hotel') {
      let query = {
        pricePerNight: { $gte: minP, $lte: maxP },
        rating: { $gte: minR }
      };

      if (queryTerm) {
        query.$or = [
          { name: new RegExp(queryTerm, 'i') },
          { city: new RegExp(queryTerm, 'i') },
          { state: new RegExp(queryTerm, 'i') },
          { description: new RegExp(queryTerm, 'i') }
        ];
      }

      if (amenities) {
        const ams = amenities.split(',').map(a => a.trim());
        query.amenities = { $all: ams };
      }

      let queryExec = Hotel.find(query);
      if (sortBy === 'priceAsc') queryExec.sort({ pricePerNight: 1 });
      else if (sortBy === 'priceDesc') queryExec.sort({ pricePerNight: -1 });
      else if (sortBy === 'ratingDesc') queryExec.sort({ rating: -1 });

      results = await queryExec.limit(limit);

      // Robust Fallback Recommendation Engine (PHASE 3: Never return "No Match Found")
      if (results.length === 0) {
        console.log(`No direct hotel match for query: ${queryTerm}. Fetching popular alternatives.`);
        results = await Hotel.find({
          pricePerNight: { $gte: minP, $lte: maxP },
          rating: { $gte: Math.min(minR, 4.0) }
        })
        .sort({ rating: -1 })
        .limit(6);
      }

    } else if (['flight', 'train', 'bus', 'taxi'].includes(type)) {
      let query = {
        type,
        price: { $gte: minP, $lte: maxP },
        rating: { $gte: minR }
      };

      if (source) query.sourceCity = new RegExp(source, 'i');
      if (queryTerm) {
        query.$or = [
          { destCity: new RegExp(queryTerm, 'i') },
          { destState: new RegExp(queryTerm, 'i') }
        ];
      }

      let queryExec = Transport.find(query);
      if (sortBy === 'priceAsc') queryExec.sort({ price: 1 });
      else if (sortBy === 'priceDesc') queryExec.sort({ price: -1 });
      else if (sortBy === 'ratingDesc') queryExec.sort({ rating: -1 });

      results = await queryExec.limit(limit);

      // Fallback Transports if empty
      if (results.length === 0) {
        let fallbackQuery = { type, price: { $gte: minP, $lte: maxP } };
        if (source) fallbackQuery.sourceCity = new RegExp(source, 'i');
        results = await Transport.find(fallbackQuery).sort({ rating: -1 }).limit(6);
      }

    } else if (['car', 'bike'].includes(type)) {
      let query = {
        type,
        pricePerDay: { $gte: minP, $lte: maxP },
        rating: { $gte: minR }
      };

      if (queryTerm) {
        query.$or = [
          { city: new RegExp(queryTerm, 'i') },
          { state: new RegExp(queryTerm, 'i') }
        ];
      }

      let queryExec = Rental.find(query);
      if (sortBy === 'priceAsc') queryExec.sort({ pricePerDay: 1 });
      else if (sortBy === 'priceDesc') queryExec.sort({ pricePerDay: -1 });
      else if (sortBy === 'ratingDesc') queryExec.sort({ rating: -1 });

      results = await queryExec.limit(limit);

      // Fallback Rentals if empty
      if (results.length === 0) {
        results = await Rental.find({ type, pricePerDay: { $gte: minP, $lte: maxP } }).limit(6);
      }

    } else if (type === 'tour') {
      let query = {
        price: { $gte: minP, $lte: maxP },
        rating: { $gte: minR }
      };

      if (queryTerm) {
        query.$or = [
          { state: new RegExp(queryTerm, 'i') },
          { citiesVisited: new RegExp(queryTerm, 'i') },
          { name: new RegExp(queryTerm, 'i') }
        ];
      }

      let queryExec = TourPackage.find(query);
      if (sortBy === 'priceAsc') queryExec.sort({ price: 1 });
      else if (sortBy === 'priceDesc') queryExec.sort({ price: -1 });
      else if (sortBy === 'ratingDesc') queryExec.sort({ rating: -1 });

      results = await queryExec.limit(limit);

      // Fallback Tour Packages if empty
      if (results.length === 0) {
        results = await TourPackage.find({ price: { $gte: minP, $lte: maxP } }).sort({ rating: -1 }).limit(6);
      }

    } else if (type === 'attraction') {
      let query = {
        rating: { $gte: minR }
      };

      if (queryTerm) {
        query.$or = [
          { city: new RegExp(queryTerm, 'i') },
          { state: new RegExp(queryTerm, 'i') },
          { name: new RegExp(queryTerm, 'i') }
        ];
      }

      results = await TouristPlace.find(query).limit(limit);

      // Fallback Attractions if empty
      if (results.length === 0) {
        results = await TouristPlace.find({}).sort({ rating: -1 }).limit(6);
      }

    } else {
      // Global Search matching everything for a query keyword
      const queryKey = queryTerm || 'Goa';
      const regexKey = new RegExp(queryKey, 'i');

      const matchingHotels = await Hotel.find({ $or: [{ city: regexKey }, { state: regexKey }] }).limit(6);
      const matchingAttractions = await TouristPlace.find({ $or: [{ city: regexKey }, { state: regexKey }] }).limit(4);
      const matchingTours = await TourPackage.find({ $or: [{ state: regexKey }, { name: regexKey }] }).limit(4);
      const matchingFlights = await Transport.find({ type: 'flight', destCity: regexKey }).limit(3);
      const matchingTrains = await Transport.find({ type: 'train', destCity: regexKey }).limit(3);
      const matchingBuses = await Transport.find({ type: 'bus', destCity: regexKey }).limit(3);
      const matchingRentals = await Rental.find({ $or: [{ city: regexKey }, { state: regexKey }] }).limit(4);

      // Build fallback defaults if the keyword matches nothing in database
      const hasContent = matchingHotels.length > 0 || matchingTours.length > 0 || matchingAttractions.length > 0;
      
      if (!hasContent) {
        console.log(`Global search for '${queryKey}' matched nothing. Returning popular fallbacks.`);
        const fallHotels = await Hotel.find({}).sort({ rating: -1 }).limit(6);
        const fallAttractions = await TouristPlace.find({}).sort({ rating: -1 }).limit(4);
        const fallTours = await TourPackage.find({}).sort({ rating: -1 }).limit(4);
        const fallFlights = await Transport.find({ type: 'flight' }).limit(3);
        
        results = {
          hotels: fallHotels,
          attractions: fallAttractions,
          tours: fallTours,
          flights: fallFlights,
          trains: [],
          buses: [],
          rentals: [],
          isFallback: true,
          searchedKeyword: queryKey
        };
      } else {
        results = {
          hotels: matchingHotels,
          attractions: matchingAttractions,
          tours: matchingTours,
          flights: matchingFlights,
          trains: matchingTrains,
          buses: matchingBuses,
          rentals: matchingRentals,
          isFallback: false
        };
      }
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- GEOSPATIAL / RADIUS SEARCH ENDPOINT (PHASE 2 & NEARBY HOTEL SYSTEM) ---
router.get('/services/nearby', async (req, res) => {
  try {
    const { lat, lng, radius, sortBy } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ message: 'Latitude (lat) and Longitude (lng) are required query parameters.' });
    }

    const searchLat = parseFloat(lat);
    const searchLng = parseFloat(lng);
    const searchRad = radius ? parseFloat(radius) : 10; // Default 10km

    // Fetch candidate hotels and attractions
    const hotels = await Hotel.find({});
    const attractions = await TouristPlace.find({});

    // Filter hotels by distance
    const nearbyHotels = hotels.map(h => {
      const dist = getDistance(searchLat, searchLng, h.lat, h.lng);
      return { ...h.toObject(), distanceKm: Math.round(dist * 10) / 10 };
    }).filter(h => h.distanceKm <= searchRad);

    // Filter attractions by distance
    const nearbyAttractions = attractions.map(a => {
      const dist = getDistance(searchLat, searchLng, a.lat, a.lng);
      return { ...a.toObject(), distanceKm: Math.round(dist * 10) / 10 };
    }).filter(a => a.distanceKm <= searchRad);

    // Sorting options for hotels
    if (sortBy === 'priceAsc') nearbyHotels.sort((a,b) => a.pricePerNight - b.pricePerNight);
    else if (sortBy === 'priceDesc') nearbyHotels.sort((a,b) => b.pricePerNight - a.pricePerNight);
    else if (sortBy === 'ratingDesc') nearbyHotels.sort((a,b) => b.rating - a.rating);
    else nearbyHotels.sort((a,b) => a.distanceKm - b.distanceKm); // Default sort by distance

    // Mock nearby airports/stations
    const nearbyTerminals = [
      { name: 'Terminal A Transit Hub', category: 'Bus Station', distanceKm: 1.2 },
      { name: 'Central Junction Station', category: 'Railway Station', distanceKm: 3.5 },
      { name: 'City Civil Airport Terminal', category: 'Airport', distanceKm: 9.8 }
    ].filter(t => t.distanceKm <= searchRad);

    res.json({
      hotels: nearbyHotels,
      attractions: nearbyAttractions,
      terminals: nearbyTerminals,
      searchedLocation: { lat: searchLat, lng: searchLng, radiusKm: searchRad }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- ROUTE PLANNER COMPARISON ENDPOINT (ROUTE PLANNER) ---
router.get('/services/route-planner', async (req, res) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) {
      return res.status(400).json({ message: 'From and To parameters are required' });
    }

    // 1. Find source and destination coordinate nodes
    let srcNode = await Location.findOne({ name: new RegExp('^' + from.trim() + '$', 'i') });
    if (!srcNode) {
      srcNode = await Location.findOne({ name: new RegExp(from.trim(), 'i') });
    }
    let destNode = await Location.findOne({ name: new RegExp('^' + to.trim() + '$', 'i') });
    if (!destNode) {
      destNode = await Location.findOne({ name: new RegExp(to.trim(), 'i') });
    }

    // Fallbacks if not found in Location collection
    if (!srcNode) {
      const hotel = await Hotel.findOne({ city: new RegExp(from.trim(), 'i') });
      if (hotel) {
        srcNode = { name: hotel.city, lat: hotel.lat, lng: hotel.lng, type: 'city', state: hotel.state };
      } else {
        srcNode = { name: from, lat: 28.6139, lng: 77.2090, type: 'city', state: 'Delhi' };
      }
    }
    if (!destNode) {
      const hotel = await Hotel.findOne({ city: new RegExp(to.trim(), 'i') });
      if (hotel) {
        destNode = { name: hotel.city, lat: hotel.lat, lng: hotel.lng, type: 'city', state: hotel.state };
      } else {
        destNode = { name: to, lat: 27.1767, lng: 78.0081, type: 'city', state: 'Uttar Pradesh' };
      }
    }

    // 2. Haversine Straight-line Distance
    const aerialDistance = getDistance(srcNode.lat, srcNode.lng, destNode.lat, destNode.lng);

    // 3. Road distance and Polyline geometry via OSRM Routing Engine
    let roadDistance = aerialDistance * 1.22;
    let durationSec = (roadDistance / 55) * 3600; // 55 km/h average speed
    let routeGeometry = [[srcNode.lng, srcNode.lat], [destNode.lng, destNode.lat]]; // array of [lng, lat]

    try {
      const axios = require('axios');
      const osrmUrl = `http://router.project-osrm.org/route/v1/driving/${srcNode.lng},${srcNode.lat};${destNode.lng},${destNode.lat}?overview=full&geometries=geojson`;
      const response = await axios.get(osrmUrl, { timeout: 3500 });
      if (response.data && response.data.routes && response.data.routes.length > 0) {
        const route = response.data.routes[0];
        roadDistance = route.distance / 1000; // meters to km
        durationSec = route.duration; // seconds
        if (route.geometry && route.geometry.coordinates) {
          routeGeometry = route.geometry.coordinates;
        }
      }
    } catch (err) {
      console.warn('OSRM routing engine failed, using Haversine estimation:', err.message);
    }

    // 4. Flights logic (airports within 100km of source and destination)
    const allAirports = await Location.find({ type: 'airport' });
    let nearestSrcAirport = null;
    let minSrcDist = 100; // km
    allAirports.forEach(ap => {
      const dist = getDistance(srcNode.lat, srcNode.lng, ap.lat, ap.lng);
      if (dist < minSrcDist) {
        minSrcDist = dist;
        nearestSrcAirport = ap;
      }
    });

    let nearestDestAirport = null;
    let minDestDist = 100; // km
    allAirports.forEach(ap => {
      const dist = getDistance(destNode.lat, destNode.lng, ap.lat, ap.lng);
      if (dist < minDestDist) {
        minDestDist = dist;
        nearestDestAirport = ap;
      }
    });

    let flights = [];
    if (nearestSrcAirport && nearestDestAirport && nearestSrcAirport.code !== nearestDestAirport.code) {
      const dbFlights = await Transport.find({
        type: 'flight',
        $or: [
          { sourceCity: new RegExp(srcNode.city || srcNode.name, 'i'), destCity: new RegExp(destNode.city || destNode.name, 'i') },
          { sourceCity: new RegExp(nearestSrcAirport.city, 'i'), destCity: new RegExp(nearestDestAirport.city, 'i') }
        ]
      });

      const flightDist = getDistance(nearestSrcAirport.lat, nearestSrcAirport.lng, nearestDestAirport.lat, nearestDestAirport.lng);
      const flightDurationHrs = Math.max(1, Math.round((flightDist / 650) * 10) / 10); // 650 km/h speed
      const flightPrice = Math.round(2800 + flightDist * 3.2);

      if (dbFlights.length > 0) {
        flights = dbFlights.map(f => ({
          ...f.toObject(),
          srcAirport: nearestSrcAirport.name,
          destAirport: nearestDestAirport.name,
          srcAirportDistanceKm: Math.round(minSrcDist * 10) / 10,
          destAirportDistanceKm: Math.round(minDestDist * 10) / 10,
          flightDuration: `${flightDurationHrs}h`
        }));
      } else {
        flights = [
          {
            _id: 'dyn-flight-1',
            name: 'Air India Flight',
            type: 'flight',
            number: `AI-${100 + Math.floor(Math.random() * 900)}`,
            sourceCity: srcNode.city || srcNode.name,
            destCity: destNode.city || destNode.name,
            srcAirport: nearestSrcAirport.name,
            destAirport: nearestDestAirport.name,
            srcAirportDistanceKm: Math.round(minSrcDist * 10) / 10,
            destAirportDistanceKm: Math.round(minDestDist * 10) / 10,
            departureTime: '08:00 AM',
            arrivalTime: `${Math.round((8 + flightDurationHrs) % 24)}:00 PM`,
            price: flightPrice,
            seatsAvailable: 40,
            rating: 4.2,
            amenities: ['Free Meal', 'USB Charger'],
            flightDuration: `${flightDurationHrs}h`
          }
        ];
      }
    }

    // 5. Trains logic (railway stations within 120km)
    const allStations = await Location.find({ type: 'railway_station' });
    let nearestSrcStation = null;
    let minSrcStationDist = 120; // km
    allStations.forEach(st => {
      const dist = getDistance(srcNode.lat, srcNode.lng, st.lat, st.lng);
      if (dist < minSrcStationDist) {
        minSrcStationDist = dist;
        nearestSrcStation = st;
      }
    });

    let nearestDestStation = null;
    let minDestStationDist = 120; // km
    allStations.forEach(st => {
      const dist = getDistance(destNode.lat, destNode.lng, st.lat, st.lng);
      if (dist < minDestStationDist) {
        minDestStationDist = dist;
        nearestDestStation = st;
      }
    });

    let trains = [];
    if (nearestSrcStation && nearestDestStation) {
      const dbTrains = await Transport.find({
        type: 'train',
        $or: [
          { sourceCity: new RegExp(srcNode.city || srcNode.name, 'i'), destCity: new RegExp(destNode.city || destNode.name, 'i') },
          { sourceCity: new RegExp(nearestSrcStation.city, 'i'), destCity: new RegExp(nearestDestStation.city, 'i') }
        ]
      });

      const trainDist = getDistance(nearestSrcStation.lat, nearestSrcStation.lng, nearestDestStation.lat, nearestDestStation.lng);
      const trainDurationHrs = Math.max(1, Math.round((trainDist / 55) * 10) / 10); // 55 km/h train speed
      const trainPrice = Math.round(180 + trainDist * 0.95);

      if (dbTrains.length > 0) {
        trains = dbTrains.map(t => ({
          ...t.toObject(),
          srcStation: nearestSrcStation.name,
          destStation: nearestDestStation.name,
          srcStationDistanceKm: Math.round(minSrcStationDist * 10) / 10,
          destStationDistanceKm: Math.round(minDestStationDist * 10) / 10,
          duration: `${trainDurationHrs}h`
        }));
      } else {
        trains = [
          {
            _id: 'dyn-train-1',
            name: 'Rajdhani Express',
            type: 'train',
            number: `${12000 + Math.floor(Math.random() * 8000)}`,
            sourceCity: srcNode.city || srcNode.name,
            destCity: destNode.city || destNode.name,
            srcStation: nearestSrcStation.name,
            destStation: nearestDestStation.name,
            srcStationDistanceKm: Math.round(minSrcStationDist * 10) / 10,
            destStationDistanceKm: Math.round(minDestStationDist * 10) / 10,
            departureTime: '06:00 PM',
            arrivalTime: '07:30 AM',
            price: trainPrice,
            seatsAvailable: 65,
            rating: 4.5,
            amenities: ['AC Sleeper', 'Meal included'],
            duration: `${trainDurationHrs}h`
          }
        ];
      }
    }

    // 6. Buses logic
    const dbBuses = await Transport.find({
      type: 'bus',
      sourceCity: new RegExp(srcNode.city || srcNode.name, 'i'),
      destCity: new RegExp(destNode.city || destNode.name, 'i')
    });

    const busDurationHrs = Math.max(1, Math.round((roadDistance / 48) * 10) / 10);
    const busPrice = Math.round(180 + roadDistance * 1.35);

    let buses = [];
    if (dbBuses.length > 0) {
      buses = dbBuses.map(b => ({
        ...b.toObject(),
        routeDistanceKm: Math.round(roadDistance * 10) / 10,
        duration: `${busDurationHrs}h`
      }));
    } else {
      buses = [
        {
          _id: 'dyn-bus-1',
          name: 'Zingbus AC Sleeper',
          type: 'bus',
          number: `AP-${Math.floor(Math.random() * 90)}-F-${1000 + Math.floor(Math.random() * 9000)}`,
          sourceCity: srcNode.city || srcNode.name,
          destCity: destNode.city || destNode.name,
          departureTime: '08:30 PM',
          arrivalTime: '06:30 AM',
          price: busPrice,
          seatsAvailable: 20,
          rating: 4.1,
          amenities: ['AC Sleeper', 'Water Bottle'],
          routeDistanceKm: Math.round(roadDistance * 10) / 10,
          duration: `${busDurationHrs}h`
        }
      ];
    }

    // 7. Cabs & Cars logic
    const fuelCost = Math.round(roadDistance * 6.67);
    const tollEstimate = Math.round(roadDistance * 1.5);
    const cabFare = Math.round(150 + roadDistance * 15);
    const carTravelTimeHrs = Math.round((roadDistance / 55) * 10) / 10;

    const cabOption = {
      _id: 'cab-1',
      name: 'SUV Private Cab',
      type: 'cab',
      number: 'AP-16-EE-9932',
      sourceCity: srcNode.name,
      destCity: destNode.name,
      departureTime: 'On Demand',
      arrivalTime: `${carTravelTimeHrs}h travel time`,
      price: cabFare,
      seatsAvailable: 6,
      rating: 4.6,
      amenities: ['AC SUV', 'Tolls Included', 'GPS Tagged'],
      fuelCost,
      tollEstimate,
      cabFare,
      duration: `${carTravelTimeHrs}h`
    };

    // 8. Bikes logic
    const bikeTravelTimeHrs = Math.round((roadDistance / 40) * 10) / 10;
    const bikeFuelCost = Math.round(roadDistance * 2.22);

    const bikeOption = {
      _id: 'bike-1',
      name: 'Touring Cruiser Bike',
      type: 'bike',
      departureTime: 'On Demand',
      duration: `${bikeTravelTimeHrs}h`,
      fuelCost: bikeFuelCost,
      suggestedRoutes: [
        `National Highway Route via NH-${Math.floor(Math.random() * 40 + 1)}`,
        `Scenic State Route avoiding heavy traffic and tolls`
      ]
    };

    // 9. Tourist Place Context
    let touristContext = null;
    const isDestTourist = ['temple', 'landmark', 'tourist_place'].includes(destNode.type);
    if (isDestTourist) {
      // Fetch hotels within 25km of destNode using standard distance checks or geometry point
      const nearbyHotels = await Hotel.find({
        location: {
          $nearSphere: {
            $geometry: { type: 'Point', coordinates: [destNode.lng, destNode.lat] },
            $maxDistance: 25000 // 25km
          }
        }
      }).limit(5);

      const nearbyAttractions = await TouristPlace.find({
        location: {
          $nearSphere: {
            $geometry: { type: 'Point', coordinates: [destNode.lng, destNode.lat] },
            $maxDistance: 25000
          }
        }
      }).limit(5);

      const nearbyRestaurants = [
        { name: 'Heritage Temple Thali & Meals', rating: 4.6, distanceKm: 0.8, cuisine: 'Traditional Veg Thali' },
        { name: 'Aroma Highway Plaza Restaurant', rating: 4.3, distanceKm: 2.1, cuisine: 'North & South Indian' },
        { name: 'Mountain View Cafe', rating: 4.2, distanceKm: 3.4, cuisine: 'Fast Food & Snacks' }
      ];

      const nearbyHubs = await Location.find({
        type: { $in: ['airport', 'railway_station'] },
        location: {
          $nearSphere: {
            $geometry: { type: 'Point', coordinates: [destNode.lng, destNode.lat] },
            $maxDistance: 150000 // up to 150km
          }
        }
      }).limit(3);

      touristContext = {
        isTouristPlace: true,
        name: destNode.name,
        type: destNode.type,
        nearbyHotels,
        nearbyAttractions,
        nearbyRestaurants,
        nearbyHubs
      };
    }

    res.json({
      routeSummary: {
        from: srcNode.name,
        to: destNode.name,
        fromCoords: { lat: srcNode.lat, lng: srcNode.lng },
        toCoords: { lat: destNode.lat, lng: destNode.lng },
        straightLineDistanceKm: Math.round(aerialDistance * 10) / 10,
        estimatedRoadDistanceKm: Math.round(roadDistance * 10) / 10,
        durationSec,
        routeGeometry
      },
      flights,
      trains,
      buses,
      cab: cabOption,
      bike: bikeOption,
      touristContext
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- DETAILS PAGES ---

// Hotel autocomplete suggestions (cities with hotel counts + matching hotels)
router.get('/hotels/suggest', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    const regex = q ? new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') : null;

    const cityMatch = regex
      ? { $or: [{ city: regex }, { state: regex }] }
      : {};

    const [rawCities, rawHotels] = await Promise.all([
      Hotel.aggregate([
        { $match: cityMatch },
        {
          $group: {
            _id: { city: '$city', state: '$state' },
            count: { $sum: 1 },
            minPrice: { $min: '$pricePerNight' },
            avgRating: { $avg: '$rating' }
          }
        },
        {
          $project: {
            _id: 0,
            city: '$_id.city',
            state: '$_id.state',
            count: 1,
            minPrice: 1,
            avgRating: { $round: ['$avgRating', 1] }
          }
        }
      ]),
      Hotel.find(
        regex
          ? { $or: [{ name: regex }, { city: regex }, { state: regex }] }
          : {}
      )
        .sort({ rating: -1 })
        .limit(40)
        .select('_id name city state pricePerNight rating')
        .lean()
    ]);

    const qLower = q.toLowerCase();
    const rankCity = (c) => {
      if (!qLower) return 0;
      const city = (c.city || '').toLowerCase();
      const state = (c.state || '').toLowerCase();
      if (city === qLower) return 100;
      if (city.startsWith(qLower)) return 85;
      if (state.startsWith(qLower)) return 70;
      if (city.includes(qLower)) return 50;
      return 30;
    };
    const rankHotel = (h) => {
      if (!qLower) return 0;
      const name = (h.name || '').toLowerCase();
      const city = (h.city || '').toLowerCase();
      const state = (h.state || '').toLowerCase();
      if (name.startsWith(qLower)) return 90;
      if (city.startsWith(qLower)) return 85;
      if (state.startsWith(qLower)) return 70;
      if (name.includes(qLower)) return 55;
      return 40;
    };

    const cities = rawCities
      .sort((a, b) => rankCity(b) - rankCity(a) || b.count - a.count || a.city.localeCompare(b.city))
      .slice(0, 15);
    const hotels = rawHotels
      .sort((a, b) => rankHotel(b) - rankHotel(a) || (b.rating || 0) - (a.rating || 0))
      .slice(0, 15);

    res.json({ cities, hotels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get specific hotel details
router.get('/services/hotels/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get package details
router.get('/services/packages/:id', async (req, res) => {
  try {
    const pkg = await TourPackage.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: 'Tour package not found' });
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- AI TRAVEL ASSISTANT ENDPOINTS (PHASE 4, 9, 17, 18) ---

// 1. AI Travel planner route
router.post('/ai/plan', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ message: 'Prompt query is required' });
    
    const itinerary = await planItinerary(prompt);
    res.json(itinerary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. AI Review Analysis route
router.get('/ai/review-analyze/:hotelId', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.hotelId);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    const analysis = await analyzeReviews(hotel.reviews);
    res.json(analysis);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Add reviews and recalculate sentiment
router.post('/services/hotels/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    const user = await User.findById(req.userId);

    // Calculate micro sentiment score
    const tempAnalysis = await analyzeReviews([{ comment }]);
    
    hotel.reviews.push({
      userName: user.name,
      rating: parseFloat(rating),
      comment,
      sentimentScore: tempAnalysis.sentimentScore,
      sentimentSummary: tempAnalysis.summary
    });

    // Update global rating
    const totalRating = hotel.reviews.reduce((sum, r) => sum + r.rating, 0);
    hotel.rating = Math.round((totalRating / hotel.reviews.length) * 10) / 10;

    await hotel.save();
    res.status(201).json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 4. AI Price Prediction route
router.get('/ai/predict-price', async (req, res) => {
  try {
    const { serviceType, basePrice, travelDate } = req.query;
    if (!basePrice || !travelDate) {
      return res.status(400).json({ message: 'Missing basePrice or travelDate params' });
    }
    
    const prediction = await predictPrice(serviceType || 'hotel', parseFloat(basePrice), travelDate);
    res.json(prediction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- RECOMMENDATION ENGINE (PHASE 5) ---
router.get('/ai/recommendations', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const budget = user.preferences.budgetLevel || 'medium';
    
    let priceMax = 8000;
    if (budget === 'low') priceMax = 3000;
    if (budget === 'high') priceMax = 100000;

    // Fetch hotels matching budget
    const recommendedHotels = await Hotel.find({
      pricePerNight: { $lte: priceMax }
    }).limit(4);

    // Fetch popular tour packages
    const recommendedPackages = await TourPackage.find({
      price: { $lte: priceMax * 5 }
    }).limit(3);

    // Fetch transport
    const transportType = user.preferences.preferredTransport || 'flight';
    const recommendedFlights = await Transport.find({
      type: transportType
    }).limit(3);

    res.json({
      hotels: recommendedHotels,
      packages: recommendedPackages,
      flights: recommendedFlights
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- BOOKING OPERATIONS (PHASE 10 & 11) ---

// Create Booking
router.post('/bookings/create', authMiddleware, async (req, res) => {
  try {
    const { serviceId, type, details, checkInDate, checkOutDate, totalPrice, paymentMethod } = req.body;
    
    const user = await User.findById(req.userId);
    
    // 1. Run Fraud Check
    const fraudCheck = detectFraud({
      amount: totalPrice,
      paymentMethod,
      email: user.email,
      cardBrand: paymentMethod === 'Card' ? 'Visa' : 'Unknown'
    });

    if (fraudCheck.isFlagged) {
      return res.status(400).json({
        message: 'Transaction flagged as highly suspicious by AI Fraud Detection.',
        triggers: fraudCheck.triggers
      });
    }

    // 2. Adjust capacity based on service type
    if (type === 'hotel') {
      const hotel = await Hotel.findById(serviceId);
      if (hotel) {
        // Simple mock allocation of room
        const room = hotel.roomTypes.find(r => r.name === details.roomType);
        if (room && room.available > 0) {
          room.available -= 1;
          await hotel.save();
        } else {
          return res.status(400).json({ message: 'Selected room type is fully booked' });
        }
      }
    } else if (['flight', 'train', 'bus'].includes(type)) {
      const trans = await Transport.findById(serviceId);
      if (trans) {
        if (trans.seatsAvailable > 0) {
          trans.seatsAvailable -= 1;
          await trans.save();
        } else {
          return res.status(400).json({ message: 'Selected transport is fully booked' });
        }
      }
    } else if (['car', 'bike'].includes(type)) {
      const rent = await Rental.findById(serviceId);
      if (rent) {
        rent.available = false;
        await rent.save();
      }
    }

    // 3. Generate transaction details and invoice
    const transactionId = 'TXN-' + Math.floor(10000000 + Math.random() * 90000000);
    const invoiceNumber = 'INV-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

    const booking = new Booking({
      user: req.userId,
      type,
      serviceId,
      details,
      checkInDate,
      checkOutDate,
      totalPrice,
      paymentStatus: 'paid',
      paymentMethod,
      transactionId,
      invoiceNumber
    });

    await booking.save();

    // 4. Create Notification
    const notif = new Notification({
      user: req.userId,
      title: 'Booking Confirmed!',
      message: `Your booking for ${details.name || type} has been successfully processed. Invoice: ${invoiceNumber}`
    });
    await notif.save();

    // Trigger global Socket notification in server.js
    if (req.app.get('socketio')) {
      const io = req.app.get('socketio');
      io.emit('liveBooking', {
        type: booking.type,
        city: details.destination || 'India',
        name: details.name,
        price: booking.totalPrice,
        timestamp: new Date()
      });
      // Send user specific notification
      io.to(req.userId.toString()).emit('userNotification', {
        title: notif.title,
        message: notif.message,
        id: notif._id
      });
    }

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// View My Bookings
router.get('/bookings/my-bookings', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel Booking
router.post('/bookings/cancel/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.userId });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Restore capacity
    if (booking.type === 'hotel') {
      const hotel = await Hotel.findById(booking.serviceId);
      if (hotel) {
        const room = hotel.roomTypes.find(r => r.name === booking.details.roomType);
        if (room) {
          room.available += 1;
          await hotel.save();
        }
      }
    } else if (['flight', 'train', 'bus'].includes(booking.type)) {
      const trans = await Transport.findById(booking.serviceId);
      if (trans) {
        trans.seatsAvailable += 1;
        await trans.save();
      }
    } else if (['car', 'bike'].includes(booking.type)) {
      const rent = await Rental.findById(booking.serviceId);
      if (rent) {
        rent.available = true;
        await rent.save();
      }
    }

    // Create Notification
    const notif = new Notification({
      user: req.userId,
      title: 'Booking Cancelled',
      message: `Your booking ${booking.invoiceNumber} has been cancelled. Refund will be processed back to ${booking.paymentMethod}.`
    });
    await notif.save();

    if (req.app.get('socketio')) {
      req.app.get('socketio').to(req.userId.toString()).emit('userNotification', {
        title: notif.title,
        message: notif.message,
        id: notif._id
      });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reschedule Booking
router.post('/bookings/reschedule/:id', authMiddleware, async (req, res) => {
  try {
    const { newCheckIn, newCheckOut } = req.body;
    const booking = await Booking.findOne({ _id: req.params.id, user: req.userId });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = 'rescheduled';
    booking.checkInDate = newCheckIn;
    if (newCheckOut) booking.checkOutDate = newCheckOut;

    await booking.save();

    const notif = new Notification({
      user: req.userId,
      title: 'Trip Rescheduled',
      message: `Your booking ${booking.invoiceNumber} dates have been updated to ${newCheckIn}.`
    });
    await notif.save();

    if (req.app.get('socketio')) {
      req.app.get('socketio').to(req.userId.toString()).emit('userNotification', {
        title: notif.title,
        message: notif.message,
        id: notif._id
      });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- USER WISHLIST OPERATIONS ---
router.post('/users/save-hotel', authMiddleware, async (req, res) => {
  try {
    const { hotelId } = req.body;
    const user = await User.findById(req.userId);
    if (!user.savedHotels.includes(hotelId)) {
      user.savedHotels.push(hotelId);
      await user.save();
    }
    res.json({ message: 'Hotel saved to wishlist', saved: user.savedHotels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/users/unsave-hotel', authMiddleware, async (req, res) => {
  try {
    const { hotelId } = req.body;
    const user = await User.findById(req.userId);
    user.savedHotels = user.savedHotels.filter(id => id.toString() !== hotelId);
    await user.save();
    res.json({ message: 'Hotel removed from wishlist', saved: user.savedHotels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/users/saved-hotels', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('savedHotels');
    res.json(user.savedHotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- ADMIN & ANALYTICS DASHBOARD ROUTES (PHASE 13 & 14) ---

router.get('/admin/analytics', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    // 1. Calculate revenue totals
    const bookings = await Booking.find({});
    
    let totalRevenue = 0;
    const categoryRevenue = {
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
        totalRevenue += b.totalPrice;
        categoryRevenue[b.type] += b.totalPrice;
      }
    });

    const categoryRevenueData = Object.keys(categoryRevenue).map(key => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: categoryRevenue[key]
    }));

    // 2. Monthly Revenue Trend (for Recharts Area/Line chart)
    // Construct mock trend based on last 6 months + actual loaded DB prices
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    
    const monthlyTrends = [];
    for (let i = 5; i >= 0; i--) {
      const mIdx = (currentMonth - i + 12) % 12;
      // Filter bookings of that month
      const mBookings = bookings.filter(b => {
        const bMonth = new Date(b.createdAt).getMonth();
        return bMonth === mIdx && b.status !== 'cancelled';
      });

      const mRevenue = mBookings.reduce((sum, b) => sum + b.totalPrice, 0);

      // Add a small seed if database is empty for that month
      monthlyTrends.push({
        month: months[mIdx],
        revenue: mRevenue || Math.floor(15000 + Math.random() * 30000),
        bookings: mBookings.length || Math.floor(5 + Math.random() * 10)
      });
    }

    // 3. Hotel performance ranking
    const hotels = await Hotel.find({}).limit(5);
    const hotelPerformance = hotels.map(h => ({
      name: h.name,
      rating: h.rating,
      price: h.pricePerNight,
      reviewsCount: h.reviews.length
    }));

    // 4. Popular cities counts
    // Simply fetch counts of bookings by destination
    const destinationCounts = {};
    bookings.forEach(b => {
      const dest = b.details.destination || 'Goa';
      destinationCounts[dest] = (destinationCounts[dest] || 0) + 1;
    });

    const popularCities = Object.keys(destinationCounts).map(city => ({
      city,
      bookings: destinationCounts[city]
    })).sort((a,b) => b.bookings - a.bookings).slice(0, 5);

    // Fallbacks if no bookings seeded
    if (popularCities.length === 0) {
      popularCities.push(
        { city: 'Goa', bookings: 24 },
        { city: 'Munnar', bookings: 18 },
        { city: 'Jaipur', bookings: 15 },
        { city: 'Bengaluru', bookings: 12 },
        { city: 'New Delhi', bookings: 10 }
      );
    }

    res.json({
      totalRevenue,
      totalBookings: bookings.length,
      categoryRevenue: categoryRevenueData,
      monthlyTrends,
      hotelPerformance,
      popularCities
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Notifications Endpoint
router.get('/notifications', authMiddleware, async (req, res) => {
  try {
    const list = await Notification.find({ user: req.userId }).sort({ createdAt: -1 }).limit(10);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/notifications/read-all', authMiddleware, async (req, res) => {
  try {
    await Notification.updateMany({ user: req.userId, read: false }, { read: true });
    res.json({ message: 'Notifications marked as read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CRUD Hotels (Admin)
router.post('/admin/hotels', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const hotel = new Hotel(req.body);
    await hotel.save();
    res.status(201).json(hotel);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/admin/hotels/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(hotel);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/admin/hotels/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ message: 'Hotel deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
