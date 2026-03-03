import React from 'react';
import { Target, Lightbulb, Users, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const AboutUs = () => {
    return (
        <div className="flex flex-col min-h-screen pt-20 bg-slate-50">
            {/* Hero Section */}
            <section className="relative py-20 bg-primary-900 border-b border-primary-800 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-primary-800/50 text-primary-200 text-sm font-medium tracking-wide mb-4 border border-primary-700/50 backdrop-blur-sm">
                        About AeroRide
                    </span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                        Pioneering the Future of <span className="text-accent-400">Shared Travel</span>
                    </h1>
                    <p className="text-lg md:text-xl text-primary-100 leading-relaxed font-light">
                        We're not just moving people; we're connecting communities, reducing our carbon footprint, and making premium transportation accessible to everyone.
                    </p>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 relative z-10 -mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Mission */}
                        <div className="glass-effect rounded-2xl p-10 shadow-lg border border-white relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 group-hover:bg-primary-200 transition-colors"></div>
                            <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6 shadow-sm">
                                <Target className="w-7 h-7" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
                            <p className="text-slate-600 leading-relaxed">
                                To revolutionize long-distance and daily commutes by providing a secure, reliable, and user-centric ride-sharing platform. We strive to empower individuals to travel smarter while fostering a sense of community on the road.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="glass-effect rounded-2xl p-10 shadow-lg border border-white relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                            <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-accent-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 group-hover:bg-accent-200 transition-colors"></div>
                            <div className="w-14 h-14 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-6 shadow-sm">
                                <Lightbulb className="w-7 h-7" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
                            <p className="text-slate-600 leading-relaxed">
                                A world where every empty seat is an opportunity for connection and sustainability. We envision a future where collaborative consumption is the standard, significantly reducing traffic congestion and environmental impact globally.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">What Drives Us</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">The core principles that guide every decision we make at AeroRide.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm">
                                <ShieldCheck className="w-8 h-8 text-primary-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">Uncompromising Safety</h3>
                            <p className="text-slate-600">Rigorous verification and real-time monitoring ensure that every journey is secure from start to finish.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm">
                                <Users className="w-8 h-8 text-primary-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">Community First</h3>
                            <p className="text-slate-600">We build technology that brings people together, turning strangers into valuable connections on the road.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm">
                                <HeartHandshake className="w-8 h-8 text-primary-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">Radical Transparency</h3>
                            <p className="text-slate-600">Clear pricing, honest communication, and an open feedback loop keep us accountable to our users.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Be Part of the Journey</h2>
                    <p className="text-lg text-slate-600 mb-8">
                        Whether you're looking to share your daily commute or embark on a cross-country adventure, there's a place for you in the AeroRide community.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/registration">
                            <Button size="lg" className="shadow-md">Join as a Driver</Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" size="lg" className="bg-white">Find a Ride</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
