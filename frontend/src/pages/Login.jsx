import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();
    const { addToast } = useToast();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Abstracted API call
            const response = await api.post('/auth/login', { email, password });

            if (response && response.token) {
                // Map the flat response to the expected user object structure
                const user = {
                    id: response.id,
                    email: response.email,
                    name: response.name,
                    role: response.roles[0],
                    isProfileComplete: response.isProfileComplete,
                    needsPasswordReset: response.needsPasswordReset,
                    licenseNumber: response.licenseNumber,
                    vehicleMake: response.vehicleMake,
                    vehicleModel: response.vehicleModel,
                    plateNumber: response.plateNumber,
                    department: response.department
                };

                login(user, response.token);

                let dashboardRoute = '/passenger-dashboard';
                if (user.role === 'ROLE_DRIVER') {
                    dashboardRoute = '/driver-dashboard';
                } else if (user.role === 'ROLE_ADMIN') {
                    dashboardRoute = '/admin-dashboard';
                }

                addToast('Successfully logged in!', 'success');
                navigate(dashboardRoute);
            } else {
                addToast('Invalid credentials provided.', 'error');
            }
        } catch (error) {
            addToast(error.message || 'Login failed. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            {/* Left Form View */}
            <div className="flex flex-col justify-center flex-1 px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="w-full max-w-sm mx-auto lg:w-96">
                    <div className="mb-12">
                        <Link to="/" className="inline-flex items-center gap-3 mb-10 group">
                            <div className="bg-gradient-to-tr from-primary-600 to-indigo-600 text-white p-2.5 rounded-2xl shadow-xl shadow-primary-500/20 group-hover:scale-110 transition-all duration-300">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black text-slate-900 tracking-tighter font-display">
                                Aero<span className="text-primary-600">Ride</span>
                            </span>
                        </Link>
                        <h2 className="text-4xl font-black text-slate-950 tracking-tight font-display">Welcome back</h2>
                        <p className="mt-3 text-slate-500 font-medium">
                            Premium travel is just a login away.
                        </p>
                    </div>

                    <div className="mt-8">
                        <form onSubmit={handleLogin} className="space-y-6">
                            <Input
                                id="email"
                                type="email"
                                label="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={Mail}
                                placeholder="you@example.com"
                                required
                            />

                            <Input
                                id="password"
                                type="password"
                                label="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={Lock}
                                placeholder="••••••••"
                                required
                            />

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>

                            <Button type="submit" className="w-full shadow-md py-2.5 text-base" isLoading={isLoading}>
                                Sign in
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-sm text-slate-600">
                            Don't have an account?{' '}
                            <Link to="/registration" className="font-semibold text-primary-600 hover:text-primary-500 hover:underline">
                                Sign up now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Image/Banner View */}
            <div className="hidden lg:block relative w-0 flex-1">
                <div className="absolute inset-0 h-full w-full bg-slate-950 overflow-hidden">
                    {/* Enhanced Background design */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-600/20 via-transparent to-transparent opacity-40"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full filter blur-[120px] animate-blob"></div>
                    <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-secondary-500/10 rounded-full filter blur-[100px] animate-blob animation-delay-2000"></div>

                    <div className="relative z-10 flex flex-col items-center justify-center h-full p-20 text-center">
                        <div className="max-w-2xl">
                            <h3 className="text-5xl font-black text-white tracking-tighter mb-8 font-display italic leading-tight uppercase">
                                Redefining the way<br />
                                <span className="text-primary-400">you commute.</span>
                            </h3>
                            <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 mx-auto mb-10 rounded-full"></div>
                            <blockquote className="text-slate-400 text-lg font-medium italic">
                                "Finally, a ride-sharing service that values safety and premium experience above all. The community and the technology on AeroRide are truly world-class."
                            </blockquote>
                            <div className="mt-10 flex items-center justify-center gap-4">
                                <img className="w-14 h-14 rounded-2xl border-2 border-white/20 shadow-2xl" src="https://i.pravatar.cc/150?u=jane" alt="Jane" />
                                <div className="text-left">
                                    <div className="font-black text-white text-lg tracking-tight">Sarah Jenkins</div>
                                    <div className="text-primary-400 font-bold text-xs uppercase tracking-widest">Premium Member</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
