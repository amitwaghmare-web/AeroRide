import React, { useState, useEffect } from 'react';
import { X, MapPin, Users, DollarSign, Calendar, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { api } from '../services/api';
import { useToast } from '../components/ui/Toast';

export const UpdateTripModal = ({ isOpen, onClose, trip, onUpdate }) => {
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        source: '',
        destination: '',
        availableSeats: 1,
        price: 0
    });

    useEffect(() => {
        if (trip) {
            setFormData({
                source: trip.source || '',
                destination: trip.destination || '',
                availableSeats: trip.availableSeats || 1,
                price: trip.price || 0
            });
        }
    }, [trip]);

    if (!isOpen || !trip) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.put(`/trips/${trip.id}`, formData);
            addToast('Ride updated successfully!', 'success');
            onUpdate();
            onClose();
        } catch (err) {
            addToast(err.message || 'Failed to update ride', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100 flex flex-col animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Edit3 className="w-5 h-5 text-indigo-600" />
                        Edit Ride Details
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <Input
                        label="Source"
                        icon={MapPin}
                        value={formData.source}
                        onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                        required
                    />
                    <Input
                        label="Destination"
                        icon={MapPin}
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Available Seats"
                            type="number"
                            icon={Users}
                            value={formData.availableSeats}
                            onChange={(e) => setFormData({ ...formData, availableSeats: e.target.value })}
                            required
                        />
                        <Input
                            label="Price per Seat ($)"
                            type="number"
                            icon={DollarSign}
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700" isLoading={isLoading}>
                            Save Changes
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// Add Edit3 import to the top
import { Edit3 } from 'lucide-react';
