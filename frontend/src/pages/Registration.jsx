import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
    Mail, Lock, User, Phone, Briefcase, Car, ShieldCheck,
    ChevronRight, ChevronLeft, Calendar, MapPin, GraduationCap,
    BookOpen, Building2, UserCircle, CreditCard, CheckCircle2,
    Zap, ArrowRight
} from 'lucide-react';
import { api } from '../services/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';

const Registration = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { addToast } = useToast();

    // Determine default role based on URL query parameter
    const queryParams = new URLSearchParams(location.search);
    const typeParam = queryParams.get('type');
    const defaultRole = typeParam === 'driver' ? 'DRIVER' : 'PASSENGER';

    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        // Step 1: Account
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        contactNo: '',
        userType: defaultRole,

        // Step 2: Personal & Address
        dob: '',
        gender: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',

        // Step 3: Education
        highestEducation: '10th',
        tenthStd: '',
        twelfthStd: '',
        graduation: '',
        collegeName: '',
        passingYear: '',

        // Step 4: Verification
        idType: 'Aadhar',
        idNumber: '',
        licenseNumber: '',
        vehicleMake: '',
        vehicleModel: '',
        plateNumber: '',
        department: ''
    });

    // Dynamic steps based on user role
    const getSteps = () => {
        const baseSteps = [
            { id: 1, title: 'Account', icon: UserCircle },
            { id: 2, title: 'Profile', icon: MapPin },
        ];

        if (formData.userType === 'DRIVER') {
            return [
                ...baseSteps,
                { id: 3, title: 'Education', icon: GraduationCap },
                { id: 4, title: 'Verification', icon: ShieldCheck }
            ];
        }

        return [
            ...baseSteps,
            { id: 4, title: 'Verification', icon: ShieldCheck }
        ];
    };

    const steps = getSteps();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => {
        if (currentStep === 1) {
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.contactNo) {
                addToast('Please fill all account details.', 'error');
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                addToast('Passwords do not match.', 'error');
                return;
            }
        }
        if (currentStep === 2) {
            if (!formData.dob || !formData.gender || !formData.city || !formData.state) {
                addToast('Please fill profile and address details.', 'error');
                return;
            }
        }
        if (currentStep === 3) {
            if (formData.highestEducation === 'Graduation' || formData.highestEducation === 'Post Graduation') {
                if (!formData.collegeName || !formData.graduation) {
                    addToast('Please provide your college and degree details.', 'error');
                    return;
                }
            } else if (formData.highestEducation === '12th') {
                if (!formData.twelfthStd) {
                    addToast('Please provide your 12th details.', 'error');
                    return;
                }
            } else if (formData.highestEducation === '10th') {
                if (!formData.tenthStd) {
                    addToast('Please provide your 10th details.', 'error');
                    return;
                }
            }
        }

        // Custom transition: Skip step 3 if not a Driver
        if (currentStep === 2 && formData.userType !== 'DRIVER') {
            setCurrentStep(4);
        } else {
            setCurrentStep(prev => {
                if (prev === 1 || prev === 2 || prev === 3) return prev + 1;
                return prev;
            });
        }
        window.scrollTo(0, 0);
    };

    const prevStep = () => {
        if (currentStep === 4 && formData.userType !== 'DRIVER') {
            setCurrentStep(2);
        } else {
            setCurrentStep(prev => prev - 1);
        }
        window.scrollTo(0, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Pre-process data
            const submitData = { ...formData };
            delete submitData.confirmPassword;

            // Backend expects 'userType' instead of 'role' in the Registration model
            const registrationResponse = await api.post('/registration', submitData);

            addToast('Registration successful! Your account is ready.', 'success');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            addToast(error.message || 'Registration failed.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const renderStepIndicator = () => (
        <div className="mb-12">
            <div className="flex items-center justify-between max-w-2xl mx-auto overflow-x-auto pb-4 px-2">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id;

                    return (
                        <React.Fragment key={step.id}>
                            <div className="flex flex-col items-center relative min-w-[100px] z-10">
                                <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center transition-all duration-500 shadow-xl
                                    ${isActive ? 'bg-primary-600 text-white scale-110 shadow-primary-600/40 ring-4 ring-primary-100' :
                                        isCompleted ? 'bg-emerald-500 text-white' : 'bg-white text-slate-300 border border-slate-200'}`}>
                                    {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Icon className={`w-6 h-6 ${isActive ? 'animate-pulse' : ''}`} />}
                                </div>
                                <span className={`mt-4 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-300
                                    ${isActive ? 'text-primary-600' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
                                    {step.title}
                                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`flex-1 h-[2px] mx-[-10px] mt-[-32px] rounded-full transition-colors duration-700
                                    ${isCompleted ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );

    const renderAccountStep = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1 mb-6">
                <button
                    type="button"
                    onClick={() => setFormData({ ...formData, userType: 'PASSENGER' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${formData.userType === 'PASSENGER'
                        ? 'bg-white text-primary-700 shadow-md'
                        : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <User className="w-4 h-4" />
                    Passenger
                </button>
                <button
                    type="button"
                    onClick={() => setFormData({ ...formData, userType: 'DRIVER' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${formData.userType === 'DRIVER'
                        ? 'bg-white text-primary-700 shadow-md'
                        : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <Car className="w-4 h-4" />
                    Driver
                </button>
                <button
                    type="button"
                    onClick={() => setFormData({ ...formData, userType: 'ADMIN' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${formData.userType === 'ADMIN'
                        ? 'bg-white text-primary-700 shadow-md'
                        : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <ShieldCheck className="w-4 h-4" />
                    Admin
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    name="firstName"
                    label="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    icon={User}
                    placeholder="John"
                    required
                />
                <Input
                    name="lastName"
                    label="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    icon={User}
                    placeholder="Doe"
                    required
                />
            </div>

            <Input
                name="email"
                type="email"
                label="Email Address"
                value={formData.email}
                onChange={handleChange}
                icon={Mail}
                placeholder="john.doe@example.com"
                required
            />

            <Input
                name="contactNo"
                type="tel"
                label="Phone Number"
                value={formData.contactNo}
                onChange={handleChange}
                icon={Phone}
                placeholder="+91 98765 43210"
                required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    name="password"
                    type="password"
                    label="Password"
                    value={formData.password}
                    onChange={handleChange}
                    icon={Lock}
                    placeholder="••••••••"
                    required
                />
                <Input
                    name="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    icon={Lock}
                    placeholder="••••••••"
                    required
                />
            </div>
        </div>
    );

    const renderPersonalStep = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    name="dob"
                    type="date"
                    label="Date of Birth"
                    value={formData.dob}
                    onChange={handleChange}
                    icon={Calendar}
                    required
                />
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Gender</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full h-[46px] px-4 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all appearance-none bg-white"
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            <Input
                name="street"
                label="Street Address"
                value={formData.street}
                onChange={handleChange}
                icon={MapPin}
                placeholder="123 Main St, Apartment 4B"
                required
            />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Input
                    name="city"
                    label="City"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    required
                />
                <Input
                    name="state"
                    label="State"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="MH"
                    required
                />
                <Input
                    name="zipCode"
                    label="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="400001"
                    className="col-span-2 md:col-span-1"
                    required
                />
            </div>
        </div>
    );

    const renderEducationStep = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Highest Education Level</label>
                <select
                    name="highestEducation"
                    value={formData.highestEducation}
                    onChange={handleChange}
                    className="w-full h-[46px] px-4 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all appearance-none bg-white"
                    required
                >
                    <option value="None">None / Below 10th</option>
                    <option value="10th">10th Pass</option>
                    <option value="12th">12th Pass</option>
                    <option value="Graduation">Graduation</option>
                    <option value="Post Graduation">Post Graduation</option>
                </select>
            </div>

            {['10th', '12th', 'Graduation', 'Post Graduation'].includes(formData.highestEducation) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        name="tenthStd"
                        label="10th Percentage/CGPA"
                        value={formData.tenthStd}
                        onChange={handleChange}
                        icon={BookOpen}
                        placeholder="e.g. 92%"
                        required={formData.highestEducation === '10th'}
                    />
                    {['12th', 'Graduation', 'Post Graduation'].includes(formData.highestEducation) && (
                        <Input
                            name="twelfthStd"
                            label="12th Percentage/CGPA"
                            value={formData.twelfthStd}
                            onChange={handleChange}
                            icon={BookOpen}
                            placeholder="e.g. 88%"
                            required={formData.highestEducation === '12th'}
                        />
                    )}
                </div>
            )}

            {['Graduation', 'Post Graduation'].includes(formData.highestEducation) && (
                <>
                    <Input
                        name="graduation"
                        label="Degree Name"
                        value={formData.graduation}
                        onChange={handleChange}
                        icon={GraduationCap}
                        placeholder="B.Tech / B.A / B.Com"
                        required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            name="collegeName"
                            label="College/University Name"
                            value={formData.collegeName}
                            onChange={handleChange}
                            icon={Building2}
                            placeholder="XYZ University"
                            required
                        />
                        <Input
                            name="passingYear"
                            label="Passing Year"
                            value={formData.passingYear}
                            onChange={handleChange}
                            icon={Calendar}
                            placeholder="2024"
                        />
                    </div>
                </>
            )}
        </div>
    );

    const renderReviewStep = () => (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100 mb-8">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-600 text-white rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-slate-900">Final Verification</h4>
                        <p className="text-sm text-slate-600 mt-1">
                            {formData.userType === 'DRIVER'
                                ? 'Please provide your driving license and vehicle details for verification.'
                                : 'Double check your ID details. This information will be used for account verification.'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Government ID Type</label>
                    <select
                        name="idType"
                        value={formData.idType}
                        onChange={handleChange}
                        className="w-full h-[46px] px-4 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all appearance-none bg-white"
                        required
                    >
                        <option value="Aadhar">Aadhar Card</option>
                        <option value="Pan">PAN Card</option>
                        <option value="License">Driving License</option>
                    </select>
                </div>
                <Input
                    name="idNumber"
                    label="ID Number"
                    value={formData.idNumber}
                    onChange={handleChange}
                    icon={CreditCard}
                    placeholder="Enter Card Number"
                    required
                />
            </div>

            {formData.userType === 'DRIVER' && (
                <div className="space-y-6 pt-6 border-t border-slate-100">
                    <h4 className="text-lg font-bold text-slate-900 mb-4">Driver & Vehicle Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            name="licenseNumber"
                            label="Driving License Number"
                            value={formData.licenseNumber}
                            onChange={handleChange}
                            icon={ShieldCheck}
                            placeholder="DL-123456789"
                            required
                        />
                        <Input
                            name="plateNumber"
                            label="Vehicle Plate Number"
                            value={formData.plateNumber}
                            onChange={handleChange}
                            icon={Car}
                            placeholder="MH-01-AB-1234"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            name="vehicleMake"
                            label="Vehicle Make"
                            value={formData.vehicleMake}
                            onChange={handleChange}
                            icon={Car}
                            placeholder="Toyota / Maruti Suzuki"
                            required
                        />
                        <Input
                            name="vehicleModel"
                            label="Vehicle Model"
                            value={formData.vehicleModel}
                            onChange={handleChange}
                            icon={Car}
                            placeholder="Innova / Swift"
                            required
                        />
                    </div>
                </div>
            )}

            {formData.userType === 'ADMIN' && (
                <div className="space-y-6 pt-6 border-t border-slate-100">
                    <h4 className="text-lg font-bold text-slate-900 mb-4">Administrative Details</h4>
                    <Input
                        name="department"
                        label="Department Name"
                        value={formData.department}
                        onChange={handleChange}
                        icon={Building2}
                        placeholder="Operations / Compliance / Support"
                        required
                    />
                </div>
            )}

            <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-slate-900 border-b pb-2">Summary</h4>
                <div className="grid grid-cols-2 gap-y-3 text-sm">
                    <span className="text-slate-500">Full Name</span>
                    <span className="text-slate-900 font-medium">{formData.firstName} {formData.lastName}</span>
                    <span className="text-slate-500">Email</span>
                    <span className="text-slate-900 font-medium">{formData.email}</span>
                    <span className="text-slate-500">Role</span>
                    <span className="text-primary-600 font-bold">{formData.userType}</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                        Become a Member
                    </h2>
                    <p className="mt-3 text-lg text-slate-600 max-w-lg mx-auto">
                        Complete your profile details to start your journey with SmartRideShare.
                    </p>
                </div>

                {renderStepIndicator()}

                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8 sm:p-12">
                        {currentStep === 1 && renderAccountStep()}
                        {currentStep === 2 && renderPersonalStep()}
                        {currentStep === 3 && renderEducationStep()}
                        {currentStep === 4 && renderReviewStep()}

                        <div className="mt-12 flex items-center justify-between gap-4 pt-8 border-t border-slate-100">
                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={prevStep}
                                    className="px-8"
                                >
                                    <ChevronLeft className="w-4 h-4 mr-2" />
                                    Previous
                                </Button>
                            )}
                            <div className="ml-auto">
                                {currentStep < 4 ? (
                                    <Button
                                        type="button"
                                        onClick={nextStep}
                                        className="px-10 py-6 text-lg"
                                    >
                                        Next Step
                                        <ChevronRight className="w-5 h-5 ml-2" />
                                    </Button>
                                ) : (
                                    <Button
                                        type="submit"
                                        className="px-12 py-6 text-lg bg-emerald-600 hover:bg-emerald-700"
                                        isLoading={isLoading}
                                    >
                                        Complete Registration
                                        <CheckCircle2 className="w-5 h-5 ml-2" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-slate-400">
                        By registering, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Registration;

