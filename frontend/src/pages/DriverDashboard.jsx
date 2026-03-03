import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Car, Wallet, Star, Clock, MapPin, Search, Users, Trash2, Edit3 } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { useToast } from '../components/ui/Toast';

import { UpdateVehicleModal } from '../components/UpdateVehicleModal';
import { UpdateTripModal } from '../components/UpdateTripModal';

const DriverDashboard = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [stats, setStats] = useState({ totalEarnings: 0, completedRides: 0, rating: 4.8 });
    const [allRides, setAllRides] = useState([]);
    const [activeRides, setActiveRides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAllHistory, setShowAllHistory] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isEditTripModalOpen, setIsEditTripModalOpen] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState(null);

    const fetchDashboardData = React.useCallback(async () => {
        setLoading(true);
        try {
            const ridesRes = await api.get(`/trips/driver/${user.id}`);
            setAllRides(ridesRes);

            const now = new Date();
            const currentMonth = now.getMonth();
            const currentYear = now.getFullYear();

            // Calculate current month's earnings
            const monthEarnings = ridesRes.reduce((acc, ride) => {
                const rideDate = new Date(ride.rideDate);
                if (rideDate.getMonth() === currentMonth && rideDate.getFullYear() === currentYear) {
                    const booked = (Number(ride.totalSeats) || 0) - (Number(ride.availableSeats) || 0);
                    // Use 'price' because backend @JsonProperty maps pricePerSeat to price
                    const price = Number(ride.price) || 0;
                    return acc + (price * (booked > 0 ? booked : 0));
                }
                return acc;
            }, 0);

            const completed = ridesRes.filter(r => new Date(r.rideDate) < new Date(now.setHours(0, 0, 0, 0)));
            const upcoming = ridesRes.filter(r => new Date(r.rideDate) >= new Date(now.setHours(0, 0, 0, 0)));

            setStats({
                totalEarnings: monthEarnings,
                completedRides: completed.length,
                rating: 4.8
            });

            setActiveRides(showAllHistory ? ridesRes : upcoming);

        } catch (err) {
            addToast(err.message || 'Failed to load dashboard data.', 'error');
        } finally {
            setLoading(false);
        }
    }, [user.id, addToast, showAllHistory]);

    useEffect(() => {
        if (user?.id) {
            fetchDashboardData();
        }
    }, [fetchDashboardData, user?.id]);

    const handleEditTrip = (trip) => {
        setSelectedTrip(trip);
        setIsEditTripModalOpen(true);
    };

    const handleDeleteRide = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this ride?')) return;
        try {
            await api.delete(`/trips/${id}`);
            addToast('Ride cancelled successfully', 'success');
            fetchDashboardData();
        } catch (err) {
            addToast(err.message || 'Failed to cancel ride', 'error');
        }
    };

    const handleDeleteVehicle = async () => {
        if (!window.confirm('Are you sure you want to delete this vehicle record?')) return;
        try {
            // We need the vehicle ID. Let's fetch it first or use a known one.
            const vehicles = await api.get(`/vehicles/driver/${user.id}`);
            if (vehicles && vehicles.length > 0) {
                await api.delete(`/vehicles/${vehicles[0].id}`);
                addToast('Vehicle deleted successfully', 'success');
                // Sync local state
                updateUserContext({
                    ...user,
                    vehicleMake: null,
                    vehicleModel: null,
                    plateNumber: null
                });
            }
        } catch (err) {
            addToast('Failed to delete vehicle', 'error');
        }
    };

    const statCards = [
        {
            title: "Personal Wallet",
            value: `$${(Number(stats.totalEarnings) || 0).toFixed(2)}`,
            icon: Wallet,
            color: 'text-indigo-600',
            bg: 'bg-indigo-50'
        },
        {
            title: "Completed Rides",
            value: stats.completedRides.toString(),
            icon: Car,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            title: "Driver Rating",
            value: stats.rating.toFixed(1),
            icon: Star,
            color: 'text-yellow-600',
            bg: 'bg-yellow-50'
        }
    ];

    return (
        <DashboardLayout title="Driver Dashboard">
            <UpdateVehicleModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onUpdate={fetchDashboardData}
            />

            <UpdateTripModal
                isOpen={isEditTripModalOpen}
                onClose={() => setIsEditTripModalOpen(false)}
                trip={selectedTrip}
                onUpdate={fetchDashboardData}
            />

            {/* Quick Actions Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back, {user?.name || 'Driver'}!</h2>
                    <p className="text-slate-500">Here's a summary of your activity.</p>
                </div>
                <Button className="shadow-md text-base w-full sm:w-auto" onClick={() => window.location.href = '/offer-ride'}>
                    <Car className="w-5 h-5 mr-2" />
                    Offer a New Ride
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <Card key={index} className="transition-all hover:shadow-md border-0 ring-1 ring-slate-200">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
                                {loading ? (
                                    <Skeleton className="h-8 w-24" />
                                ) : (
                                    <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</h3>
                                )}
                            </div>
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${stat.bg}`}>
                                <stat.icon className={`w-7 h-7 ${stat.color}`} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Active/Upcoming Rides List */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                            {showAllHistory ? 'All Ride History' : 'Your Upcoming Rides'}
                        </h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="hidden sm:inline-flex"
                            onClick={() => setShowAllHistory(!showAllHistory)}
                        >
                            {showAllHistory ? 'Show Upcoming Only' : 'View All History'}
                        </Button>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-40 w-full rounded-2xl" />
                            <Skeleton className="h-40 w-full rounded-2xl" />
                        </div>
                    ) : activeRides.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 border-dashed">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-slate-400" />
                            </div>
                            <h4 className="text-lg font-medium text-slate-900 mb-1">No rides found</h4>
                            <p className="text-slate-500 text-sm mb-6">
                                {showAllHistory ? "You haven't offered any rides yet." : "You don't have any upcoming trips."}
                            </p>
                            <Button onClick={() => window.location.href = '/offer-ride'}>Offer a Ride Now</Button>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {activeRides.map(ride => (
                                <Card key={ride.id} className="overflow-hidden border-0 ring-1 ring-slate-200 shadow-sm relative group">
                                    <CardContent className="p-0">
                                        <div className="flex flex-col sm:flex-row">
                                            {/* Date Banner */}
                                            <div className="bg-primary-50 sm:w-32 flex flex-col items-center justify-center p-4 border-b sm:border-b-0 sm:border-r border-slate-100 shrink-0">
                                                <div className="text-3xl font-extrabold text-primary-700 leading-none">
                                                    {new Date(ride.rideDate).getDate()}
                                                </div>
                                                <div className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
                                                    {new Date(ride.rideDate).toLocaleString('default', { month: 'short' })}
                                                </div>
                                                <div className="flex items-center text-xs text-primary-800 font-medium bg-white px-2 py-1 rounded-full shadow-sm mt-1">
                                                    <Clock className="w-3 h-3 mr-1" />
                                                    {ride.rideTime}
                                                </div>
                                            </div>

                                            {/* Details */}
                                            <div className="p-6 flex-1">
                                                <div className="flex items-center justify-between mb-4">
                                                    {new Date(ride.rideDate) < new Date(new Date().setHours(0, 0, 0, 0)) ? (
                                                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">
                                                            Completed
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200 shadow-sm">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                                            Scheduled
                                                        </div>
                                                    )}
                                                    <div className="font-bold text-lg text-slate-900">${ride.pricePerSeat}/seat</div>
                                                </div>

                                                <div className="flex flex-col gap-3 relative before:absolute before:left-[11px] before:top-6 before:bottom-6 before:w-[2px] before:bg-slate-200">
                                                    <div className="flex items-start gap-4 z-10">
                                                        <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center shrink-0 ring-4 ring-white">
                                                            <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-slate-900 text-base">{ride.source}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-4 z-10">
                                                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 ring-4 ring-white">
                                                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-slate-900 text-base">{ride.destination}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="p-4 sm:p-6 sm:pl-0 flex sm:flex-col justify-end items-end gap-3 bg-slate-50/50 border-t sm:border-t-0 sm:border-l border-slate-100 sm:w-48">
                                                <div className="text-right w-full mb-auto hidden sm:block">
                                                    <div className="text-xs text-slate-500 mb-1">Booked Seats</div>
                                                    <div className="font-semibold text-slate-900 flex items-center justify-end gap-1">
                                                        <Users className="w-4 h-4 text-indigo-500" />
                                                        {(Number(ride.totalSeats) || 0) - (Number(ride.availableSeats) || 0)} / {Number(ride.totalSeats) || 0}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 w-full">
                                                    <Button
                                                        variant="outline"
                                                        className="flex-1 bg-white text-xs border-slate-200 hover:border-indigo-200"
                                                        onClick={() => handleEditTrip(ride)}
                                                    >
                                                        <Edit3 className="w-3.5 h-3.5 mr-1" /> Edit
                                                    </Button>
                                                    <Button
                                                        variant="danger"
                                                        className="flex-1 text-xs"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDeleteRide(ride.id);
                                                        }}
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5 mr-1" /> Cancel
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sidebar Cards */}
                {user?.vehicleMake && (
                    <div className="space-y-6">
                        <Card className="border-0 ring-1 ring-slate-200 shadow-sm overflow-hidden bg-white">
                            <CardHeader className="bg-slate-50 border-b border-slate-100 py-3">
                                <CardTitle className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <Car className="w-4 h-4 text-primary-600" />
                                    Vehicle Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                                            <Car className="w-6 h-6 text-primary-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Active Vehicle</p>
                                            <h4 className="font-bold text-slate-900 leading-tight">
                                                {user.vehicleMake} <span className="text-primary-600 font-extrabold">{user.vehicleModel}</span>
                                            </h4>
                                        </div>
                                    </div>

                                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Plate Number</p>
                                            <p className="font-mono font-bold text-slate-700 tracking-wider">{user.plateNumber || 'N/A'}</p>
                                        </div>
                                        <div className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">Active</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-2">
                                        <Button
                                            variant="outline"
                                            className="text-[10px] h-8 border-slate-200"
                                            onClick={() => setIsUpdateModalOpen(true)}
                                        >
                                            <Edit3 className="w-3 h-3 mr-1.5" /> Edit
                                        </Button>
                                        <Button
                                            variant="danger"
                                            className="text-[10px] h-8 bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100"
                                            onClick={handleDeleteVehicle}
                                        >
                                            <Trash2 className="w-3 h-3 mr-1.5" /> Delete
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default DriverDashboard;
