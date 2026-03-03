import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6 cursor-pointer">
                            <svg className="w-8 h-8 text-primary-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 16L16 12L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">AeroRide</span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6">
                            Experience the future of ride-sharing. Premium, safe, and reliable transportation at your fingertips.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-slate-900 font-semibold mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/careers" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Careers</Link></li>
                            <li><Link to="/blog" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Press & Blog</Link></li>
                            <li><Link to="/contact" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-slate-900 font-semibold mb-6">Legal</h3>
                        <ul className="space-y-4">
                            <li><Link to="/terms" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Terms of Service</Link></li>
                            <li><Link to="/privacy" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Privacy Policy</Link></li>
                            <li><Link to="/guidelines" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Community Guidelines</Link></li>
                            <li><Link to="/safety" className="text-slate-500 hover:text-primary-600 transition-colors text-sm">Safety</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-slate-900 font-semibold mb-6">Stay Updated</h3>
                        <p className="text-slate-500 text-sm mb-4">Subscribe to our newsletter for the latest updates and offers.</p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                            />
                            <button
                                type="submit"
                                className="bg-primary-600 text-white px-4 py-2 rounded-xl hover:bg-primary-700 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} AeroRide Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-slate-400 text-sm flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            All systems operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
