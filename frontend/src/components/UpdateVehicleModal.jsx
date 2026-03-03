import React, { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { Car, ShieldCheck, Check } from 'lucide-react';

export const UpdateVehicleModal = ({ isOpen, onClose, onUpdate }) => {
    const { user, updateUserContext } = useAuth();
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        brand: user?.vehicleMake || '',
        model: user?.vehicleModel || '',
        plateNumber: user?.plateNumber || '',
        licenseNumber: user?.licenseNumber || '',
        year: '2024',
        color: 'Default',
        rcNumber: 'N/A',
        insuranceNumber: 'N/A',
        isAc: true,
        kmDriven: '0',
        images: []
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await api.post('/vehicles', {
                ...formData,
                driverId: user.id
            });

            // Update auth context so UI reflects changes
            updateUserContext({
                ...user,
                vehicleMake: formData.brand,
                vehicleModel: formData.model,
                plateNumber: formData.plateNumber,
                licenseNumber: formData.licenseNumber
            });

            addToast('Vehicle details updated successfully!', 'success');
            onUpdate?.();
            onClose();
        } catch (error) {
            addToast(error.message || 'Failed to update vehicle details.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Update Vehicle Details">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="Vehicle Brand"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="e.g. Toyota"
                        required
                    />
                    <Input
                        label="Vehicle Model"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        placeholder="e.g. Camry"
                        required
                    />
                    <Input
                        label="Plate Number"
                        name="plateNumber"
                        value={formData.plateNumber}
                        onChange={handleChange}
                        placeholder="e.g. ABC-1234"
                        required
                    />
                    <Input
                        label="License Number"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        placeholder="Driver License#"
                        required
                    />
                </div>

                <div className="bg-primary-50 p-4 rounded-xl border border-primary-100 flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary-600 shrink-0" />
                    <p className="text-xs text-primary-700 leading-relaxed">
                        Your vehicle information is verified by AeroRide administrators to ensure community safety.
                        False information can lead to account suspension.
                    </p>
                </div>

                <div className="flex gap-3 pt-2">
                    <Button variant="outline" type="button" onClick={onClose} className="flex-1">Cancel</Button>
                    <Button type="submit" isLoading={isLoading} className="flex-1 shadow-md">
                        <Check className="w-4 h-4 mr-2" /> Update Now
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
