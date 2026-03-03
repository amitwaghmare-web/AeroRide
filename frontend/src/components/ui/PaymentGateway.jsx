import React, { useState } from 'react';
import { CreditCard, ShieldCheck, CheckCircle2, Loader2, AlertCircle, ArrowRight, Lock, Smartphone, QrCode } from 'lucide-react';
import { Button } from './Button';

const PaymentGateway = ({ amount, onPaymentSuccess, onCancel }) => {
    const [step, setStep] = useState('method_selection'); // 'method_selection', 'input', 'processing', 'success'
    const [selectedMethod, setSelectedMethod] = useState('UPI'); // 'UPI', 'GPAY', 'PAYTM', 'CARD'
    const [upiId, setUpiId] = useState('');
    const [cardData, setCardData] = useState({
        number: '',
        expiry: '',
        cvv: '',
        name: ''
    });
    const [isCvvFocused, setIsCvvFocused] = useState(false);
    const [error, setError] = useState('');

    const handleProcess = () => {
        if (selectedMethod === 'CARD') {
            if (!cardData.number || !cardData.expiry || !cardData.cvv || !cardData.name) {
                setError('Please fill all required card details');
                return;
            }
            if (cardData.number.replace(/\s/g, '').length < 15) {
                setError('Please enter a valid card number');
                return;
            }
        }

        if (selectedMethod === 'UPI') {
            if (!upiId || !upiId.includes('@')) {
                setError('Please enter a valid UPI ID (e.g., name@okbank)');
                return;
            }
        }

        setError('');
        setStep('processing');

        // Simulate network delay
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                let finalMethod = selectedMethod;
                if (selectedMethod === 'GPAY') finalMethod = 'GOOGLE_PAY';
                if (selectedMethod === 'PAYTM') finalMethod = 'PAYTM';

                onPaymentSuccess({
                    transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                    method: finalMethod,
                    cardLastFour: selectedMethod === 'CARD' ? cardData.number.slice(-4) : null
                });
            }, 1500);
        }, 3000);
    };

    if (step === 'processing') {
        return (
            <div className="flex flex-col items-center justify-center py-10 space-y-6 bg-white rounded-2xl border border-slate-100 shadow-xl">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-slate-100 rounded-full"></div>
                    <Loader2 className="w-16 h-16 text-primary-600 animate-spin absolute top-0 left-0" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Lock className="w-6 h-6 text-primary-600 animate-pulse" />
                    </div>
                </div>
                <div className="text-center space-y-1">
                    <h3 className="text-xl font-bold text-slate-800">Processing Payment</h3>
                    <p className="text-sm text-slate-500 font-medium">Authenticating transaction...</p>
                </div>
            </div>
        );
    }

    if (step === 'success') {
        return (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-bold text-slate-900">Payment Successful!</h3>
                    <p className="text-sm text-emerald-600 font-bold">Booking confirmed.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Header / Amount (Compact) */}
            <div className="bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden flex items-center justify-between">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/30 rounded-full filter blur-2xl"></div>
                <div className="relative z-10 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Secure Checkout</span>
                </div>
                <div className="relative z-10 flex items-baseline gap-1">
                    <span className="text-lg font-medium text-slate-400">$</span>
                    <span className="text-3xl font-black">{amount.toFixed(2)}</span>
                </div>
            </div>

            {/* Payment Methods Tabs (Compact) */}
            <div className="grid grid-cols-4 gap-2">
                <button
                    onClick={() => setSelectedMethod('GPAY')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedMethod === 'GPAY'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                        }`}
                >
                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="Google Pay" className="h-5" />
                    <span className="text-[9px] font-bold uppercase">GPay</span>
                </button>

                <button
                    onClick={() => setSelectedMethod('PAYTM')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedMethod === 'PAYTM'
                        ? 'border-[#002970] bg-[#002970]/5 text-[#002970] shadow-sm'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                        }`}
                >
                    <span className="font-extrabold text-[12px] tracking-tight my-1 text-[#002970]">Paytm</span>
                    <span className="text-[9px] font-bold uppercase">Paytm</span>
                </button>

                <button
                    onClick={() => setSelectedMethod('UPI')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedMethod === 'UPI'
                        ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                        }`}
                >
                    <Smartphone className="w-5 h-5" />
                    <span className="text-[9px] font-bold uppercase">Any UPI</span>
                </button>

                <button
                    onClick={() => setSelectedMethod('CARD')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedMethod === 'CARD'
                        ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                        }`}
                >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-[9px] font-bold uppercase">Card</span>
                </button>
            </div>

            {/* Dynamic Content (Compact) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 transition-all">
                {selectedMethod === 'GPAY' && (
                    <div className="flex items-center gap-4 animate-fade-in">
                        <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-xl p-2 flex items-center justify-center shrink-0">
                            <QrCode className="w-10 h-10 text-slate-800" />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900">Scan to Pay with GPay</h4>
                            <p className="text-xs text-slate-500 mt-1">Open your Google Pay app to scan and complete payment.</p>
                        </div>
                    </div>
                )}

                {selectedMethod === 'PAYTM' && (
                    <div className="space-y-3 animate-fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="font-extrabold text-[#002970] text-lg tracking-tight">Paytm</span>
                            <span className="text-sm font-bold text-slate-900">Wallet or UPI</span>
                        </div>
                        <div className="space-y-1 text-left">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Registered Mobile</label>
                            <input
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#002970] focus:ring-2 focus:ring-[#002970]/10 font-medium"
                                placeholder="+91 98765 43210"
                            />
                        </div>
                    </div>
                )}

                {selectedMethod === 'UPI' && (
                    <div className="space-y-3 animate-fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <Smartphone className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-bold text-slate-900">Direct UPI Payment</span>
                        </div>
                        <div className="space-y-1 text-left">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Enter UPI ID</label>
                            <div className="relative">
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 pl-8 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 font-medium font-mono"
                                    placeholder="yourname@bank"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                />
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">@</div>
                            </div>
                        </div>
                    </div>
                )}

                {selectedMethod === 'CARD' && (
                    <div className="space-y-3 relative z-10 animate-fade-in">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                                <span>Card Number</span>
                            </label>
                            <div className="relative">
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 font-mono"
                                    placeholder="0000 0000 0000 0000"
                                    value={cardData.number}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/\D/g, '');
                                        const formatted = val.replace(/(\d{4})/g, '$1 ').trim();
                                        setCardData({ ...cardData, number: formatted.substring(0, 19) });
                                    }}
                                />
                                <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Expiry (MM/YY)</label>
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 font-mono"
                                    placeholder="MM/YY"
                                    value={cardData.expiry}
                                    onChange={(e) => {
                                        let val = e.target.value.replace(/\D/g, '');
                                        if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2, 4);
                                        setCardData({ ...cardData, expiry: val });
                                    }}
                                    maxLength="5"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">CVV</label>
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 font-mono"
                                    placeholder="•••"
                                    maxLength="3"
                                    type="password"
                                    value={cardData.cvv}
                                    onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Name on Card</label>
                            <input
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 uppercase font-medium"
                                placeholder="JANE DOE"
                                value={cardData.name}
                                onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 px-3 py-2 rounded-lg flex items-center gap-2 animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p className="text-xs font-bold">{error}</p>
                </div>
            )}

            {/* CTA Buttons */}
            <div className="pt-2">
                <Button
                    onClick={handleProcess}
                    className={`w-full h-12 rounded-xl font-bold text-base shadow-lg group flex items-center justify-center gap-2 ${selectedMethod === 'GPAY' ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20' :
                        selectedMethod === 'PAYTM' ? 'bg-[#002970] hover:bg-[#001f54] text-white shadow-[#002970]/20' :
                            selectedMethod === 'UPI' ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20' :
                                'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/20'
                        }`}
                >
                    <span className="flex items-center gap-2">
                        Pay ${amount.toFixed(2)} Securely <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                </Button>

                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mt-3 px-1">
                    <button onClick={onCancel} className="hover:text-slate-600 transition-colors">Cancel</button>
                    <span className="flex items-center gap-1 uppercase tracking-widest"><ShieldCheck className="w-3 h-3 text-emerald-500" /> AES-256 Encrypted</span>
                </div>
            </div>
        </div>
    );
};

export default PaymentGateway;
