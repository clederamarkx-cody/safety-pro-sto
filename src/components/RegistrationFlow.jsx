import React, { useState } from 'react';
import './RegistrationFlow.css';

const RegistrationFlow = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        course: 'BOSH 1',
        schedule: ''
    });

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <section className="registration-section" id="register">
            <div className="container">
                <div className="glass registration-card animate-fade-in">
                    <div className="registration-header">
                        <h2>Start Your Training</h2>
                        <p>Join the next generation of safety professionals</p>
                        <div className="step-indicator">
                            <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
                            <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
                            <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
                            <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
                            <div className={`step-dot ${step >= 3 ? 'active' : ''}`}></div>
                        </div>
                    </div>

                    <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
                        {step === 1 && (
                            <div className="form-step animate-fade-in">
                                <div className="input-group">
                                    <label>Full Name</label>
                                    <input type="text" placeholder="John Doe" />
                                </div>
                                <div className="input-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="john@example.com" />
                                </div>
                                <button type="button" className="btn-primary" onClick={nextStep}>Continue</button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-step animate-fade-in">
                                <div className="input-group">
                                    <label>Select Course</label>
                                    <select>
                                        <option>BOSH 1 (Basic Occupational Safety & Health)</option>
                                        <option>BOSH 2 (Advanced OSH)</option>
                                        <option>COSH (Construction OSH)</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Preferred Schedule</label>
                                    <input type="date" />
                                </div>
                                <div className="form-actions">
                                    <button type="button" className="btn-secondary" onClick={prevStep}>Back</button>
                                    <button type="button" className="btn-primary" onClick={nextStep}>Next</button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="form-step success-step animate-fade-in">
                                <div className="success-icon">✓</div>
                                <h3>Ready to Go!</h3>
                                <p>Confirm your details and our team will contact you within 24 hours.</p>
                                <button type="submit" className="btn-primary">Confirm Registration</button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default RegistrationFlow;
