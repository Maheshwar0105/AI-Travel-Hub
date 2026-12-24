const mongoose = require('mongoose');

// User Schema
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  preferences: {
    budgetLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    preferredTransport: { type: String, enum: ['flight', 'train', 'bus', 'taxi'], default: 'flight' },
    savedDestinations: [String]
  },
  savedHotels: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' }],
  createdAt: { type: Date, default: Date.now }
});

// Hotel Schema
const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  state: { type: String, required: true },
  city: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, default: 4.0 },
  amenities: [String],
  images: [String],
  lat: { type: Number },
  lng: { type: Number },
  location: {
    type: { type: String, default: 'Point', enum: ['Point'] },
    coordinates: { type: [Number] } // [lng, lat]
  },
  roomTypes: [{
    name: { type: String }, // Deluxe, Suite, Standard
    price: { type: Number },
    capacity: { type: Number },
    available: { type: Number, default: 5 }
  }],
  reviews: [{
    userName: { type: String },
    rating: { type: Number },
    comment: { type: String },
    sentimentScore: { type: Number }, // -1 to 1
    sentimentSummary: { type: String },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

// Transport Schema (Flights, Trains, Buses, Taxis)
const TransportSchema = new mongoose.Schema({
  type: { type: String, enum: ['flight', 'train', 'bus', 'taxi'], required: true },
  name: { type: String, required: true }, // Air India, Rajdhani Express, etc.
  number: { type: String }, // Flight No, Train No, Bus Plate, Taxi Plate
  sourceState: { type: String, required: true },
  sourceCity: { type: String, required: true },
  destState: { type: String, required: true },
  destCity: { type: String, required: true },
  departureTime: { type: String }, // e.g. "08:30 AM"
  arrivalTime: { type: String },
  price: { type: Number, required: true },
  seatsAvailable: { type: Number, default: 40 },
  rating: { type: Number, default: 4.2 },
  amenities: [String],
  createdAt: { type: Date, default: Date.now }
});

// Rental Schema (Cars, Bikes)
const RentalSchema = new mongoose.Schema({
  type: { type: String, enum: ['car', 'bike'], required: true },
  name: { type: String, required: true }, // Hyundai i20, Royal Enfield, etc.
  state: { type: String, required: true },
  city: { type: String, required: true },
  pricePerDay: { type: Number, required: true },
  specs: {
    transmission: String, // Automatic, Manual (cars) or Manual (bikes)
    fuel: String, // Petrol, Diesel, Electric
    engine: String // 150cc, 1.2L, etc.
  },
  available: { type: Boolean, default: true },
  image: { type: String },
  rating: { type: Number, default: 4.5 }
});

// Tour Package Schema
const TourPackageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  state: { type: String, required: true },
  citiesVisited: [String],
  durationDays: { type: Number, required: true },
  price: { type: Number, required: true },
  images: [String],
  rating: { type: Number, default: 4.5 },
  itinerary: [{
    day: Number,
    title: String,
    description: String
  }],
  inclusions: [String],
  exclusions: [String],
  createdAt: { type: Date, default: Date.now }
});

// Tourist Place / Attraction Schema
const TouristPlaceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  state: { type: String, required: true },
  city: { type: String, required: true },
  category: { type: String, default: 'Sightseeing' }, // Beach, Temple, Monument, Nature, Museum
  rating: { type: Number, default: 4.5 },
  lat: { type: Number },
  lng: { type: Number },
  location: {
    type: { type: String, default: 'Point', enum: ['Point'] },
    coordinates: { type: [Number] } // [lng, lat]
  },
  image: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// Location Schema
const LocationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g. "Vijayawada", "Mallikarjuna Temple"
  type: { 
    type: String, 
    enum: ['city', 'state', 'landmark', 'temple', 'tourist_place', 'airport', 'railway_station'], 
    required: true 
  },
  state: { type: String, required: true },
  city: { type: String }, // Parent city if landmark/airport
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  location: {
    type: { type: String, default: 'Point', enum: ['Point'] },
    coordinates: { type: [Number], required: true } // [lng, lat]
  },
  code: { type: String }, // airport or station code (e.g. VGA, NDLS)
  createdAt: { type: Date, default: Date.now }
});

// Booking Schema
const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['hotel', 'flight', 'train', 'bus', 'taxi', 'bike', 'car', 'tour'], required: true },
  serviceId: { type: mongoose.Schema.Types.ObjectId, required: true },
  details: {
    name: String,
    source: String,
    destination: String,
    date: String,
    roomType: String,
    days: Number,
    vehicleName: String,
    passengerName: String,
    seatNumber: String
  },
  checkInDate: { type: String }, // or journeyDate
  checkOutDate: { type: String },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['booked', 'cancelled', 'rescheduled'], default: 'booked' },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'paid' },
  paymentMethod: { type: String, default: 'UPI' },
  transactionId: { type: String, required: true },
  invoiceNumber: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Notification Schema
const NotificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Database Index Optimization (indexing for fast search & location queries)
HotelSchema.index({ city: 1, state: 1 });
HotelSchema.index({ pricePerNight: 1, rating: -1 });
HotelSchema.index({ location: '2dsphere' });

TransportSchema.index({ sourceCity: 1, destCity: 1, type: 1 });
TransportSchema.index({ price: 1 });

RentalSchema.index({ city: 1, type: 1 });
RentalSchema.index({ pricePerDay: 1 });

TourPackageSchema.index({ state: 1 });
TourPackageSchema.index({ price: 1 });

TouristPlaceSchema.index({ city: 1, state: 1 });
TouristPlaceSchema.index({ location: '2dsphere' });

LocationSchema.index({ location: '2dsphere' });
LocationSchema.index({ name: 'text' });

BookingSchema.index({ user: 1, status: 1 });

module.exports = {
  User: mongoose.model('User', UserSchema),
  Hotel: mongoose.model('Hotel', HotelSchema),
  Transport: mongoose.model('Transport', TransportSchema),
  Rental: mongoose.model('Rental', RentalSchema),
  TourPackage: mongoose.model('TourPackage', TourPackageSchema),
  TouristPlace: mongoose.model('TouristPlace', TouristPlaceSchema),
  Location: mongoose.model('Location', LocationSchema),
  Booking: mongoose.model('Booking', BookingSchema),
  Notification: mongoose.model('Notification', NotificationSchema)
};
