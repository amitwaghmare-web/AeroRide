import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Clock, Star, Shield, Zap, CircleDollarSign, ArrowRight, User } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Home = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: <Shield className="w-6 h-6 text-primary-600" />,
            title: "Verified Community",
            description: "Every user goes through a strict verification process. Your safety is our top priority."
        },
        {
            icon: <Zap className="w-6 h-6 text-primary-600" />,
            title: "Instant Booking",
            description: "Find a ride and book instantly. No more waiting for driver approvals."
        },
        {
            icon: <CircleDollarSign className="w-6 h-6 text-primary-600" />,
            title: "Fair Pricing",
            description: "Transparent pricing with no hidden fees. Share the cost and save money."
        }
    ];

    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "Frequent Traveler",
            image: "https://i.pravatar.cc/150?u=sarah",
            content: "AeroRide changed how I commute. The rides are always comfortable, and the drivers are so professional. Highly recommended!"
        },
        {
            name: "Michael Chen",
            role: "Daily Commuter",
            image: "https://i.pravatar.cc/150?u=michael",
            content: "Finally, a ride-sharing app that looks as good as it works. The interface is stunning and the booking process is seamless."
        },
        {
            name: "Elena Rodriguez",
            role: "Weekend Explorer",
            image: "https://i.pravatar.cc/150?u=elena",
            content: "I love the community feel. I've met some great people sharing rides across the state. The verified profiles give me peace of mind."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen pt-20">

            {/* Hero Section */}
            <section className="relative py-20 lg:py-40 overflow-hidden flex-grow border-b border-slate-200">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-200/40 rounded-full mix-blend-multiply filter blur-[120px] animate-blob"></div>
                    <div className="absolute top-[-5%] right-[-5%] w-[35%] h-[35%] bg-accent-200/40 rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] bg-indigo-200/30 rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-4000"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        <div className="text-left animate-in fade-in slide-in-from-left duration-1000">
                            <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-white/50 backdrop-blur-md text-primary-700 text-xs font-black uppercase tracking-[0.2em] mb-8 shadow-sm border border-primary-100/50">
                                <Zap className="w-3 h-3 mr-2 fill-primary-600" />
                                Premium Intra-City Travel
                            </span>
                            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8 font-display">
                                Your journey,<br />
                                <span className="text-gradient drop-shadow-sm">elevated.</span>
                            </h1>
                            <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
                                Experience a new standard of ride-sharing. Connect with premium drivers in a secure, high-end community.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/registration">
                                    <Button size="lg" className="w-full sm:w-auto shadow-md group">
                                        Get Started
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link to="/about">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                                        Learn More
                                    </Button>
                                </Link>
                            </div>

                            <div className="mt-10 flex items-center gap-4 text-sm text-slate-500 font-medium">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <img key={i} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                    ))}
                                </div>
                                <p>Join <strong className="text-slate-800">10,000+</strong> happy riders.</p>
                            </div>
                        </div>

                        {/* Quick Search Widget */}
                        <div className="lg:pl-8 animate-in fade-in slide-in-from-right duration-1000 delay-200">
                            <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-10 shadow-2xl border border-white/60 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full -mr-16 -mt-16 blur-2xl transition-all group-hover:bg-primary-600/10"></div>
                                <h3 className="text-3xl font-black text-slate-950 mb-8 flex items-center gap-3 font-display tracking-tight">
                                    <div className="p-2 bg-primary-600 rounded-xl text-white shadow-lg">
                                        <Search className="w-6 h-6" />
                                    </div>
                                    Find a Ride
                                </h3>

                                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate('/passenger-dashboard'); }}>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <MapPin className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Leaving from..."
                                            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 bg-white shadow-sm transition-colors"
                                        />
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <MapPin className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Going to..."
                                            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 bg-white shadow-sm transition-colors"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Calendar className="h-5 w-5 text-slate-400" />
                                            </div>
                                            <input
                                                type="date"
                                                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 bg-white shadow-sm text-slate-600 transition-colors"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <User className="h-5 w-5 text-slate-400" />
                                            </div>
                                            <select className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 bg-white shadow-sm text-slate-600 transition-colors appearance-none outline-none">
                                                <option>1 Passenger</option>
                                                <option>2 Passengers</option>
                                                <option>3 Passengers</option>
                                                <option>4+ Passengers</option>
                                            </select>
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full py-4 text-lg font-black shadow-2xl shadow-primary-600/30 mt-8 rounded-2xl">
                                        Search Rides
                                    </Button>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-24">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight font-display italic">Why AeroRide?</h2>
                        <p className="text-xl text-slate-500 leading-relaxed font-medium">
                            We've redesigned ride-sharing with premium technology to ensure every journey is a class apart.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {features.map((feature, idx) => (
                            <div key={idx} className="card-premium p-8 group hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust & Testimonials Section */}
            <section className="py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#2563eb 2px, transparent 2px)', backgroundSize: '32px 32px' }}></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Loved by Commuters Everywhere</h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Don't just take our word for it. Here's what our community has to say.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                <div className="flex text-yellow-400 mb-4">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                                </div>
                                <p className="text-slate-600 italic mb-6 leading-relaxed">"{testimonial.content}"</p>
                                <div className="flex items-center gap-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full ring-2 ring-primary-50" />
                                    <div>
                                        <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                                        <span className="text-sm text-slate-500">{testimonial.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary-900 rounded-3xl overflow-hidden shadow-2xl relative">
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                        <div className="absolute top-0 right-0 p-32 bg-gradient-to-bl from-accent-500/20 to-transparent rounded-full filter blur-3xl"></div>

                        <div className="relative z-10 px-8 py-16 md:p-16 text-center">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                                Ready to elevate your commute?
                            </h2>
                            <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                                Join thousands of users who have upgraded their daily travel. Sign up now and get a premium experience on every ride.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Link to="/registration">
                                    <Button size="lg" className="bg-white text-primary-900 hover:bg-slate-50 w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
                                        Create an Account
                                    </Button>
                                </Link>
                                <Link to="/login">
                                    <Button size="lg" variant="outline" className="text-white border-primary-400 hover:bg-primary-800 focus:ring-white w-full sm:w-auto transition-colors">
                                        Log In
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
