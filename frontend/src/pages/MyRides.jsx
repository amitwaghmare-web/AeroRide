import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { Card, CardContent } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { Clock, MapPin, Calendar, Users, Edit3, Trash2, Search, Car } from 'lucide-react';
import { Button } from '../components/ui/Button';

const MyRides = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRides = React.useCallback(async () => {
        setLoading(true);
        try {
            const response = await api.get(`/trips/driver/${user.id}`);
            // Sort by date descending (newest first)
            const sorted = response.sort((a, b) => new Date(b.rideDate) - new Date(a.rideDate));
            setRides(sorted);
        } catch (err) {
            addToast(err.message || 'Failed to fetch your rides', 'error');
        } finally {
            setLoading(false);
        }
    }, [user.id, addToast]);

    useEffect(() => {
        if (user?.id) fetchRides();
    }, [fetchRides, user?.id]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to cancel/delete this ride?')) return;
        try {
            await api.delete(`/trips/${id}`);
            addToast('Ride deleted successfully', 'success');
            fetchRides();
        } catch (err) {
            addToast(err.message || 'Failed to delete ride', 'error');
        }
    };

    return (
        <DashboardLayout title="My Offered Rides">
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Your Ride History</h2>
                        <p className="text-slate-500">Manage all the rides you've offered to the community.</p>
                    </div>
                    <Button onClick={() => window.location.href = '/offer-ride'}>
                        <Car className="w-5 h-5 mr-2" /> Offer New Ride
                    </Button>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
                        ))}
                    </div>
                ) : rides.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 mb-1">No rides found</h3>
                        <p className="text-slate-500 text-sm mb-6">You haven't offered any rides yet.</p>
                        <Button onClick={() => window.location.href = '/offer-ride'}>Offer Your First Ride</Button>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {rides.map(ride => (
                            <Card key={ride.id} className="overflow-hidden border-0 ring-1 ring-slate-200 shadow-sm relative group">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        {/* Date Section */}
                                        <div className="bg-primary-50 md:w-40 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
                                            <span className="text-3xl font-black text-primary-700">{new Date(ride.rideDate).getDate()}</span>
                                            <span className="text-sm font-bold text-primary-600 uppercase tracking-widest">
                                                {new Date(ride.rideDate).toLocaleString('default', { month: 'short' })}
                                            </span>
                                            <div className="mt-4 flex items-center text-xs font-bold text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
                                                <Clock className="w-3 h-3 mr-1.5 text-primary-500" />
                                                {ride.rideTime}
                                            </div>
                                        </div>

                                        {/* Route Section */}
                                        <div className="p-6 flex-1">
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="flex flex-col items-center">
                                                    <div className="w-3 h-3 rounded-full border-2 border-primary-500 bg-white shadow-[0_0_0_4px_rgba(37,99,235,0.1)]"></div>
                                                    <div className="w-[2px] h-8 bg-slate-200"></div>
                                                    <MapPin className="w-4 h-4 text-slate-400" />
                                                </div>
                                                <div className="space-y-4">
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Departure</p>
                                                        <p className="text-lg font-bold text-slate-900">{ride.source}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Destination</p>
                                                        <p className="text-lg font-bold text-slate-900">{ride.destination}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-50">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Users className="w-4 h-4 text-primary-500" />
                                                    <span className="font-bold">{(Number(ride.totalSeats) || 0) - (Number(ride.availableSeats) || 0)} / {Number(ride.totalSeats) || 0}</span>
                                                    <span className="text-slate-400">Seats Booked</span>
                                                </div>
                                                <div className="text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">
                                                    ${Number(ride.price) || 0} / Seat
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions Section */}
                                        <div className="p-6 bg-slate-50/50 md:w-48 flex md:flex-col items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-100">
                                            <Button
                                                variant="outline"
                                                className="w-full bg-white text-xs font-bold"
                                                onClick={() => addToast('Edit feature coming in next update!', 'info')}
                                            >
                                                <Edit3 className="w-3.5 h-3.5 mr-2" /> Edit Ride
                                            </Button>
                                            <Button
                                                variant="danger"
                                                className="w-full text-xs font-bold"
                                                onClick={() => handleDelete(ride.id)}
                                            >
                                                <Trash2 className="w-3.5 h-3.5 mr-2" /> Cancel Ride
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default MyRides;
