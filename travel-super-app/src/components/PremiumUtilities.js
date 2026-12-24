import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, CloudSun, RefreshCw, PhoneCall, Wallet, ShieldAlert,
  ArrowRight, Landmark, BadgeAlert, Sun, CloudRain, Snowflake
} from 'lucide-react';

const PremiumUtilities = () => {
  const [activeUtil, setActiveUtil] = useState('calculator');

  // Calculator State
  const [calcDays, setCalcDays] = useState(5);
  const [calcPeople, setCalcPeople] = useState(2);
  const [calcStayCost, setCalcStayCost] = useState(3500); // per night
  const [calcTransport, setCalcTransport] = useState('flight'); // flight, train, bus, self
  const [calcFood, setCalcFood] = useState('mid'); // budget, mid, luxury
  const [calcResult, setCalcResult] = useState(null);

  // Weather State
  const [weatherCity, setWeatherCity] = useState('Goa');
  const [weatherData, setWeatherData] = useState({
    temp: '29°C',
    humidity: '78%',
    wind: '12 km/h',
    condition: 'Sunny Beach Weather',
    icon: Sun,
    color: 'text-amber-500'
  });

  // Currency Converter State
  const [currencyAmount, setCurrencyAmount] = useState(100);
  const [currencyFrom, setCurrencyFrom] = useState('USD');
  const [convertedResult, setConvertedResult] = useState('₹8,350');

  // Emergency Directory State
  const [selectedState, setSelectedState] = useState('Delhi');

  const exchangeRates = {
    USD: 83.50,
    EUR: 89.20,
    GBP: 105.80,
    AUD: 55.40
  };

  const calculateBudget = (e) => {
    e.preventDefault();
    let transportCost = 5000; // per person flight
    if (calcTransport === 'train') transportCost = 1500;
    if (calcTransport === 'bus') transportCost = 800;
    if (calcTransport === 'self') transportCost = 3000; // total fuel

    let foodDailyPerPerson = 800;
    if (calcFood === 'budget') foodDailyPerPerson = 400;
    if (calcFood === 'luxury') foodDailyPerPerson = 2000;

    const staysCostTotal = calcStayCost * calcDays;
    const transportTotal = calcTransport === 'self' ? transportCost : transportCost * calcPeople;
    const foodTotal = foodDailyPerPerson * calcDays * calcPeople;
    const sightTotal = 500 * calcDays * calcPeople; // misc sightseeing
    
    const total = staysCostTotal + transportTotal + foodTotal + sightTotal;

    setCalcResult({
      staysCostTotal,
      transportTotal,
      foodTotal,
      sightTotal,
      total
    });
  };

  const fetchWeather = (e) => {
    e.preventDefault();
    const city = weatherCity.toLowerCase().trim();
    let temp = '27°C';
    let humidity = '65%';
    let wind = '10 km/h';
    let condition = 'Partly Cloudy';
    let icon = CloudSun;
    let color = 'text-blue-400';

    if (city.includes('goa') || city.includes('kochi') || city.includes('kerala') || city.includes('chennai') || city.includes('mumbai')) {
      temp = '31°C';
      humidity = '82%';
      wind = '15 km/h';
      condition = 'Tropical Humidity / High Waves';
      icon = CloudRain;
      color = 'text-cyan-500';
    } else if (city.includes('shimla') || city.includes('manali') || city.includes('darjeeling') || city.includes('nainital')) {
      temp = '16°C';
      humidity = '55%';
      wind = '8 km/h';
      condition = 'Cool Mountain breeze';
      icon = Snowflake;
      color = 'text-sky-300';
    } else if (city.includes('delhi') || city.includes('ranchi') || city.includes('jaipur') || city.includes('hyderabad')) {
      temp = '36°C';
      humidity = '40%';
      wind = '18 km/h';
      condition = 'Dry Summer Sun';
      icon = Sun;
      color = 'text-amber-500';
    }

    setWeatherData({ temp, humidity, wind, condition, icon, color });
  };

  const handleCurrencyConvert = (e) => {
    e.preventDefault();
    const rate = exchangeRates[currencyFrom];
    const converted = currencyAmount * rate;
    setConvertedResult(`₹${Math.round(converted).toLocaleString('en-IN')}`);
  };

  const stateHelplines = {
    Delhi: { police: '112', tourist: '011-23378513', medical: '102', description: 'Delhi Central Tourist Bureau office CP.' },
    Goa: { police: '100 / 112', tourist: '1095', medical: '108', description: 'Goa Coastal Guard and Beach Safety patrol.' },
    Kerala: { police: '112', tourist: '1800-425-4747', medical: '108', description: 'Kerala Tourist Information Bureau.' },
    Rajasthan: { police: '100', tourist: '0141-2822863', medical: '108', description: 'Rajasthan RTDC tourist safety patrol.' },
    Karnataka: { police: '112', tourist: '080-22352828', medical: '108', description: 'Karnataka KSTDC tourist information office.' },
    Maharashtra: { police: '112', tourist: '022-22044040', medical: '108', description: 'MTDC tourist safety bureau Mumbai.' }
  };

  const currentHelpline = stateHelplines[selectedState] || stateHelplines.Delhi;

  const utilsTabs = [
    { id: 'calculator', label: 'Cost Calculator', icon: Calculator },
    { id: 'weather', label: 'Weather Forecast', icon: CloudSun },
    { id: 'currency', label: 'Currency', icon: RefreshCw },
    { id: 'emergency', label: 'Emergency Helplines', icon: PhoneCall }
  ];

  return (
    <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
      
      {/* Tab headers */}
      <div className="flex gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-3 overflow-x-auto">
        {utilsTabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveUtil(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeUtil === tab.id 
                  ? 'bg-blue-600 text-white shadow' 
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Calculator Body */}
      {activeUtil === 'calculator' && (
        <form onSubmit={calculateBudget} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-400">Duration (Days)</label>
              <input 
                type="number" 
                value={calcDays} 
                onChange={(e) => setCalcDays(parseInt(e.target.value))}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400">People</label>
              <input 
                type="number" 
                value={calcPeople} 
                onChange={(e) => setCalcPeople(parseInt(e.target.value))}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400">Stay Cost / Night (₹)</label>
              <input 
                type="number" 
                value={calcStayCost} 
                onChange={(e) => setCalcStayCost(parseInt(e.target.value))}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400">Transport Mode</label>
              <select 
                value={calcTransport}
                onChange={(e) => setCalcTransport(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              >
                <option value="flight">Flight (Airfare)</option>
                <option value="train">Train Ticket</option>
                <option value="bus">Bus Ticket</option>
                <option value="self">Self Drive / Road fuel</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-400">Dining Style</label>
            <div className="flex gap-2">
              {['budget', 'mid', 'luxury'].map(style => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setCalcFood(style)}
                  className={`flex-1 py-1.5 rounded-lg border font-bold capitalize ${
                    calcFood === style 
                      ? 'border-blue-500 bg-blue-50/20 text-blue-500' 
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl">
            Calculate Trip Cost
          </button>

          {calcResult && (
            <div className="p-4 bg-blue-50/40 dark:bg-slate-900/60 border border-blue-100/30 dark:border-slate-800 rounded-2xl space-y-2">
              <div className="flex justify-between">
                <span>Hotels Cost:</span>
                <span className="font-semibold">₹{calcResult.staysCostTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Transport Tickets:</span>
                <span className="font-semibold">₹{calcResult.transportTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Food & Dining:</span>
                <span className="font-semibold">₹{calcResult.foodTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800 font-extrabold text-sm">
                <span>Estimated Budget:</span>
                <span className="text-blue-600 dark:text-blue-400">₹{calcResult.total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          )}
        </form>
      )}

      {/* Weather Body */}
      {activeUtil === 'weather' && (
        <div className="space-y-4 text-xs">
          <form onSubmit={fetchWeather} className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Enter City Name (e.g. Goa, Manali)"
              value={weatherCity}
              onChange={(e) => setWeatherCity(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-xl font-bold">
              Check
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 p-4 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <h4 className="font-extrabold text-lg capitalize">{weatherCity} Forecast</h4>
              <p className="text-slate-400">{weatherData.condition}</p>
              <div className="flex gap-3 text-[10px] text-slate-400 pt-2 font-bold">
                <span>Humidity: {weatherData.humidity}</span>
                <span>Wind: {weatherData.wind}</span>
              </div>
            </div>
            <div className="text-right">
              {React.createElement(weatherData.icon, { className: `w-12 h-12 ${weatherData.color} mx-auto mb-1 animate-pulse` })}
              <span className="text-2xl font-black block">{weatherData.temp}</span>
            </div>
          </div>
        </div>
      )}

      {/* Currency Converter */}
      {activeUtil === 'currency' && (
        <form onSubmit={handleCurrencyConvert} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-400">Foreign Amount</label>
              <input 
                type="number" 
                value={currencyAmount} 
                onChange={(e) => setCurrencyAmount(parseFloat(e.target.value))}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400">Currency From</label>
              <select 
                value={currencyFrom}
                onChange={(e) => setCurrencyFrom(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="AUD">AUD ($)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl">
            Convert to INR (₹)
          </button>

          <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Converted Amount</span>
            <span className="text-2xl font-black text-emerald-500">{convertedResult}</span>
            <span className="text-[9px] text-slate-400 block mt-1">1 {currencyFrom} = ₹{exchangeRates[currencyFrom]} INR</span>
          </div>
        </form>
      )}

      {/* Emergency Directory */}
      {activeUtil === 'emergency' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-400">Select State Directory</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-3 py-2"
            >
              <option value="Delhi">Delhi</option>
              <option value="Goa">Goa</option>
              <option value="Kerala">Kerala</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Maharashtra">Maharashtra</option>
            </select>
          </div>

          <div className="space-y-2 bg-rose-50/30 dark:bg-rose-950/10 border border-rose-100/30 dark:border-rose-900/40 p-4 rounded-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-rose-100/20">
              <span className="font-bold text-rose-500 uppercase text-[9px] flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> Emergency Contacts
              </span>
              <span className="text-[9px] font-bold text-slate-400">{selectedState} State</span>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between">
                <span>Police / Dispatch:</span>
                <span className="font-bold text-rose-500 hover:underline cursor-pointer">{currentHelpline.police}</span>
              </div>
              <div className="flex justify-between">
                <span>Tourist Helpline:</span>
                <span className="font-bold text-rose-500 hover:underline cursor-pointer">{currentHelpline.tourist}</span>
              </div>
              <div className="flex justify-between">
                <span>Medical Emergency:</span>
                <span className="font-bold text-rose-500 hover:underline cursor-pointer">{currentHelpline.medical}</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-3 italic leading-normal border-t border-rose-100/20 pt-2">
              📍 {currentHelpline.description}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default PremiumUtilities;
