import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { Card, CardContent } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { Clock, MapPin, Calendar, Users, CheckCircle2, XCircle, Star } from 'lucide-react';
import { ReviewModal } from '../components/ui/ReviewModal';

const History = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reviewModalOpen, setReviewModalOpen] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!user?.id) return;
            try {
                const response = await api.get(`/trips/passenger/${user.id}/bookings`);
                setBookings(response);
            } catch (err) {
                addToast(err.message || 'Failed to fetch booking history', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [user, addToast]);

    return (
        <DashboardLayout title="My Booking History">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Your Journeys</h2>
                    <p className="text-slate-500">View and manage all your past and upcoming ride bookings.</p>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
                        ))}
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 border-dashed">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Clock className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 mb-1">No bookings yet</h3>
                        <p className="text-slate-500 text-sm mb-6">You haven't booked any rides yet. Start your first journey today!</p>
                        <button
                            onClick={() => window.location.href = '/passenger-dashboard'}
                            className="bg-primary-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-primary-700 transition-colors"
                        >
                            Find a Ride
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map((booking) => (
                            <Card key={booking.id} className="overflow-hidden border-0 ring-1 ring-slate-200 shadow-sm">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        {/* Status Sidebar */}
                                        <div className={`md:w-32 p-4 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-100 ${booking.status === 'CONFIRMED' ? 'bg-green-50' : 'bg-slate-50'
                                            }`}>
                                            {booking.status === 'CONFIRMED' ? (
                                                <CheckCircle2 className="w-8 h-8 text-green-600 mb-2" />
                                            ) : (
                                                <XCircle className="w-8 h-8 text-slate-400 mb-2" />
                                            )}
                                            <span className={`text-xs font-bold uppercase tracking-wider ${booking.status === 'CONFIRMED' ? 'text-green-700' : 'text-slate-500'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>

                                        {/* Trip Details */}
                                        <div className="p-6 flex-1">
                                            <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="font-bold text-slate-900">{booking.trip.source}</div>
                                                    <MapPin className="w-4 h-4 text-primary-500" />
                                                    <div className="font-bold text-slate-900">{booking.trip.destination}</div>
                                                </div>
                                                <div className="text-sm font-bold text-primary-600">
                                                    {booking.seatsBooked} {booking.seatsBooked > 1 ? 'Seats' : 'Seat'} Booked
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Calendar className="w-4 h-4 text-slate-400" />
                                                    {new Date(booking.trip.rideDate).toLocaleDateString()}
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Clock className="w-4 h-4 text-slate-400" />
                                                    {booking.trip.rideTime}
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Users className="w-4 h-4 text-slate-400" />
                                                    Driver: {booking.trip.driver?.name || 'AeroRide Driver'}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Booking Time & Cost & Review */}
                                        <div className="px-6 py-4 md:py-6 bg-slate-50/50 border-t md:border-t-0 md:border-l border-slate-100 flex md:flex-col items-center justify-between md:justify-center md:w-48 gap-3">
                                            <div className="text-center">
                                                <div className="text-xs text-slate-500 mb-1 hidden md:block">Total Paid</div>
                                                <div className="text-xl font-black text-slate-900">
                                                    ${(parseFloat(booking.trip.price || 0) * booking.seatsBooked + 2.50).toFixed(2)}
                                                </div>
                                                <div className="text-[10px] text-slate-400 mt-1 hidden md:block">
                                                    Booked on {new Date(booking.bookingTime).toLocaleDateString()}
                                                </div>
                                            </div>

                                            {booking.status === 'CONFIRMED' && (
                                                <button
                                                    onClick={() => {
                                                        setSelectedTrip(booking.trip);
                                                        setReviewModalOpen(true);
                                                    }}
                                                    className="w-full flex items-center justify-center gap-2 bg-amber-50 text-amber-600 hover:bg-amber-100 px-3 py-2 rounded-lg font-bold text-xs transition-colors border border-amber-200"
                                                >
                                                    <Star className="w-3.5 h-3.5" />
                                                    Leave Review
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {reviewModalOpen && selectedTrip && (
                <ReviewModal
                    isOpen={reviewModalOpen}
                    onClose={() => {
                        setReviewModalOpen(false);
                        setSelectedTrip(null);
                    }}
                    trip={selectedTrip}
                    reviewerId={user.id}
                    revieweeId={selectedTrip.driver.id}
                />
            )}
        </DashboardLayout>
    );
};

export default History;
