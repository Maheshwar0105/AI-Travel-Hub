import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, ShieldAlert, Sparkles, CheckCircle2, Download, 
  ArrowLeft, FileText, Smartphone, DollarSign, Wallet 
} from 'lucide-react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import Navbar from './Homepage/Navbar';
import { getStoredUser } from '../utils/auth';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const type = queryParams.get('type') || 'hotel';
  const id = queryParams.get('id') || '';
  const roomType = queryParams.get('roomType') || '';
  const days = parseInt(queryParams.get('days')) || 1;
  const checkIn = queryParams.get('checkIn') || '';
  const checkOut = queryParams.get('checkOut') || '';
  const urlPrice = parseFloat(queryParams.get('price')) || 0;

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Input states
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('123');

  // Transaction States
  const [processing, setProcessing] = useState(false);
  const [completedBooking, setCompletedBooking] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [fraudDetails, setFraudDetails] = useState(null);

  // Price prediction state
  const [pricePrediction, setPricePrediction] = useState(null);

  const token = localStorage.getItem('token');
  const user = getStoredUser();

  useEffect(() => {
    if (!token || !user) {
      navigate('/signin');
      return;
    }
    if (!id) {
      setLoading(false);
      return;
    }
    fetchServiceDetails();
  }, [id, type]);

  const fetchServiceDetails = async () => {
    setLoading(true);
    try {
      let endpoint = `http://localhost:5000/api/services/hotels/${id}`;
      if (type !== 'hotel') {
        // Find general search match
        const searchRes = await axios.get('http://localhost:5000/api/services/search', { params: { type } });
        const match = searchRes.data.find(s => s._id === id);
        if (match) {
          setService(match);
          fetchPricePrediction(match.price || match.pricePerDay || 2000);
        }
      } else {
        const res = await axios.get(endpoint);
        setService(res.data);
        fetchPricePrediction(res.data.pricePerNight);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPricePrediction = async (baseP) => {
    try {
      const travelDate = checkIn || new Date().toISOString().split('T')[0];
      const res = await axios.get('http://localhost:5000/api/ai/predict-price', {
        params: {
          serviceType: type,
          basePrice: baseP,
          travelDate
        }
      });
      setPricePrediction(res.data);
    } catch (err) {
      console.error('Price prediction error:', err);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrorMsg('');
    setFraudDetails(null);

    const priceToCharge = urlPrice || (service.price || service.pricePerDay || 2000) * days;
    const detailsObj = {
      name: service.name,
      roomType,
      days,
      destination: service.city || service.destCity,
      source: service.sourceCity || ''
    };

    try {
      const res = await axios.post('http://localhost:5000/api/bookings/create', {
        serviceId: id,
        type,
        details: detailsObj,
        checkInDate: checkIn || new Date().toISOString().split('T')[0],
        checkOutDate: checkOut || checkIn || new Date().toISOString().split('T')[0],
        totalPrice: priceToCharge,
        paymentMethod
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      setCompletedBooking(res.data);
      // Trigger success confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      if (err.response?.data?.triggers) {
        // AI Fraud alert triggered
        setErrorMsg(err.response.data.message);
        setFraudDetails(err.response.data.triggers);
      } else {
        setErrorMsg(err.response?.data?.message || 'Transaction processing failed.');
      }
    } finally {
      setProcessing(false);
    }
  };

  const handleDownloadInvoice = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500 font-semibold">Contacting secure sandbox billing...</span>
        </div>
      </div>
    );
  }

  if (!service && !completedBooking) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[70vh] gap-4 px-6 text-center">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">No booking item selected</h2>
          <p className="text-xs text-slate-500">Please pick a hotel, rental, or trip from search before checking out.</p>
          <button
            onClick={() => navigate('/search')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
          >
            Browse Services
          </button>
        </div>
      </div>
    );
  }

  const billPrice = urlPrice || (service?.price || service?.pricePerDay || 2000) * days;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-10 print:px-0 print:py-0">
        
        {/* Step Header */}
        {!completedBooking && (
          <div className="flex items-center gap-2 mb-8 cursor-pointer text-slate-400 hover:text-slate-200" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider">Back to details</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {completedBooking ? (
            /* SUCCESS INVOICE RECEIPT SCREEN (PHASE 10 & 11) */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 print:border-0 print:shadow-none"
            >
              <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-800">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3 animate-bounce" />
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Booking Confirmed!</h1>
                <p className="text-xs text-slate-400 mt-1">Invoice receipt generated successfully.</p>
              </div>

              {/* Receipt Body */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-normal">
                <div className="space-y-2">
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Invoice Number</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">{completedBooking.invoiceNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Transaction ID</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">{completedBooking.transactionId}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Payment Method</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{completedBooking.paymentMethod}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Guest Name</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{user.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Guest Email</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{user.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Date of Booking</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {new Date(completedBooking.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bill Details */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-xs uppercase text-slate-400 pb-2 border-b border-slate-200 dark:border-slate-800">
                  Itemized Charges
                </h3>
                
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{completedBooking.details?.name}</p>
                    {completedBooking.details?.roomType && <p className="text-[10px] text-slate-400">Room Type: {completedBooking.details.roomType}</p>}
                    <p className="text-[10px] text-slate-400">Duration: {days} {type === 'hotel' ? 'Nights' : ['car', 'bike'].includes(type) ? 'Days' : 'Ticket'}</p>
                    <p className="text-[10px] text-slate-400">Journey/Check-in: {completedBooking.checkInDate}</p>
                  </div>
                  <span className="font-bold">₹{completedBooking.totalPrice?.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-800 text-sm font-extrabold">
                  <span>Grand Total Paid</span>
                  <span className="text-emerald-500">₹{completedBooking.totalPrice?.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 print:hidden">
                <button
                  onClick={handleDownloadInvoice}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs py-3 rounded-xl shadow flex items-center justify-center gap-1.5 transition-all"
                >
                  <Download className="w-4.5 h-4.5" />
                  <span>Print / Download PDF Bill</span>
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3 rounded-xl shadow flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Go to My Dashboard</span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* SECURE CHECKOUT FLOW */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Form column */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Security Warning banner */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                    Secure checkout powered by **Stripe / Razorpay**. The AI Fraud Engine analyzes transaction behavior (amounts, email domains) in real time.
                  </p>
                </div>

                {/* Billing details form */}
                <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
                  <h2 className="font-extrabold text-lg mb-4">Payment Method</h2>
                  
                  {/* Tabs */}
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {['UPI', 'Card', 'Wallet'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1 border transition-all ${
                          paymentMethod === method 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        {method === 'Card' ? <CreditCard className="w-4 h-4" /> : method === 'UPI' ? <Smartphone className="w-4 h-4" /> : <Wallet className="w-4 h-4" />}
                        <span>{method}</span>
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    {paymentMethod === 'UPI' && (
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Virtual Payment Address (VPA)</label>
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                        />
                        <span className="text-[10px] text-slate-400">E.g., mobileNo@upi or username@okaxis</span>
                      </div>
                    )}

                    {paymentMethod === 'Card' && (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400">Card Number</label>
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-slate-400">Expiry Date</label>
                            <input
                              type="text"
                              required
                              placeholder="MM/YY"
                              value={expiry}
                              onChange={(e) => setExpiry(e.target.value)}
                              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-slate-400">CVV</label>
                            <input
                              type="password"
                              required
                              maxLength="3"
                              value={cvv}
                              onChange={(e) => setCvv(e.target.value)}
                              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'Wallet' && (
                      <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-xs text-slate-400">
                        Connect your **Paytm, PhonePe, or Amazon Pay** wallet during the checkout dialog.
                      </div>
                    )}

                    {/* Fraud alert notifications */}
                    {errorMsg && (
                      <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 p-4 rounded-2xl text-xs text-rose-500 space-y-2">
                        <div className="flex items-center gap-1.5 font-bold">
                          <ShieldAlert className="w-5 h-5 shrink-0" />
                          <span>Transaction Blocked</span>
                        </div>
                        <p>{errorMsg}</p>
                        {fraudDetails && (
                          <ul className="list-disc pl-4 space-y-1 text-[10px] text-rose-400">
                            {fraudDetails.map((trig, i) => <li key={i}>{trig}</li>)}
                          </ul>
                        )}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={processing}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl py-4 flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      {processing ? 'Authorizing Secure Payment...' : `Pay ₹${billPrice?.toLocaleString('en-IN')}`}
                    </button>
                  </form>

                </div>
              </div>

              {/* Right Summary column */}
              <div className="space-y-6">
                
                {/* Booking overview */}
                <div className="glass p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md space-y-4">
                  <h3 className="font-extrabold text-base">Booking Summary</h3>
                  <div className="text-xs space-y-3">
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[10px]">Service</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{service.name}</span>
                    </div>
                    {roomType && (
                      <div>
                        <span className="text-slate-400 font-bold block uppercase text-[10px]">Room Type</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{roomType}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[10px]">Duration / Date</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {days} {type === 'hotel' ? 'Nights' : ['car', 'bike'].includes(type) ? 'Days' : 'Seat'} ({checkIn || 'Today'})
                      </span>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-850 flex justify-between items-center text-sm font-extrabold">
                      <span>Total Amount</span>
                      <span className="text-blue-600 dark:text-blue-400">₹{billPrice?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* AI Price Prediction Card (PHASE 17) */}
                {pricePrediction && (
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-indigo-950/20 p-6 rounded-3xl border border-indigo-100 dark:border-slate-800 shadow-sm space-y-3">
                    <h4 className="font-extrabold text-xs text-indigo-800 dark:text-indigo-400 flex items-center gap-1">
                      <Sparkles className="w-4.5 h-4.5 text-amber-500 fill-amber-500 animate-pulse" />
                      AI Price Prediction Model
                    </h4>
                    
                    <div className="text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-bold uppercase text-[9px]">Demand Curve</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-bold">{pricePrediction.demandLevel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-bold uppercase text-[9px]">Prediction Accuracy</span>
                        <span className="text-emerald-500 font-bold">{pricePrediction.confidencePercent}%</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic bg-white dark:bg-slate-950/60 p-2.5 rounded-xl border border-indigo-100/30 dark:border-slate-800 mt-1 leading-normal">
                        "{pricePrediction.advice}"
                      </p>
                    </div>
                  </div>
                )}

              </div>

            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default CheckoutPage;
