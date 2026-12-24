const { GoogleGenAI } = require('@google/generative-ai');

// Initialize Gemini API if API key is provided
let genAI = null;
if (process.env.GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    console.log('Gemini AI initialized successfully.');
  } catch (err) {
    console.error('Error initializing Gemini AI:', err);
  }
} else {
  console.log('No GEMINI_API_KEY found in environment. Using high-fidelity AI simulation engine.');
}

// 1. AI Travel Itinerary Planner
async function planItinerary(prompt) {
  const query = prompt.toLowerCase();
  
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      const systemPrompt = `You are a helpful travel planner assistant. Generate a highly detailed, professional travel itinerary. Respond ONLY with a valid JSON object matching the following structure:
      {
        "tripTitle": "Name of the trip",
        "duration": "Number of days",
        "budgetLevel": "Low/Medium/High",
        "itinerary": [
          {
            "day": 1,
            "title": "Title for Day 1",
            "activities": ["Activity 1", "Activity 2"],
            "placesToVisit": ["Place 1", "Place 2"],
            "mealSuggestions": "Meal recommendations",
            "tips": "Tips for this day"
          }
        ],
        "recommendedHotels": ["Hotel A", "Hotel B"],
        "recommendedTransport": "Flight/Train details",
        "estimatedCost": 15000
      }
      Do not include markdown blocks like \`\`\`json. Return only the raw JSON.`;

      const response = await model.generateContent([systemPrompt, prompt]);
      const text = response.response.text().trim();
      
      // Clean potential JSON markdown blocks if Gemini returns them despite instructions
      const cleanText = text.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
      return JSON.parse(cleanText);
    } catch (err) {
      console.warn('Gemini API call failed, falling back to local simulator:', err.message);
    }
  }

  // High-fidelity Local Fallback System
  // Let's generate a stunning mock response based on keywords
  let tripTitle = 'Custom India Tour';
  let duration = '5 Days';
  let budgetLevel = 'Medium';
  let estimatedCost = 18000;
  let recommendedHotels = ['Goa Taj Exotica Resort', 'Baga Beach Backpackers Hostel'];
  let recommendedTransport = 'IndiGo Flight 6E-2134';
  let itinerary = [];

  if (query.includes('goa')) {
    tripTitle = 'Ultimate Goa Beach & Watersports Getaway';
    duration = '5 Days';
    recommendedHotels = ['Goa Taj Exotica Resort & Spa', 'Baga Beach Backpackers Hostel'];
    recommendedTransport = 'IndiGo Flight 6E-2134 (New Delhi to Goa)';
    estimatedCost = query.includes('budget') ? 8000 : 25000;
    budgetLevel = query.includes('budget') ? 'Low' : 'High';
    itinerary = [
      {
        day: 1,
        title: 'Sunset Cruise & Beach Dinner',
        activities: ['Arrive at Mopa/Dabolim airport', 'Check in to resort/hostel', 'Sunset DJ Cruise on Mandovi River'],
        placesToVisit: ['Panaji Riverfront', 'Baga Beach'],
        mealSuggestions: 'Try Goan Fish Curry at Britto\'s',
        tips: 'Pre-book cruise tickets to avoid peak queue lines.'
      },
      {
        day: 2,
        title: 'North Goa Forts & Beaches',
        activities: ['Visit Aguada Fort', 'Dolphin sightseeing tour', 'Beach hopping & sunbathing'],
        placesToVisit: ['Fort Aguada', 'Sinquerim Beach', 'Anjuna Flea Market'],
        mealSuggestions: 'Sattvik breakfast or beachside shacks',
        tips: 'Wear comfortable walking shoes for climbing the fort lighthouse.'
      },
      {
        day: 3,
        title: 'Adventure Watersports Carnival',
        activities: ['Parasailing', 'Banana boat rides', 'Scuba diving trials at Grand Island'],
        placesToVisit: ['Grand Island', 'Calangute Beach'],
        mealSuggestions: 'Buffet lunch included in scuba package',
        tips: 'Carry waterproof dry bags for your electronics.'
      },
      {
        day: 4,
        title: 'Heritage Walk & Old Goa Churches',
        activities: ['Explore Portuguese-style homes', 'Visit ancient basilica', 'Walk through spice plantations'],
        placesToVisit: ['Basilica of Bom Jesus', 'Fontainhas White Town', 'Sahakari Spice Farm'],
        mealSuggestions: 'Traditional Goan buffet served on a banana leaf',
        tips: 'Dress modestly when entering the churches (shoulders and knees covered).'
      },
      {
        day: 5,
        title: 'Shopping & Departure',
        activities: ['Local cashew nut tasting', 'Souvenir shopping', 'Board return flight/train'],
        placesToVisit: ['Panaji Local Market', 'Dabolim Airport'],
        mealSuggestions: 'Woodfired pizza at a local boutique cafe',
        tips: 'Arrive at the airport 2 hours early due to high tourist traffic.'
      }
    ];
  } else if (query.includes('kerala')) {
    tripTitle = 'Kerala Backwaters & Tea Garden Serenity';
    duration = '4 Days';
    recommendedHotels = ['Munnar Tea Hills Resort', 'Alleppey Lagoon Houseboats'];
    recommendedTransport = 'KSRTC Multi-Axle Scania Bus (Bengaluru to Munnar)';
    estimatedCost = query.includes('budget') ? 9500 : 22000;
    budgetLevel = query.includes('budget') ? 'Low' : 'High';
    itinerary = [
      {
        day: 1,
        title: 'Arrival in Kochi & Munnar Hill Drive',
        activities: ['Scenic drive along western ghats', 'Watch waterfalls cascade', 'Chilly evening check-in'],
        placesToVisit: ['Cheeyappara Waterfalls', 'Munnar Tea Estates'],
        mealSuggestions: 'Kerala Parotta with Veg Kurma',
        tips: 'Carry a light jacket as evening temperatures in Munnar can drop below 15°C.'
      },
      {
        day: 2,
        title: 'Tea Estate Tours & Nilgiri Tahr Spotting',
        activities: ['Spot wildlife at national park', 'Visit Tea Processing Museum', 'Boating at Mattupetty'],
        placesToVisit: ['Eravikulam National Park', 'Tata Tea Museum', 'Mattupetty Dam'],
        mealSuggestions: 'Traditional South Indian lunch in town',
        tips: 'National Park tickets are best booked online to skip the main ticketing counter.'
      },
      {
        day: 3,
        title: 'Alleppey Backwater Houseboat Cruise',
        activities: ['Board a private luxury houseboat', 'Relax on the deck watching village life', 'Fishing in backwaters'],
        placesToVisit: ['Alleppey Backwaters', 'Vembanad Lake'],
        mealSuggestions: 'Fresh Karimeen (pearl spot fish) lunch cooked on board',
        tips: 'Mosquito repellent is essential for night stays on the water.'
      },
      {
        day: 4,
        title: 'Kochi Heritage Walk & Departure',
        activities: ['See Chinese fishing nets', 'Visit historical synagogue', 'Airport transfer'],
        placesToVisit: ['Fort Kochi', 'Jewish Town', 'Cochin International Airport'],
        mealSuggestions: 'Indo-Portuguese fusion cafe lunch',
        tips: 'Keep some buffer time when traveling from Alleppey to Kochi during traffic hours.'
      }
    ];
  } else if (query.includes('hyderabad')) {
    tripTitle = 'Hyderabad Royal Heritage & Biryani Trail';
    duration = '3 Days';
    recommendedHotels = ['The Leela Palace Bengaluru (equivalent luxury)', 'Connaught CP Signature'];
    recommendedTransport = 'Air India Flight (Mumbai to Hyderabad)';
    estimatedCost = 12000;
    budgetLevel = 'Medium';
    itinerary = [
      {
        day: 1,
        title: 'Nizami Forts & Sound Light Show',
        activities: ['Tour massive Golconda fort', 'Watch light and sound history show', 'Dinner at local food hub'],
        placesToVisit: ['Golconda Fort', 'Qutb Shahi Tombs'],
        mealSuggestions: 'Famous Hyderabadi Haleem and Biryani at Paradise or Shadab',
        tips: 'Hire a local guide at Golconda to understand the brilliant acoustic system.'
      },
      {
        day: 2,
        title: 'Charminar & Palace Splendor',
        activities: ['Climb Charminar monument', 'Shop for pearls in Laad Bazaar', 'Tour opulent Chowmahalla Palace'],
        placesToVisit: ['Charminar', 'Chowmahalla Palace', 'Laad Bazaar'],
        mealSuggestions: 'Irani Chai and Osmania Biscuits at Nimrah Cafe',
        tips: 'Be prepared to bargain heavily when purchasing pearls in the markets.'
      },
      {
        day: 3,
        title: 'Ramoji Film City & Modern City View',
        activities: ['Full-day tour of largest film studio', 'Check out Birla Mandir sunset', 'Departure'],
        placesToVisit: ['Ramoji Film City', 'Birla Mandir', 'Secunderabad Station'],
        mealSuggestions: 'Buffet lunch inside the Film City studio',
        tips: 'Start early around 8:00 AM as Ramoji Film City requires a full day to explore.'
      }
    ];
  } else {
    // Default Delhi / Golden Triangle suggestion
    tripTitle = 'Golden Triangle Highlights (Delhi & Agra)';
    duration = '3 Days';
    recommendedHotels = ['The Connaught Signature Delhi', 'Vrindavan Dham Residency'];
    recommendedTransport = 'Shatabdi Express (Delhi to Agra)';
    estimatedCost = 11000;
    budgetLevel = 'Medium';
    itinerary = [
      {
        day: 1,
        title: 'Historical Old Delhi & Street Food Tour',
        activities: ['Walk through Red Fort', 'Rickshaw ride in Chandni Chowk', 'Photography at India Gate'],
        placesToVisit: ['Red Fort', 'Jama Masjid', 'Chandni Chowk'],
        mealSuggestions: 'Spicy chats and paranthas at Paranthe Wali Gali',
        tips: 'Keep your valuables safe in crowded market areas.'
      },
      {
        day: 2,
        title: 'Taj Mahal Sunrise & Agra Fort',
        activities: ['Marvel at the Taj Mahal during sunrise', 'Explore Agra Fort red sandstone architecture'],
        placesToVisit: ['Taj Mahal', 'Agra Fort'],
        mealSuggestions: 'Petha sweets tasting and Mughlai dinner',
        tips: 'Taj Mahal is closed on Fridays. Ensure you plan accordingly.'
      },
      {
        day: 3,
        title: 'Lutyens Delhi & Shopping',
        activities: ['Visit Qutub Minar', 'Lotus Temple peace session', 'Connaught Place shopping'],
        placesToVisit: ['Qutub Minar', 'Lotus Temple', 'Connaught Place'],
        mealSuggestions: 'Sattvik thali at Connaught Place',
        tips: 'Use the Delhi Metro to bypass heavy road traffic.'
      }
    ];
  }

  return {
    tripTitle,
    duration,
    budgetLevel,
    itinerary,
    recommendedHotels,
    recommendedTransport,
    estimatedCost
  };
}

// 2. AI Hotel Review Analyzer
async function analyzeReviews(reviewsList) {
  if (reviewsList.length === 0) {
    return {
      positivePercent: 50,
      negativePercent: 50,
      sentimentScore: 0,
      summary: 'No reviews available to analyze.'
    };
  }

  const combinedReviews = reviewsList.map(r => r.comment).join('\n');

  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      const systemPrompt = `You are a sentiment analysis engine. Analyze the following hotel reviews and return ONLY a valid JSON object matching the following structure:
      {
        "positivePercent": 85,
        "negativePercent": 15,
        "sentimentScore": 0.8,
        "summary": "Short 2-3 sentence summary highlighting what guests loved and what they disliked."
      }
      The sentimentScore must be a number between -1 (extremely negative) and 1 (extremely positive). Do not include markdown blocks like \`\`\`json. Return only raw JSON.`;

      const response = await model.generateContent([systemPrompt, combinedReviews]);
      const text = response.response.text().trim();
      const cleanText = text.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
      return JSON.parse(cleanText);
    } catch (err) {
      console.warn('Gemini Review Analyzer failed, using local rule-based fallback:', err.message);
    }
  }

  // Fallback Rule-Based Analyzer
  let totalScore = 0;
  let positiveCount = 0;
  let negativeCount = 0;

  // Very simple keyword counting
  const positiveWords = ['great', 'excellent', 'amazing', 'beautiful', 'wonderful', 'delicious', 'perfect', 'stunning', 'royal', 'clean', 'friendly', 'loved', 'heavenly'];
  const negativeWords = ['slow', 'high', 'expensive', 'bad', 'poor', 'dirty', 'parking', 'issue', 'limited', 'rude', 'uncomfortable'];

  reviewsList.forEach(review => {
    const text = review.comment.toLowerCase();
    let score = 0;
    positiveWords.forEach(w => {
      if (text.includes(w)) score += 0.2;
    });
    negativeWords.forEach(w => {
      if (text.includes(w)) score -= 0.2;
    });

    // Clamp score
    score = Math.max(-1, Math.min(1, score));
    totalScore += score;
    if (score >= 0.1) positiveCount++;
    else if (score <= -0.1) negativeCount++;
    else {
      // Split neutral
      positiveCount += 0.5;
      negativeCount += 0.5;
    }
  });

  const avgScore = totalScore / reviewsList.length;
  const totalCounts = positiveCount + negativeCount;
  const positivePercent = Math.round((positiveCount / totalCounts) * 100);
  const negativePercent = Math.round((negativeCount / totalCounts) * 100);

  // Generate a mock summary
  let summary = '';
  if (avgScore > 0.5) {
    summary = 'Guests consistently praise this property for its excellent hospitality, pristine cleanliness, and beautiful scenic views. A few noted minor issues with pricing or parking, but the overall experience is overwhelmingly positive.';
  } else if (avgScore < -0.1) {
    summary = 'Reviews are critical, with guests noting slow service, disappointing amenities, and issues with room maintenance. Several suggest management needs improvement.';
  } else {
    summary = 'Opinions are mixed. While guests appreciate the convenient location and general cleanliness, they highlight areas of improvement including food options and service speed during busy periods.';
  }

  return {
    positivePercent,
    negativePercent,
    sentimentScore: Math.round(avgScore * 100) / 100,
    summary
  };
}

// 3. AI Price Predictor (Returns price history and prediction)
async function predictPrice(serviceType, basePrice, travelDate) {
  // Simple simulation that uses current date, travel date (to calculate demand) and random walk
  // to return a beautiful prediction payload
  const currentDate = new Date();
  const dateOfTravel = new Date(travelDate);
  const daysDiff = Math.max(1, Math.round((dateOfTravel - currentDate) / (1000 * 60 * 60 * 24)));

  // Mocking seasonal and demand factors
  const isWeekend = dateOfTravel.getDay() === 0 || dateOfTravel.getDay() === 6;
  const isPeakSeason = [10, 11, 0, 4, 5].includes(dateOfTravel.getMonth()); // Nov, Dec, Jan, May, June are peak travel in India
  
  let multiplier = 1.0;
  if (isWeekend) multiplier += 0.15;
  if (isPeakSeason) multiplier += 0.25;
  
  // As date approaches, price increases (simulation of booking curves)
  if (daysDiff < 7) {
    multiplier += 0.35;
  } else if (daysDiff < 14) {
    multiplier += 0.18;
  } else if (daysDiff < 30) {
    multiplier += 0.05;
  }

  const predictedPrice = Math.round(basePrice * multiplier);
  
  // Create 6-day mock price trend leading to travel date
  const priceHistory = [];
  for (let i = 5; i >= 0; i--) {
    const historicalDay = new Date(currentDate);
    historicalDay.setDate(currentDate.getDate() - i * 5);
    // Lower price in past
    const historyMult = 0.85 + (5 - i) * 0.03 + (Math.random() * 0.04 - 0.02);
    priceHistory.push({
      date: historicalDay.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      price: Math.round(basePrice * historyMult)
    });
  }

  // Add the predicted future target price
  priceHistory.push({
    date: dateOfTravel.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    price: predictedPrice
  });

  // Calculate booking recommendations
  let demandLevel = 'Moderate';
  let advice = 'Book now! Prices are expected to rise by 15% as the travel date approaches.';
  let confidence = 85;

  if (daysDiff < 7) {
    demandLevel = 'Extremely High';
    advice = 'Book immediately. Inventory is critical, and prices are at their peak.';
    confidence = 95;
  } else if (daysDiff > 45) {
    demandLevel = 'Low';
    advice = 'Fair price. You can set a price alert or book now for peace of mind, as prices are stable.';
    confidence = 70;
  } else if (isPeakSeason) {
    demandLevel = 'High';
    advice = 'Peak holiday season alert. Book now before rooms/seats sell out completely.';
    confidence = 90;
  }

  return {
    currentPrice: basePrice,
    predictedPrice,
    priceHistory,
    demandLevel,
    advice,
    confidencePercent: confidence
  };
}

// 4. AI Fraud Detector (checks if a transaction is suspicious)
function detectFraud(bookingData) {
  const { amount, paymentMethod, email, cardBrand, attempts = 1 } = bookingData;
  let riskScore = 10; // Base risk score out of 100
  const triggers = [];

  if (amount > 50000) {
    riskScore += 25;
    triggers.push('High transaction volume (> ₹50,000)');
  }

  if (attempts > 2) {
    riskScore += 30;
    triggers.push('Multiple failed payment attempts');
  }

  if (paymentMethod === 'Card' && cardBrand === 'Unknown') {
    riskScore += 15;
    triggers.push('Unverified card issuer');
  }

  // Simple email verification flags
  if (email && (email.includes('temp') || email.includes('fake') || email.includes('bot'))) {
    riskScore += 40;
    triggers.push('Suspicious user email pattern');
  }

  return {
    isFlagged: riskScore >= 50,
    riskScore,
    triggers,
    recommendation: riskScore >= 50 ? 'BLOCK_TRANSACTION' : 'APPROVE_TRANSACTION'
  };
}

module.exports = {
  planItinerary,
  analyzeReviews,
  predictPrice,
  detectFraud
};
