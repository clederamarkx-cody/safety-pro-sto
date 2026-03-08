import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
            <div className="container nav-content">
                <div className="nav-logo">
                    <span className="logo-icon">S</span>
                    Safety<span>Pro</span>
                </div>

                <div className="nav-links">
                    <a href="#">Home</a>
                    <a href="#booking">Booking</a>
                    <a href="#register" className="nav-cta">Get Started</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
