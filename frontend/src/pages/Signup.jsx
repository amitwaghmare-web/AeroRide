import React from 'react';
import { Link } from 'react-router-dom';
import { User, Car, ArrowRight } from 'lucide-react';

const Signup = () => {
    return (
        <div className="signup-page" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at bottom right, #8b5cf6 0%, #111827 100%)',
            padding: '2rem 1.5rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Decorative Elements */}
            <div style={{ position: 'absolute', top: '10%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.15)', filter: 'blur(100px)', zIndex: 0 }}></div>
            <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', filter: 'blur(120px)', zIndex: 0 }}></div>

            <div className="container" style={{ width: '100%', maxWidth: '1000px', position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'white', marginBottom: '1rem', letterSpacing: '-0.025em' }}>Join SmartRide</h1>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.4rem' }}>Choose your path on the platform</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '3rem'
                }}>
                    {/* Passenger Card */}
                    <Link to="/registration?type=passenger" className="card" style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        padding: '5rem 3rem',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        background: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '2rem',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(139, 92, 246, 0.1)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 30px 60px -15px rgba(139, 92, 246, 0.4), 0 0 0 3px rgba(139, 92, 246, 1)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(139, 92, 246, 0.1)'; }}
                    >
                        <div style={{
                            width: '120px',
                            height: '120px',
                            backgroundColor: 'rgba(139, 92, 246, 0.2)',
                            borderRadius: '2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '2.5rem',
                            color: '#8b5cf6',
                            boxShadow: '0 15px 30px -5px rgba(139, 92, 246, 0.3)'
                        }}>
                            <User size={56} />
                        </div>
                        <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem', fontWeight: 800, color: '#111827' }}>I'm a Passenger</h2>
                        <p style={{ color: '#4b5563', marginBottom: '3rem', fontSize: '1.15rem', lineHeight: '1.6' }}>
                            Book rides, track your journey, and travel comfortably to your destination.
                        </p>
                        <span style={{
                            color: 'white',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            backgroundColor: '#8b5cf6',
                            padding: '1rem 2.5rem',
                            borderRadius: '1rem',
                            fontSize: '1.1rem',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 10px 15px -3px rgba(139, 92, 246, 0.3)'
                        }}>
                            Get Started <ArrowRight size={20} />
                        </span>
                    </Link>

                    {/* Driver Card */}
                    <Link to="/registration?type=driver" className="card" style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        padding: '5rem 3rem',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        background: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '2rem',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(16, 185, 129, 0.1)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 30px 60px -15px rgba(16, 185, 129, 0.4), 0 0 0 3px rgba(16, 185, 129, 1)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(16, 185, 129, 0.1)'; }}
                    >
                        <div style={{
                            width: '120px',
                            height: '120px',
                            backgroundColor: 'rgba(16, 185, 129, 0.2)',
                            borderRadius: '2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '2.5rem',
                            color: 'var(--secondary)',
                            boxShadow: '0 15px 30px -5px rgba(16, 185, 129, 0.3)'
                        }}>
                            <Car size={56} />
                        </div>
                        <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem', fontWeight: 800, color: '#111827' }}>I'm a Driver</h2>
                        <p style={{ color: '#4b5563', marginBottom: '3rem', fontSize: '1.15rem', lineHeight: '1.6' }}>
                            Offer rides, share costs, and earn while you travel to your destination.
                        </p>
                        <span style={{
                            color: 'white',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            backgroundColor: 'var(--secondary)',
                            padding: '1rem 2.5rem',
                            borderRadius: '1rem',
                            fontSize: '1.1rem',
                            transition: 'all 0.3s ease'
                        }}>
                            Become a Driver <ArrowRight size={20} />
                        </span>
                    </Link>
                </div>

                <div style={{ textAlign: 'center', marginTop: '5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem' }}>
                        Need to complete your profile? <Link to="/registration" style={{ color: 'white', fontWeight: 700, textDecoration: 'underline' }}>Go to Registration</Link>
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem' }}>
                        Already have an account? <Link to="/login" style={{ color: 'white', fontWeight: 700, textDecoration: 'underline' }}>Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
