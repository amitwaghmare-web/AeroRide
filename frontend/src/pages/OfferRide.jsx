import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { MapPin, Calendar, Clock, Users, CircleDollarSign, Info, ArrowRight, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AutocompleteInput } from '../components/ui/AutocompleteInput';
import { useToast } from '../components/ui/Toast';
import { Card, CardContent } from '../components/ui/Card';
import MapView from '../components/ui/MapView';

const OfferRide = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        source: '',
        destination: '',
        rideDate: '',
        rideTime: '',
        availableSeats: 4,
        price: '',
        boardingPoints: '',
        droppingPoints: ''
    });

    // Debounce state for map updates to avoid too many geocoding calls
    const [mapRoute, setMapRoute] = useState({ source: '', destination: '' });

    useEffect(() => {
        const timer = setTimeout(() => {
            if (formData.source.length > 2 && formData.destination.length > 2) {
                setMapRoute({ source: formData.source, destination: formData.destination });
            }
        }, 1000);
        return () => clearTimeout(timer);
    }, [formData.source, formData.destination]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const payload = {
                ...formData,
                availableSeats: parseInt(formData.availableSeats),
                price: parseFloat(formData.price),
                driverId: user?.id
            };

            await api.post('/trips', payload);
            addToast('Ride offered successfully!', 'success');
            navigate('/driver-dashboard');
        } catch (error) {
            addToast(error.message || 'Failed to offer ride. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DashboardLayout title="Offer a New Ride">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Post your journey</h2>
                    <p className="text-slate-500">Fill in the details below to share your ride with the community.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Form Section */}
                    <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8 pb-12">
                        <div className="space-y-8">
                            {/* Route Section */}
                            <div className="space-y-6">
                                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                                        <MapPin className="w-4 h-4 text-primary-600" />
                                    </div>
                                    Route Details
                                </h3>
                                <Card className="border-0 ring-1 ring-slate-200 shadow-sm overflow-hidden">
                                    <CardContent className="p-6 space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="z-50 w-full relative">
                                                <AutocompleteInput
                                                    label="Source Location"
                                                    name="source"
                                                    placeholder="City or point of departure"
                                                    value={formData.source}
                                                    onChange={handleChange}
                                                    icon={MapPin}
                                                    required
                                                />
                                            </div>
                                            <div className="z-40 w-full relative">
                                                <AutocompleteInput
                                                    label="Destination Location"
                                                    name="destination"
                                                    placeholder="Final destination city"
                                                    value={formData.destination}
                                                    onChange={handleChange}
                                                    icon={MapPin}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">Intermediate Boarding Points</label>
                                            <textarea
                                                name="boardingPoints"
                                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm outline-none transition-all text-sm min-h-[80px]"
                                                placeholder="Enter major stops during pickup..."
                                                value={formData.boardingPoints}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Map Preview for Mobile */}
                            <div className="lg:hidden">
                                <MapView
                                    source={mapRoute.source}
                                    destination={mapRoute.destination}
                                    height="300px"
                                />
                            </div>

                            {/* Schedule & Pricing Section */}
                            <div className="space-y-6">
                                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-accent-50 flex items-center justify-center">
                                        <Clock className="w-4 h-4 text-accent-600" />
                                    </div>
                                    Schedule & Pricing
                                </h3>
                                <Card className="border-0 ring-1 ring-slate-200 shadow-sm overflow-hidden">
                                    <CardContent className="p-6 space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input
                                                label="Departure Date"
                                                name="rideDate"
                                                type="date"
                                                value={formData.rideDate}
                                                onChange={handleChange}
                                                icon={Calendar}
                                                required
                                            />
                                            <Input
                                                label="Departure Time"
                                                name="rideTime"
                                                type="time"
                                                value={formData.rideTime}
                                                onChange={handleChange}
                                                icon={Clock}
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-slate-700">Available Seats</label>
                                                <div className="relative">
                                                    <Users className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                                    <select
                                                        name="availableSeats"
                                                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm outline-none transition-all text-sm appearance-none"
                                                        value={formData.availableSeats}
                                                        onChange={handleChange}
                                                        required
                                                    >
                                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                                                            <option key={n} value={n}>{n} Seat{n > 1 ? 's' : ''}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <Input
                                                label="Price Per Seat ($)"
                                                name="price"
                                                type="number"
                                                placeholder="25.00"
                                                value={formData.price}
                                                onChange={handleChange}
                                                icon={CircleDollarSign}
                                                required
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="p-8 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-24 bg-primary-500/10 rounded-full filter blur-3xl"></div>
                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                            <span className="font-bold text-lg text-white">Smart Match Active</span>
                                        </div>
                                        <p className="text-slate-400">We'll find the best passengers along your route.</p>
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full md:w-auto px-10 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary-600/20 group h-auto"
                                        isLoading={isLoading}
                                    >
                                        Publish Ride
                                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* Map Preview Section for Desktop */}
                    <div className="hidden lg:block lg:col-span-5 sticky top-24 h-fit">
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                                    <MapPin className="w-4 h-4 text-emerald-600" />
                                </div>
                                Live Route Preview
                            </h3>
                            <MapView
                                source={mapRoute.source}
                                destination={mapRoute.destination}
                                height="600px"
                            />
                            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                                <h4 className="text-sm font-bold text-slate-900 mb-2">Route Tips</h4>
                                <ul className="text-xs text-slate-500 space-y-2">
                                    <li className="flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1"></div>
                                        Specify exact landmarks for better accuracy.
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1"></div>
                                        Check if the route avoids major traffic or tolls.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default OfferRide;
