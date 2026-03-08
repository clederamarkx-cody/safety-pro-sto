import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RegistrationFlow from './components/RegistrationFlow';
import BookingSystem from './components/BookingSystem';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <BookingSystem />
      <RegistrationFlow />

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Safety Training Organization. Built for Excellence.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
