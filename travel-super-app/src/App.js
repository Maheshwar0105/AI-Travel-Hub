import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './components/Homepage/HomePage';
import SignIn from './components/Homepage/SignIn';
import Register from './components/Homepage/Register';
import SearchPage from './components/SearchPage';
import HotelDetails from './components/HotelDetails';
import CheckoutPage from './components/CheckoutPage';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import RoutePlanner from './components/RoutePlanner';
import About from './components/Homepage/About';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<HomePage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/route-planner" element={<RoutePlanner />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
};

export default App;