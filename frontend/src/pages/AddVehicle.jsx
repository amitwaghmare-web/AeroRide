import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Car, ShieldCheck, Check, ArrowRight, Camera, Info } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';
import { Card, CardContent } from '../components/ui/Card';

const AddVehicle = () => {
    const navigate = useNavigate();
    const { user, updateUserContext } = useAuth();
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        plateNumber: '',
        licenseNumber: user?.licenseNumber || '',
        year: '2024',
        color: '',
        rcNumber: '',
        insuranceNumber: '',
        isAc: true,
        kmDriven: '',
        images: []
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await api.post('/vehicles', {
                ...formData,
                driverId: user.id
            });

            // Sync with auth context
            updateUserContext({
                ...user,
                vehicleMake: formData.brand,
                vehicleModel: formData.model,
                plateNumber: formData.plateNumber,
                licenseNumber: formData.licenseNumber
            });

            addToast('Vehicle added successfully!', 'success');
            navigate('/driver-dashboard');
        } catch (error) {
            addToast(error.message || 'Failed to add vehicle.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DashboardLayout title="Register Your Vehicle">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Vehicle Information</h2>
                    <p className="text-slate-500">Add your vehicle details to start offering rides.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 pb-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Vehicle Details Section */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                                    <Car className="w-4 h-4 text-primary-600" />
                                </div>
                                Basic Details
                            </h3>
                            <Card className="border-0 ring-1 ring-slate-200 shadow-sm">
                                <CardContent className="p-6 space-y-4">
                                    <Input
                                        label="Vehicle Brand"
                                        name="brand"
                                        placeholder="e.g. Maruti Suzuki, Toyota"
                                        value={formData.brand}
                                        onChange={handleChange}
                                        required
                                    />
                                    <Input
                                        label="Vehicle Model"
                                        name="model"
                                        placeholder="e.g. Swift, Fortuner"
                                        value={formData.model}
                                        onChange={handleChange}
                                        required
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Manufacturing Year"
                                            name="year"
                                            type="number"
                                            value={formData.year}
                                            onChange={handleChange}
                                            required
                                        />
                                        <Input
                                            label="Color"
                                            name="color"
                                            placeholder="e.g. White"
                                            value={formData.color}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                        <input
                                            type="checkbox"
                                            id="isAc"
                                            name="isAc"
                                            checked={formData.isAc}
                                            onChange={handleChange}
                                            className="w-5 h-5 accent-primary-600 rounded"
                                        />
                                        <label htmlFor="isAc" className="text-sm font-medium text-slate-700 select-none cursor-pointer">
                                            This vehicle has Air Conditioning (AC)
                                        </label>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="bg-primary-50 p-4 rounded-2xl border border-primary-100 flex gap-3">
                                <Info className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                                <p className="text-xs text-primary-700 leading-relaxed">
                                    Having an AC vehicle allows you to charge slightly higher prices per seat.
                                </p>
                            </div>
                        </div>

                        {/* Registration Section */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-accent-50 flex items-center justify-center">
                                    <ShieldCheck className="w-4 h-4 text-accent-600" />
                                </div>
                                Registration & Legal
                            </h3>
                            <Card className="border-0 ring-1 ring-slate-200 shadow-sm">
                                <CardContent className="p-6 space-y-4">
                                    <Input
                                        label="Vehicle Plate Number"
                                        name="plateNumber"
                                        placeholder="e.g. MH-12-AB-1234"
                                        value={formData.plateNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                    <Input
                                        label="Driver License Number"
                                        name="licenseNumber"
                                        placeholder="Your DL number"
                                        value={formData.licenseNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                    <Input
                                        label="RC Number"
                                        name="rcNumber"
                                        placeholder="Registration Certificate No."
                                        value={formData.rcNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                    <Input
                                        label="Insurance Policy Number"
                                        name="insuranceNumber"
                                        placeholder="Policy number"
                                        value={formData.insuranceNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </CardContent>
                            </Card>

                            <div className="p-6 bg-slate-900 rounded-2xl text-white relative overflow-hidden shadow-lg">
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Check className="w-5 h-5 text-green-400" />
                                        <span className="font-bold">Ready to Hit the Road?</span>
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 shadow-xl group"
                                        isLoading={isLoading}
                                    >
                                        Register Vehicle
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default AddVehicle;
