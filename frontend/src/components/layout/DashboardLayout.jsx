import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Search,
    PlusCircle,
    History,
    Settings,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    User,
    Users,
    Car
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Notifications } from '../ui/Notifications';

export const DashboardLayout = ({ children, title }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        window.location.href = '/login';
    };

    const passengerLinks = [
        { name: 'Dashboard', path: '/passenger-dashboard', icon: LayoutDashboard },
        { name: 'Search Ride', path: '/search-ride', icon: Search },
        { name: 'My History', path: '/history', icon: History },
    ];

    const driverLinks = [
        { name: 'Dashboard', path: '/driver-dashboard', icon: LayoutDashboard },
        ...(user?.vehicleMake ? [] : [{ name: 'Add Vehicle', path: '/add-vehicle', icon: Car }]),
        { name: 'Offer a Ride', path: '/offer-ride', icon: PlusCircle },
        { name: 'Search Ride', path: '/passenger-dashboard', icon: Search },
        { name: 'My Rides', path: '/my-rides', icon: History },
    ];

    const adminLinks = [
        { name: 'Admin Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
        { name: 'Manage Users', path: '/manage-users', icon: Users },
    ];

    const getLinksByRole = () => {
        if (!user) return [];
        switch (user.role) {
            case 'ROLE_DRIVER': return driverLinks;
            case 'ROLE_ADMIN': return adminLinks;
            default: return passengerLinks;
        }
    };

    const links = getLinksByRole();

    return (
        <div className="flex h-screen bg-slate-50 font-sans">

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Navigation */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950/95 backdrop-blur-xl border-r border-white/10 transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) lg:translate-x-0 lg:static lg:w-72 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full h-full">
                    {/* Sidebar Header */}
                    <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-tr from-primary-600 to-primary-400 text-white p-2 rounded-xl shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <span className="text-2xl font-black text-white tracking-tighter font-display">Aero<span className="text-primary-400">Ride</span></span>
                        </Link>
                        <button
                            className="lg:hidden p-1 text-slate-400 hover:text-slate-600 rounded-md"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* User Profile Summary */}
                    <div className="p-6">
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center gap-4 transition-all hover:bg-white/10">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-xl shadow-primary-500/20">
                                {user?.name?.charAt(0).toUpperCase() || <User className="w-6 h-6" />}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        {user?.role?.replace('ROLE_', '')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex-1 overflow-y-auto py-6 px-4">
                        <nav className="space-y-1">
                            <div className="px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Main Menu</div>
                            {links.map((link) => {
                                const isActive = location.pathname === link.path;
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsSidebarOpen(false)}
                                        className={`flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 group relative mb-2 ${isActive
                                            ? 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-lg shadow-primary-600/30'
                                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        <Icon className={`w-5 h-5 mr-3 flex-shrink-0 transition-all duration-300 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-primary-400 group-hover:scale-110'
                                            }`} />
                                        <span className={`font-bold text-sm tracking-wide ${isActive ? 'translate-x-1' : 'group-hover:translate-x-1'} transition-transform duration-300`}>{link.name}</span>
                                        {isActive && (
                                            <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Sidebar Footer */}
                    <div className="p-6 border-t border-white/5 space-y-2">
                        <Link
                            to="/settings"
                            className="flex items-center px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all group"
                        >
                            <Settings className="w-5 h-5 mr-3 group-hover:rotate-45 transition-transform duration-500" />
                            <span className="font-bold text-sm tracking-wide">Settings</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center px-4 py-3 rounded-xl text-rose-400 hover:text-white hover:bg-rose-500 transition-all group"
                        >
                            <LogOut className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-bold text-sm tracking-wide">Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Top Header */}
                <header className="h-20 flex items-center justify-between px-6 sm:px-10 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-10 transition-all duration-300">
                    <div className="flex items-center gap-6">
                        <button
                            className="lg:hidden p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display hidden sm:block">
                                {title}
                            </h1>
                            <div className="flex items-center gap-2 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">System Live</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 mr-2">
                            <Notifications />
                        </div>
                        <div className="hidden md:flex items-center bg-slate-100 rounded-2xl p-1 gap-1">
                            <button className="px-4 py-1.5 text-xs font-bold text-slate-600 rounded-xl hover:bg-white hover:shadow-sm transition-all">Support</button>
                            <button className="px-4 py-1.5 text-xs font-bold text-white bg-slate-900 rounded-xl shadow-md">Premium</button>
                        </div>
                        {/* Mobile Title View */}
                        <h1 className="text-lg font-black text-slate-900 tracking-tight sm:hidden font-display uppercase">{title}</h1>
                    </div>
                </header>

                {/* Scrollable Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
