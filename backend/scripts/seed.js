const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const { User, Hotel, Transport, Rental, TourPackage, TouristPlace, Location } = require('../models/Schemas');

dotenv.config();

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travel-super-app';

// Define 28 Indian States with key cities, airports, railway stations, and baseline coordinates
const indianStates = [
  {
    state: 'Andhra Pradesh',
    cities: [
      { name: 'Visakhapatnam', lat: 17.6868, lng: 83.2185, airport: 'VTZ', station: 'VSKP' },
      { name: 'Tirupati', lat: 13.6288, lng: 79.4192, airport: 'TIR', station: 'TPTY' }
    ]
  },
  {
    state: 'Arunachal Pradesh',
    cities: [
      { name: 'Itanagar', lat: 27.0844, lng: 93.6053, airport: 'HGI', station: 'NHLN' },
      { name: 'Tawang', lat: 27.5862, lng: 91.8594, airport: 'TEZ', station: 'GPZ' }
    ]
  },
  {
    state: 'Assam',
    cities: [
      { name: 'Guwahati', lat: 26.1445, lng: 91.7362, airport: 'GAU', station: 'GHY' },
      { name: 'Kaziranga', lat: 26.5775, lng: 93.1711, airport: 'JRH', station: 'JKB' }
    ]
  },
  {
    state: 'Bihar',
    cities: [
      { name: 'Patna', lat: 25.5941, lng: 85.1376, airport: 'PAT', station: 'PNBE' },
      { name: 'Gaya', lat: 24.7955, lng: 84.9994, airport: 'GAY', station: 'GAYA' }
    ]
  },
  {
    state: 'Chhattisgarh',
    cities: [
      { name: 'Raipur', lat: 21.2514, lng: 81.6296, airport: 'RPR', station: 'R' },
      { name: 'Bilaspur', lat: 22.0790, lng: 82.1391, airport: 'RPR', station: 'BSP' }
    ]
  },
  {
    state: 'Goa',
    cities: [
      { name: 'North Goa', lat: 15.5562, lng: 73.7517, airport: 'GOX', station: 'KRMI' },
      { name: 'South Goa', lat: 15.2189, lng: 73.9312, airport: 'GOI', station: 'MAO' }
    ]
  },
  {
    state: 'Gujarat',
    cities: [
      { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, airport: 'AMD', station: 'ADI' },
      { name: 'Surat', lat: 21.1702, lng: 72.8311, airport: 'STV', station: 'ST' }
    ]
  },
  {
    state: 'Haryana',
    cities: [
      { name: 'Gurugram', lat: 28.4595, lng: 77.0266, airport: 'DEL', station: 'GGN' },
      { name: 'Faridabad', lat: 28.4089, lng: 77.3178, airport: 'DEL', station: 'FDB' }
    ]
  },
  {
    state: 'Himachal Pradesh',
    cities: [
      { name: 'Shimla', lat: 31.1048, lng: 77.1734, airport: 'SLN', station: 'SML' },
      { name: 'Manali', lat: 32.2396, lng: 77.1887, airport: 'KUU', station: 'CDG' }
    ]
  },
  {
    state: 'Jharkhand',
    cities: [
      { name: 'Ranchi', lat: 23.3441, lng: 85.3096, airport: 'IXR', station: 'RNC' },
      { name: 'Jamshedpur', lat: 22.8046, lng: 86.2029, airport: 'IXR', station: 'TATA' }
    ]
  },
  {
    state: 'Karnataka',
    cities: [
      { name: 'Bengaluru', lat: 12.9716, lng: 77.5946, airport: 'BLR', station: 'SBC' },
      { name: 'Mysuru', lat: 12.2958, lng: 76.6394, airport: 'MYQ', station: 'MYS' }
    ]
  },
  {
    state: 'Kerala',
    cities: [
      { name: 'Kochi', lat: 9.9312, lng: 76.2673, airport: 'COK', station: 'ERS' },
      { name: 'Munnar', lat: 10.0889, lng: 77.0595, airport: 'COK', station: 'AWY' }
    ]
  },
  {
    state: 'Madhya Pradesh',
    cities: [
      { name: 'Bhopal', lat: 23.2599, lng: 77.4126, airport: 'BHO', station: 'BPL' },
      { name: 'Indore', lat: 22.7196, lng: 75.8577, airport: 'IDR', station: 'INDB' }
    ]
  },
  {
    state: 'Maharashtra',
    cities: [
      { name: 'Mumbai', lat: 19.0760, lng: 72.8777, airport: 'BOM', station: 'CSMT' },
      { name: 'Pune', lat: 18.5204, lng: 73.8567, airport: 'PNQ', station: 'PUNE' }
    ]
  },
  {
    state: 'Manipur',
    cities: [
      { name: 'Imphal', lat: 24.8170, lng: 93.9368, airport: 'IMF', station: 'DIM' }
    ]
  },
  {
    state: 'Meghalaya',
    cities: [
      { name: 'Shillong', lat: 25.5788, lng: 91.8931, airport: 'SHL', station: 'GHY' }
    ]
  },
  {
    state: 'Mizoram',
    cities: [
      { name: 'Aizawl', lat: 23.7307, lng: 92.7173, airport: 'AJL', station: 'HRMY' }
    ]
  },
  {
    state: 'Nagaland',
    cities: [
      { name: 'Kohima', lat: 25.6751, lng: 94.1086, airport: 'DMU', station: 'DMV' }
    ]
  },
  {
    state: 'Odisha',
    cities: [
      { name: 'Bhubaneswar', lat: 20.2961, lng: 85.8245, airport: 'BBI', station: 'BBS' },
      { name: 'Puri', lat: 19.8134, lng: 85.8315, airport: 'BBI', station: 'PURI' }
    ]
  },
  {
    state: 'Punjab',
    cities: [
      { name: 'Amritsar', lat: 31.6340, lng: 74.8723, airport: 'ATQ', station: 'ASR' },
      { name: 'Ludhiana', lat: 30.9010, lng: 75.8573, airport: 'ATQ', station: 'LDH' }
    ]
  },
  {
    state: 'Rajasthan',
    cities: [
      { name: 'Jaipur', lat: 26.9124, lng: 75.7873, airport: 'JAI', station: 'JP' },
      { name: 'Jodhpur', lat: 26.2389, lng: 73.0243, airport: 'JDH', station: 'JU' }
    ]
  },
  {
    state: 'Sikkim',
    cities: [
      { name: 'Gangtok', lat: 27.3314, lng: 88.6138, airport: 'PAK', station: 'NJP' }
    ]
  },
  {
    state: 'Tamil Nadu',
    cities: [
      { name: 'Chennai', lat: 13.0827, lng: 80.2707, airport: 'MAA', station: 'MAS' },
      { name: 'Ooty', lat: 11.4064, lng: 76.6932, airport: 'CJB', station: 'UAM' }
    ]
  },
  {
    state: 'Telangana',
    cities: [
      { name: 'Hyderabad', lat: 17.3850, lng: 78.4867, airport: 'HYD', station: 'HYB' }
    ]
  },
  {
    state: 'Tripura',
    cities: [
      { name: 'Agartala', lat: 23.8315, lng: 91.2868, airport: 'IXA', station: 'AGTL' }
    ]
  },
  {
    state: 'Uttar Pradesh',
    cities: [
      { name: 'Lucknow', lat: 26.8467, lng: 80.9462, airport: 'LKO', station: 'LJN' },
      { name: 'Agra', lat: 27.1767, lng: 78.0081, airport: 'AGR', station: 'AGC' }
    ]
  },
  {
    state: 'Uttarakhand',
    cities: [
      { name: 'Nainital', lat: 29.3919, lng: 79.4542, airport: 'DFN', station: 'LKU' },
      { name: 'Dehradun', lat: 30.3165, lng: 78.0322, airport: 'DED', station: 'DDN' }
    ]
  },
  {
    state: 'West Bengal',
    cities: [
      { name: 'Kolkata', lat: 22.5726, lng: 88.3639, airport: 'CCU', station: 'HWH' },
      { name: 'Darjeeling', lat: 27.0410, lng: 88.2627, airport: 'IXB', station: 'DJ' }
    ]
  }
];

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('Connected.');

    console.log('Clearing collection contents...');
    await User.deleteMany({});
    await Hotel.deleteMany({});
    await Transport.deleteMany({});
    await Rental.deleteMany({});
    await TourPackage.deleteMany({});
    await TouristPlace.deleteMany({});
    await Location.deleteMany({});
    console.log('Cleared.');

    // 1. Seed System Locations
    console.log('Seeding Locations database...');
    const locationsToInsert = [];

    // Seed special temples & landmarks
    const specialLocations = [
      { name: 'Mallikarjuna Temple', type: 'temple', state: 'Andhra Pradesh', city: 'Srisailam', lat: 16.0740, lng: 78.8681 },
      { name: 'Srisailam', type: 'city', state: 'Andhra Pradesh', city: 'Srisailam', lat: 16.0740, lng: 78.8681 },
      { name: 'Taj Mahal', type: 'landmark', state: 'Uttar Pradesh', city: 'Agra', lat: 27.1751, lng: 78.0421 },
      { name: 'Charminar', type: 'landmark', state: 'Telangana', city: 'Hyderabad', lat: 17.3616, lng: 78.4747 },
      { name: 'Tirupati Temple', type: 'temple', state: 'Andhra Pradesh', city: 'Tirupati', lat: 13.6833, lng: 79.3500 },
      { name: 'Mysore Palace', type: 'landmark', state: 'Karnataka', city: 'Mysore', lat: 12.3051, lng: 76.6551 },
      { name: 'Kedarnath Temple', type: 'temple', state: 'Uttarakhand', city: 'Kedarnath', lat: 30.7352, lng: 79.0669 },
      { name: 'Kedarnath', type: 'city', state: 'Uttarakhand', city: 'Kedarnath', lat: 30.7352, lng: 79.0669 },
      { name: 'Delhi', type: 'city', state: 'Delhi', city: 'Delhi', lat: 28.6139, lng: 77.2090 },
      { name: 'Vijayawada', type: 'city', state: 'Andhra Pradesh', city: 'Vijayawada', lat: 16.5062, lng: 80.6480 },
      { name: 'Bangalore', type: 'city', state: 'Karnataka', city: 'Bangalore', lat: 12.9716, lng: 77.5946 },
      { name: 'Mysore', type: 'city', state: 'Karnataka', city: 'Mysore', lat: 12.2958, lng: 76.6394 },
      { name: 'Vijayawada Airport (VGA)', type: 'airport', state: 'Andhra Pradesh', city: 'Vijayawada', lat: 16.5304, lng: 80.7959, code: 'VGA' },
      { name: 'Vijayawada Railway Station (BZA)', type: 'railway_station', state: 'Andhra Pradesh', city: 'Vijayawada', lat: 16.5186, lng: 80.6200, code: 'BZA' },
      { name: 'Bangalore Airport (BLR)', type: 'airport', state: 'Karnataka', city: 'Bangalore', lat: 13.1986, lng: 77.7066, code: 'BLR' },
      { name: 'Bangalore Railway Station (SBC)', type: 'railway_station', state: 'Karnataka', city: 'Bangalore', lat: 12.9781, lng: 77.5697, code: 'SBC' },
      { name: 'Mysore Airport (MYQ)', type: 'airport', state: 'Karnataka', city: 'Mysore', lat: 12.2307, lng: 76.6467, code: 'MYQ' },
      { name: 'Mysore Railway Station (MYS)', type: 'railway_station', state: 'Karnataka', city: 'Mysore', lat: 12.3164, lng: 76.6436, code: 'MYS' },
      { name: 'Delhi Airport (DEL)', type: 'airport', state: 'Delhi', city: 'Delhi', lat: 28.5562, lng: 77.1000, code: 'DEL' },
      { name: 'Delhi Railway Station (NDLS)', type: 'railway_station', state: 'Delhi', city: 'Delhi', lat: 28.6416, lng: 77.2208, code: 'NDLS' }
    ];

    specialLocations.forEach(loc => {
      locationsToInsert.push({
        name: loc.name,
        type: loc.type,
        state: loc.state,
        city: loc.city,
        lat: loc.lat,
        lng: loc.lng,
        location: { type: 'Point', coordinates: [loc.lng, loc.lat] }
      });
    });

    // Loop through state capital cities
    indianStates.forEach(sItem => {
      sItem.cities.forEach(cItem => {
        // City Location
        locationsToInsert.push({
          name: cItem.name,
          type: 'city',
          state: sItem.state,
          city: cItem.name,
          lat: cItem.lat,
          lng: cItem.lng,
          location: { type: 'Point', coordinates: [cItem.lng, cItem.lat] }
        });

        // Airport Location
        if (cItem.airport) {
          locationsToInsert.push({
            name: `${cItem.name} Airport (${cItem.airport})`,
            type: 'airport',
            state: sItem.state,
            city: cItem.name,
            lat: cItem.lat + 0.02,
            lng: cItem.lng + 0.02,
            code: cItem.airport,
            location: { type: 'Point', coordinates: [cItem.lng + 0.02, cItem.lat + 0.02] }
          });
        }

        // Railway Station Location
        if (cItem.station) {
          locationsToInsert.push({
            name: `${cItem.name} Railway Station (${cItem.station})`,
            type: 'railway_station',
            state: sItem.state,
            city: cItem.name,
            lat: cItem.lat - 0.01,
            lng: cItem.lng - 0.01,
            code: cItem.station,
            location: { type: 'Point', coordinates: [cItem.lng - 0.01, cItem.lat - 0.01] }
          });
        }
      });
    });

    const uniqueLocations = [];
    const seenNames = new Set();
    locationsToInsert.forEach(loc => {
      const key = loc.name.toLowerCase();
      if (!seenNames.has(key)) {
        seenNames.add(key);
        uniqueLocations.push(loc);
      }
    });

    await Location.insertMany(uniqueLocations);
    console.log(`Successfully seeded ${uniqueLocations.length} locations.`);

    // 2. Seed Users
    console.log('Creating System Users...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    const users = [
      {
        name: 'Admin User',
        email: 'admin@travel.com',
        password: hashedPassword,
        role: 'admin',
        preferences: { budgetLevel: 'high', preferredTransport: 'flight', savedDestinations: ['Goa'] }
      },
      {
        name: 'Normal User',
        email: 'user@travel.com',
        password: hashedPassword,
        role: 'user',
        preferences: { budgetLevel: 'medium', preferredTransport: 'train', savedDestinations: ['Kerala'] }
      }
    ];
    await User.insertMany(users);
    console.log('Users created.');

    // 2. Generate 560+ Hotels (10 hotels per state city)
    console.log('Generating 560+ Hotels...');
    const hotelsToInsert = [];
    const hotelTypes = [
      { prefix: 'Grand Palace', type: 'Luxury Resort', priceRange: [10000, 22000], rating: 4.8 },
      { prefix: 'Premium Regency', type: 'Hotel', priceRange: [4500, 8500], rating: 4.4 },
      { prefix: 'Backpacker Central', type: 'Hostel', priceRange: [800, 1600], rating: 4.1 },
      { prefix: 'Heritage Haveli', type: 'Heritage Villa', priceRange: [7500, 14000], rating: 4.6 },
      { prefix: 'Nature Hideaway', type: 'Resort', priceRange: [6000, 12000], rating: 4.5 },
      { prefix: 'Comfort Inn', type: 'Hotel', priceRange: [3000, 5000], rating: 4.0 },
      { prefix: 'City Shelter', type: 'Hotel', priceRange: [2200, 3800], rating: 3.9 },
      { prefix: 'Travellers Nest', type: 'Hostel', priceRange: [600, 1200], rating: 4.2 },
      { prefix: 'Riverside Log Cabin', type: 'Resort', priceRange: [8000, 16000], rating: 4.7 },
      { prefix: 'Sattvik Residency', type: 'Hotel', priceRange: [1800, 3200], rating: 4.3 }
    ];

    const standardAmenities = ['Free WiFi', 'Swimming Pool', 'Spa & Wellness', 'AC Rooms', 'Restaurant', 'Gym', 'Bar', 'Room Service'];

    indianStates.forEach(stateItem => {
      stateItem.cities.forEach(cityItem => {
        hotelTypes.forEach((hType, index) => {
          const latOffset = (Math.random() - 0.5) * 0.05;
          const lngOffset = (Math.random() - 0.5) * 0.05;
          
          const price = Math.round(hType.priceRange[0] + Math.random() * (hType.priceRange[1] - hType.priceRange[0]));
          
          hotelsToInsert.push({
            name: `${cityItem.name} ${hType.prefix} ${index + 1}`,
            description: `A lovely ${hType.type} in ${cityItem.name}, ${stateItem.state} offering great local views, custom hospitality services, and modern amenities.`,
            state: stateItem.state,
            city: cityItem.name,
            pricePerNight: price,
            rating: Math.round((hType.rating - 0.2 + Math.random() * 0.4) * 10) / 10,
            amenities: standardAmenities.slice(0, 3 + Math.floor(Math.random() * 5)),
            images: [
              index % 2 === 0 ? 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
            ],
            lat: cityItem.lat + latOffset,
            lng: cityItem.lng + lngOffset,
            location: {
              type: 'Point',
              coordinates: [cityItem.lng + lngOffset, cityItem.lat + latOffset]
            },
            roomTypes: [
              { name: 'Standard Room', price: Math.round(price * 0.8), capacity: 2, available: 5 },
              { name: 'Deluxe Room', price: price, capacity: 2, available: 3 },
              { name: 'Luxury Suite', price: Math.round(price * 1.5), capacity: 3, available: 2 }
            ],
            reviews: [
              { userName: 'Vikram', rating: 5, comment: 'Incredible stay! Staff went above and beyond.', sentimentScore: 0.9, sentimentSummary: 'Excellent staff service.' },
              { userName: 'Jenny', rating: 4, comment: 'Nice room, decent food, slightly slow check-in.', sentimentScore: 0.4, sentimentSummary: 'Decent food, slower reception.' }
            ]
          });
        });
      });
    });

    await Hotel.insertMany(hotelsToInsert);
    console.log(`Successfully generated ${hotelsToInsert.length} Hotels.`);

    // Generate hotels for special locations
    console.log('Generating hotels near special landmarks...');
    const specialHotelsToInsert = [];
    const specialLocationsList = specialLocations.filter(loc => ['temple', 'landmark', 'tourist_place'].includes(loc.type));

    specialLocationsList.forEach(loc => {
      hotelTypes.slice(0, 3).forEach((hType, index) => {
        const latOffset = (Math.random() - 0.5) * 0.02;
        const lngOffset = (Math.random() - 0.5) * 0.02;
        const price = Math.round(hType.priceRange[0] + Math.random() * (hType.priceRange[1] - hType.priceRange[0]));

        specialHotelsToInsert.push({
          name: `${loc.name} Stay ${hType.prefix} ${index + 1}`,
          description: `A fine hotel situated adjacent to the prestigious ${loc.name}. Offers convenient access, premium rooms, and great hospitality.`,
          state: loc.state,
          city: loc.city || loc.name,
          pricePerNight: price,
          rating: Math.round((hType.rating - 0.2 + Math.random() * 0.4) * 10) / 10,
          amenities: standardAmenities.slice(0, 4),
          images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'],
          lat: loc.lat + latOffset,
          lng: loc.lng + lngOffset,
          location: {
            type: 'Point',
            coordinates: [loc.lng + lngOffset, loc.lat + latOffset]
          },
          roomTypes: [
            { name: 'Standard Room', price: Math.round(price * 0.8), capacity: 2, available: 5 },
            { name: 'Deluxe Room', price: price, capacity: 2, available: 3 }
          ],
          reviews: []
        });
      });
    });

    await Hotel.insertMany(specialHotelsToInsert);
    console.log(`Successfully generated ${specialHotelsToInsert.length} Hotels near landmarks.`);

    // 3. Generate 200+ Flights (Connecting all capital cities airports)
    console.log('Generating 200+ Flights...');
    const flightsToInsert = [];
    const airlines = ['IndiGo', 'Air India', 'SpiceJet', 'Akasa Air', 'Vistara'];
    
    // Connect combinations of major state capitals
    const majorAirports = [];
    indianStates.forEach(s => {
      s.cities.forEach(c => {
        if (c.airport) {
          majorAirports.push({ city: c.name, state: s.state, code: c.airport });
        }
      });
    });

    for (let i = 0; i < 220; i++) {
      const srcIdx = Math.floor(Math.random() * majorAirports.length);
      let destIdx = Math.floor(Math.random() * majorAirports.length);
      while (destIdx === srcIdx) {
        destIdx = Math.floor(Math.random() * majorAirports.length);
      }

      const src = majorAirports[srcIdx];
      const dest = majorAirports[destIdx];
      const airline = airlines[Math.floor(Math.random() * airlines.length)];
      
      const price = Math.round(3200 + Math.random() * 8000);
      const depHour = Math.floor(Math.random() * 24);
      const depMin = Math.floor(Math.random() * 4) * 15;
      const durationHours = 1 + Math.floor(Math.random() * 3);
      
      const formatTime = (h, m) => `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
      const depTime = formatTime(depHour, depMin);
      const arrTime = formatTime((depHour + durationHours) % 24, depMin);

      flightsToInsert.push({
        type: 'flight',
        name: airline,
        number: `${airline.slice(0, 2).toUpperCase()}-${100 + Math.floor(Math.random() * 900)}`,
        sourceState: src.state,
        sourceCity: src.city,
        destState: dest.state,
        destCity: dest.city,
        departureTime: depTime,
        arrivalTime: arrTime,
        price: price,
        seatsAvailable: 30 + Math.floor(Math.random() * 120),
        rating: Math.round((3.8 + Math.random() * 1.1) * 10) / 10,
        amenities: ['In-flight Meal', 'Checked Baggage 15kg', 'USB Charger']
      });
    }
    await Transport.insertMany(flightsToInsert);
    console.log(`Generated ${flightsToInsert.length} Flights.`);

    // 4. Generate 300+ Trains
    console.log('Generating 300+ Trains...');
    const trainsToInsert = [];
    const trainNames = ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Superfast Mail', 'Garib Rath'];
    
    const stations = [];
    indianStates.forEach(s => {
      s.cities.forEach(c => {
        if (c.station) {
          stations.push({ city: c.name, state: s.state, code: c.station });
        }
      });
    });

    for (let i = 0; i < 310; i++) {
      const srcIdx = Math.floor(Math.random() * stations.length);
      let destIdx = Math.floor(Math.random() * stations.length);
      while (destIdx === srcIdx) {
        destIdx = Math.floor(Math.random() * stations.length);
      }

      const src = stations[srcIdx];
      const dest = stations[destIdx];
      const name = trainNames[Math.floor(Math.random() * trainNames.length)];

      const price = Math.round(450 + Math.random() * 2500);

      trainsToInsert.push({
        type: 'train',
        name: name,
        number: `${10000 + Math.floor(Math.random() * 90000)}`,
        sourceState: src.state,
        sourceCity: src.city,
        destState: dest.state,
        destCity: dest.city,
        departureTime: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 4) * 15} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        arrivalTime: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 4) * 15} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        price: price,
        seatsAvailable: 40 + Math.floor(Math.random() * 200),
        rating: Math.round((3.9 + Math.random() * 1.0) * 10) / 10,
        amenities: ['AC Sleeper Tier', 'Food Pantry Car', 'Charging Outlets']
      });
    }
    await Transport.insertMany(trainsToInsert);
    console.log(`Generated ${trainsToInsert.length} Trains.`);

    // 5. Generate 300+ Buses
    console.log('Generating 300+ Buses...');
    const busesToInsert = [];
    const busOperators = ['KSRTC Volvo', 'SRS Travels', 'IntrCity SmartBus', 'Zingbus Premium', 'Neeta Travels'];

    for (let i = 0; i < 310; i++) {
      const srcIdx = Math.floor(Math.random() * stations.length);
      let destIdx = Math.floor(Math.random() * stations.length);
      while (destIdx === srcIdx) {
        destIdx = Math.floor(Math.random() * stations.length);
      }

      const src = stations[srcIdx];
      const dest = stations[destIdx];
      const operator = busOperators[Math.floor(Math.random() * busOperators.length)];
      const price = Math.round(500 + Math.random() * 1200);

      busesToInsert.push({
        type: 'bus',
        name: operator,
        number: `IN-${Math.floor(Math.random() * 90)}-B-${1000 + Math.floor(Math.random() * 9000)}`,
        sourceState: src.state,
        sourceCity: src.city,
        destState: dest.state,
        destCity: dest.city,
        departureTime: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 4) * 15} PM`,
        arrivalTime: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 4) * 15} AM`,
        price: price,
        seatsAvailable: 10 + Math.floor(Math.random() * 30),
        rating: Math.round((3.7 + Math.random() * 1.2) * 10) / 10,
        amenities: ['AC Sleeper', 'Mineral Water', 'Blankets']
      });
    }
    await Transport.insertMany(busesToInsert);
    console.log(`Generated ${busesToInsert.length} Buses.`);

    // 6. Generate 112+ Tour Packages (4 packages per state)
    console.log('Generating 112+ Tour Packages...');
    const packagesToInsert = [];
    const packageThemes = [
      { name: 'Heritage & History Highlights', duration: 4, multiplier: 1.2, inclusions: ['Heritage Haveli Stay', 'Private Car Tour', 'Local Guide'] },
      { name: 'Adventure & Camping Exploration', duration: 5, multiplier: 1.0, inclusions: ['Camp/Tent Stay', 'Hiking Equipment', 'Campfire Dinner'] },
      { name: 'Relaxing Luxury Getaway', duration: 3, multiplier: 1.8, inclusions: ['Resort Suite Stay', 'Ayurvedic Massage', 'Buffet Dining'] },
      { name: 'Complete Cultural Experience', duration: 6, multiplier: 1.4, inclusions: ['Boutique Stays', 'Folk Event Tickets', 'All Breakfasts'] }
    ];

    indianStates.forEach(s => {
      packageThemes.forEach(theme => {
        packagesToInsert.push({
          name: `${s.state} ${theme.name}`,
          description: `Unlock the ultimate vacation context in ${s.state} with our guided ${theme.duration}-day travel plan including stays and transfers.`,
          state: s.state,
          citiesVisited: s.cities.map(c => c.name),
          durationDays: theme.duration,
          price: Math.round(theme.duration * 3200 * theme.multiplier),
          images: ['https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'],
          rating: Math.round((4.2 + Math.random() * 0.7) * 10) / 10,
          itinerary: Array.from({ length: theme.duration }, (_, i) => ({
            day: i + 1,
            title: `Exploration Phase ${i + 1}`,
            description: `Visit key tourist sights in ${s.cities[0].name} and surrounding locales.`
          })),
          inclusions: theme.inclusions,
          exclusions: ['Flights or trains to the state', 'Personal tips & beverage bar tabs']
        });
      });
    });
    await TourPackage.insertMany(packagesToInsert);
    console.log(`Generated ${packagesToInsert.length} Tour Packages.`);

    // 7. Generate 150+ Tourist Attractions
    console.log('Generating 150+ Tourist Attractions...');
    const attractionsToInsert = [];
    const attractionCategories = ['Beach', 'Temple', 'Monument', 'Nature', 'Museum', 'Waterfall', 'Fort'];

    indianStates.forEach(s => {
      s.cities.forEach(c => {
        // Create 3 attractions per city
        const categoriesSelected = [
          attractionCategories[Math.floor(Math.random() * attractionCategories.length)],
          attractionCategories[Math.floor(Math.random() * attractionCategories.length)]
        ];
        
        categoriesSelected.forEach((cat, idx) => {
          attractionsToInsert.push({
            name: `${c.name} Famous ${cat} Spot ${idx + 1}`,
            description: `A must-visit local landmark in ${c.name} popular for history, sightseeing, photography and relaxation.`,
            state: s.state,
            city: c.name,
            category: cat,
            rating: Math.round((4.0 + Math.random() * 0.9) * 10) / 10,
            lat: c.lat + (Math.random() - 0.5) * 0.03,
            lng: c.lng + (Math.random() - 0.5) * 0.03,
            location: {
              type: 'Point',
              coordinates: [c.lng + (Math.random() - 0.5) * 0.03, c.lat + (Math.random() - 0.5) * 0.03]
            },
            image: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80'
          });
        });
      });
    });
    await TouristPlace.insertMany(attractionsToInsert);
    console.log(`Generated ${attractionsToInsert.length} Tourist Attractions.`);

    // Generate attractions near special locations
    console.log('Generating attractions near special landmarks...');
    const specialAttractionsToInsert = [];
    const specialLocationsListForAtt = specialLocations.filter(loc => ['temple', 'landmark', 'tourist_place'].includes(loc.type));
    
    specialLocationsListForAtt.forEach(loc => {
      specialAttractionsToInsert.push({
        name: `${loc.name} Gardens & Plaza`,
        description: `Scenic gardens and park area surrounding ${loc.name} perfect for evening walks.`,
        state: loc.state,
        city: loc.city || loc.name,
        category: 'Nature',
        rating: 4.5,
        lat: loc.lat + 0.005,
        lng: loc.lng - 0.005,
        location: {
          type: 'Point',
          coordinates: [loc.lng - 0.005, loc.lat + 0.005]
        },
        image: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80'
      });
      specialAttractionsToInsert.push({
        name: `${loc.name} View Point`,
        description: `Panoramic viewpoint offering clean views of ${loc.name} and surrounding hills.`,
        state: loc.state,
        city: loc.city || loc.name,
        category: 'Sightseeing',
        rating: 4.7,
        lat: loc.lat - 0.006,
        lng: loc.lng + 0.006,
        location: {
          type: 'Point',
          coordinates: [loc.lng + 0.006, loc.lat - 0.006]
        },
        image: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80'
      });
    });

    await TouristPlace.insertMany(specialAttractionsToInsert);
    console.log(`Successfully generated ${specialAttractionsToInsert.length} Attractions near landmarks.`);

    // 8. Generate some local Rentals (Cars/Bikes) in all capital cities
    console.log('Generating Local Car & Bike Rentals...');
    const rentalTypes = [
      { name: 'Royal Enfield Bullet 350', type: 'bike', price: 900, engine: '350cc' },
      { name: 'Honda Activa 6G', type: 'bike', price: 450, engine: '110cc' },
      { name: 'Mahindra Thar SUV', type: 'car', price: 3800, engine: '2.0L' },
      { name: 'Maruti Suzuki Swift', type: 'car', price: 1400, engine: '1.2L' }
    ];

    const rentalsToInsert = [];
    indianStates.forEach(s => {
      s.cities.forEach(c => {
        rentalTypes.forEach(r => {
          rentalsToInsert.push({
            type: r.type,
            name: `${c.name} ${r.name}`,
            state: s.state,
            city: c.name,
            pricePerDay: r.price,
            specs: {
              transmission: r.type === 'car' ? 'Manual' : 'Clutchless',
              fuel: 'Petrol',
              engine: r.engine
            },
            available: true,
            rating: Math.round((4.3 + Math.random() * 0.6) * 10) / 10
          });
        });
      });
    });
    await Rental.insertMany(rentalsToInsert);
    console.log(`Generated ${rentalsToInsert.length} local car/bike rentals.`);

    console.log('Algorithmic database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
