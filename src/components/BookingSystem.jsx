import React, { useState } from 'react';
import './BookingSystem.css';

const BookingSystem = () => {
    const [selectedDate, setSelectedDate] = useState(null);
    const timeSlots = ['09:00 AM', '10:30 AM', '01:30 PM', '03:00 PM', '04:30 PM'];

    return (
        <section className="booking-section" id="booking">
            <div className="container">
                <div className="booking-grid">
                    <div className="booking-info">
                        <h2 className="section-title">Schedule a <span className="text-gradient">Consultation</span></h2>
                        <p className="section-subtitle">
                            Need personalized training advice? Book a free 15-minute appointment
                            with our safety experts to discuss your organization's needs.
                        </p>

                        <ul className="info-list">
                            <li>
                                <span className="info-icon">⚡</span>
                                <div>
                                    <strong>Fast & Reliable</strong>
                                    <p>Get instant confirmation for your session.</p>
                                </div>
                            </li>
                            <li>
                                <span className="info-icon">🛡️</span>
                                <div>
                                    <strong>Expert Advice</strong>
                                    <p>Talk directly with certified OSH consultants.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="glass booking-calendar-card animate-fade-in">
                        <div className="calendar-header">
                            <h3>Available Slots</h3>
                            <p>Select your preferred time</p>
                        </div>

                        <div className="time-grid">
                            {timeSlots.map((time, idx) => (
                                <button
                                    key={idx}
                                    className={`time-slot ${selectedDate === idx ? 'selected' : ''}`}
                                    onClick={() => setSelectedDate(idx)}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>

                        <button className="btn-primary w-full" disabled={selectedDate === null}>
                            Confirm Appointment
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingSystem;
