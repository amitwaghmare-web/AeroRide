import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Search, MapPin, Calendar, Users, Filter, ArrowRight, Clock, Star, Info, ShieldCheck, CreditCard, ChevronLeft } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { AutocompleteInput } from '../components/ui/AutocompleteInput';
import { Skeleton } from '../components/ui/Skeleton';
import MapView from '../components/ui/MapView';
import { Modal } from '../components/ui/Modal';
import PaymentGateway from '../components/ui/PaymentGateway';
import { PaymentReceipt } from '../components/ui/PaymentReceipt';

const PassengerDashboard = () => {
    const { addToast } = useToast();
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedRide, setSelectedRide] = useState(null);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [isBookingInProgress, setIsBookingInProgress] = useState(false);
    const [bookingStep, setBookingStep] = useState('review'); // 'review', 'payment', 'success'
    const [bookingSeats, setBookingSeats] = useState(1);
    const [receiptDetails, setReceiptDetails] = useState(null);

    const [searchParams, setSearchParams] = useState({
        source: '',
        destination: '',
        date: '',
        passengers: 1
    });

    const handleSearch = React.useCallback(async (e) => {
        e?.preventDefault();
        setLoading(true);
        try {
            let response;
            if (searchParams.source || searchParams.destination || searchParams.date) {
                const query = new URLSearchParams({
                    source: searchParams.source,
                    destination: searchParams.destination,
                    date: searchParams.date
                }).toString();
                response = await api.get(`/trips/search?${query}`);
            } else {
                response = await api.get('/trips');
            }
            setRides(response);
        } catch (err) {
            addToast(err.message || 'Failed to fetch rides', 'error');
        } finally {
            setLoading(false);
        }
    }, [addToast, searchParams]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);

    const { user } = useAuth();

    const handleOpenBooking = (ride) => {
        setSelectedRide(ride);
        setBookingSeats(searchParams.passengers || 1);
        setBookingStep('review');
        setIsBookingModalOpen(true);
    };

    const handlePaymentComplete = async (paymentDetails) => {
        if (!selectedRide) return;
        setIsBookingInProgress(true);
        try {
            // 1. Create the booking
            const bookingResponse = await api.post(`/trips/${selectedRide.id}/book`, {
                passengerId: user.id,
                seats: bookingSeats
            });

            // 2. Record the payment in the backend
            await api.post('/payments/process', {
                bookingId: bookingResponse.id || bookingResponse.bookingId, // Adjusted based on expected response
                paymentMethod: paymentDetails.method,
                transactionId: paymentDetails.transactionId
            });

            addToast('Payment confirmed and ride booked!', 'success');
            setReceiptDetails(paymentDetails);
            setBookingStep('success');
        } catch (err) {
            addToast(err.message || 'Booking failed after payment. Please contact support.', 'error');
        } finally {
            setIsBookingInProgress(false);
        }
    };

    const calculateTotal = () => {
        if (!selectedRide) return 0;
        return (parseFloat(selectedRide.price) * bookingSeats + 2.50);
    };

    return (
        <DashboardLayout title="Passenger Dashboard">
            {/* Search Header Wrapper */}
            <div className="bg-white rounded-[2rem] shadow-premium border border-slate-200/60 p-8 mb-10 relative overflow-hidden">
                {/* Decorative BG Elements */}
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary-50/50 to-transparent pointer-events-none"></div>
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="flex-1">
                            <h2 className="text-3xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-600/30">
                                    <Search className="w-5 h-5 text-white" />
                                </div>
                                Where are you going?
                            </h2>
                            <form className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5" onSubmit={handleSearch}>
                                <div className="space-y-1.5 flex flex-col z-50">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 flex-shrink-0">Pickup</label>
                                    <AutocompleteInput
                                        placeholder="Leaving from..."
                                        icon={MapPin}
                                        value={searchParams.source}
                                        onChange={(e) => setSearchParams({ ...searchParams, source: e.target.value })}
                                        className="h-12 rounded-2xl border-slate-200 bg-slate-50/50"
                                        containerClassName="flex-1"
                                    />
                                </div>
                                <div className="space-y-1.5 flex flex-col z-40">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 flex-shrink-0">Drop-off</label>
                                    <AutocompleteInput
                                        placeholder="Going to..."
                                        icon={MapPin}
                                        value={searchParams.destination}
                                        onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
                                        className="h-12 rounded-2xl border-slate-200 bg-slate-50/50"
                                        containerClassName="flex-1"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Date</label>
                                    <Input
                                        type="date"
                                        icon={Calendar}
                                        value={searchParams.date}
                                        onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                                        className="h-12 rounded-2xl border-slate-200 bg-slate-50/50"
                                    />
                                </div>
                                <div className="space-y-1.5 flex flex-col justify-end">
                                    <div className="flex gap-3">
                                        <div className="relative flex-1">
                                            <Users className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                            <select
                                                className="w-full h-12 pl-12 pr-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm appearance-none outline-none text-slate-700 font-medium"
                                                value={searchParams.passengers}
                                                onChange={(e) => setSearchParams({ ...searchParams, passengers: parseInt(e.target.value) })}
                                            >
                                                {[1, 2, 3, 4, 5, 6].map(n => (
                                                    <option key={n} value={n}>{n} {n === 1 ? 'Passenger' : 'Passengers'}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <Button type="submit" className="h-12 px-8 rounded-2xl shadow-xl shadow-primary-600/20 bg-primary-600 hover:bg-primary-700 font-bold shrink-0">
                                            Search
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="mb-8 flex justify-between items-center px-2">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                        {loading ? 'Finding rides...' : 'Available Journeys'}
                    </h3>
                    {!loading && <p className="text-slate-500 text-sm mt-1">Found {rides.length} options matching your criteria</p>}
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2 rounded-xl bg-white border-slate-200">
                        <Filter className="w-4 h-4" /> Filters
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 bg-slate-100 rounded-[2rem] animate-pulse"></div>
                    ))}
                </div>
            ) : rides.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-[3rem] border border-slate-200 shadow-sm">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No journeys found</h3>
                    <p className="text-slate-500 max-w-sm mx-auto">
                        Try adjusting your search filters or check back later for new ride offers.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {rides.map((ride) => (
                        <Card key={ride.id} className="group overflow-hidden border-slate-200/60 hover:border-primary-300 transition-all duration-500 rounded-[2.5rem] hover:shadow-2xl hover:shadow-primary-600/5">
                            <CardContent className="p-0">
                                <div className="flex flex-col lg:flex-row lg:items-stretch lg:h-44">
                                    {/* Time & Route */}
                                    <div className="flex-1 p-8 flex flex-col justify-center">
                                        <div className="flex items-center gap-6">
                                            <div className="flex flex-col items-center">
                                                <div className="text-xl font-black text-slate-900">{new Date(ride.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                <div className="w-px h-10 bg-slate-200 my-1 relative">
                                                    <div className="absolute top-0 -left-1 w-2 h-2 rounded-full border border-primary-500 bg-white"></div>
                                                    <div className="absolute bottom-0 -left-1 w-2 h-2 rounded-full bg-primary-500"></div>
                                                </div>
                                                <div className="text-xs font-bold text-slate-400">Arrives</div>
                                            </div>
                                            <div className="flex-1 space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg font-bold text-slate-800">{ride.source}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg font-bold text-slate-800">{ride.destination}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="hidden lg:block w-px bg-slate-100 my-8"></div>

                                    {/* Driver & Details */}
                                    <div className="lg:w-80 p-8 flex flex-col justify-center bg-slate-50/50">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="relative">
                                                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-primary-600 font-black text-xl overflow-hidden">
                                                    {ride.driver?.name?.charAt(0).toUpperCase() || 'D'}
                                                </div>
                                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                                                    <ShieldCheck className="w-3 h-3 text-white" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900">{ride.driver?.name || 'Driver'}</div>
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                                                    <div className="flex items-center text-yellow-500">
                                                        <Star className="w-3 h-3 fill-current" />
                                                        <span className="ml-1 font-bold">4.9</span>
                                                    </div>
                                                    <span className="text-slate-300">•</span>
                                                    <span>150+ trips</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-lg border border-slate-200">
                                                <Users className="w-3.5 h-3.5 text-primary-500" />
                                                {ride.availableSeats} Left
                                            </div>
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-lg border border-slate-200">
                                                <Calendar className="w-3.5 h-3.5 text-primary-500" />
                                                {new Date(ride.departureTime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pricing & CTA */}
                                    <div className="lg:w-48 p-8 flex flex-col justify-center items-center lg:items-end gap-3 bg-primary-900 lg:rounded-r-[2.5rem]">
                                        <div className="flex items-baseline gap-1 text-white">
                                            <span className="text-sm font-medium opacity-70">$</span>
                                            <span className="text-4xl font-black">{ride.price}</span>
                                        </div>
                                        <Button
                                            onClick={() => handleOpenBooking(ride)}
                                            className="w-full h-12 rounded-xl bg-white text-primary-900 hover:bg-slate-50 font-black shadow-lg shadow-black/20"
                                            disabled={ride.availableSeats === 0}
                                        >
                                            Book Trip
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Professional Booking Modal with Map & Payment */}
            <Modal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                title={bookingStep === 'payment' ? 'Secure Checkout' : bookingStep === 'success' ? 'Booking Confirmed' : 'Review Journey Details'}
                className="max-w-4xl"
            >
                {selectedRide && (
                    <div className="space-y-6">
                        {bookingStep === 'review' ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Map Side */}
                                <div className="space-y-4">
                                    <MapView
                                        source={selectedRide.source}
                                        destination={selectedRide.destination}
                                        height="350px"
                                    />
                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                                            <Info className="w-5 h-5 text-primary-600" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-800">Route Note</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed mt-1">
                                                Driver may have specific boarding points. Please contact {selectedRide.driver?.name} after booking.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Details Side */}
                                <div className="space-y-6 py-2">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase">From</p>
                                                <p className="text-lg font-bold text-slate-900">{selectedRide.source}</p>
                                            </div>
                                            <ArrowRight className="w-5 h-5 text-slate-300" />
                                            <div className="text-right">
                                                <p className="text-xs font-bold text-slate-400 uppercase">To</p>
                                                <p className="text-lg font-bold text-slate-900">{selectedRide.destination}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Departure</p>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-3.5 h-3.5 text-primary-500" />
                                                    <span className="text-sm font-bold">{new Date(selectedRide.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </div>
                                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Seats</p>
                                                <div className="flex items-center gap-2">
                                                    <Users className="w-3.5 h-3.5 text-primary-500" />
                                                    <select
                                                        className="bg-transparent text-sm font-bold outline-none cursor-pointer w-full text-slate-900"
                                                        value={bookingSeats}
                                                        onChange={(e) => setBookingSeats(parseInt(e.target.value))}
                                                    >
                                                        {Array.from({ length: selectedRide.availableSeats }, (_, i) => i + 1).map(n => (
                                                            <option key={n} value={n}>{n} {n === 1 ? 'Seat' : 'Seats'}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white p-4 rounded-2xl border border-slate-200">
                                            <p className="text-xs font-bold text-slate-400 uppercase mb-3">Fare Breakdown</p>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-500">Price per seat ({bookingSeats}x)</span>
                                                    <span className="font-bold text-slate-900">${(parseFloat(selectedRide.price) * bookingSeats).toFixed(2)}</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-500">Service Fee</span>
                                                    <span className="font-bold text-slate-900">$2.50</span>
                                                </div>
                                                <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                                                    <span className="font-bold text-slate-900 text-base">Total Payment</span>
                                                    <span className="font-black text-2xl text-primary-600">${calculateTotal().toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <Button
                                            onClick={() => setBookingStep('payment')}
                                            className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold text-lg shadow-xl shadow-slate-900/10 group h-auto"
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                Proceed to Payment
                                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </Button>
                                        <p className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1.5 uppercase font-bold tracking-widest">
                                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Instant Confirmation
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : bookingStep === 'payment' ? (
                            <div className="max-w-md mx-auto">
                                <button
                                    onClick={() => setBookingStep('review')}
                                    className="flex items-center gap-2 text-slate-500 text-sm font-bold mb-6 hover:text-primary-600 transition-colors"
                                >
                                    <ChevronLeft className="w-4 h-4" /> Back to Review
                                </button>
                                <PaymentGateway
                                    amount={calculateTotal()}
                                    onPaymentSuccess={handlePaymentComplete}
                                    onCancel={() => setBookingStep('review')}
                                />
                            </div>
                        ) : bookingStep === 'success' && receiptDetails ? (
                            <PaymentReceipt
                                ride={selectedRide}
                                paymentDetails={receiptDetails}
                                seats={bookingSeats}
                                totalAmount={calculateTotal()}
                                onClose={() => {
                                    setIsBookingModalOpen(false);
                                    handleSearch();
                                }}
                            />
                        ) : null}
                    </div>
                )}
            </Modal>
        </DashboardLayout>
    );
};

export default PassengerDashboard;
