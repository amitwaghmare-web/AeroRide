import React from 'react';
import { CheckCircle2, MapPin, Calendar, Clock, CreditCard, Download, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const PaymentReceipt = ({ ride, paymentDetails, seats, totalAmount, onClose }) => {

    const handleDownload = () => {
        // Simple print function to trigger browser's print dialog (save as PDF)
        window.print();
    };

    return (
        <div className="max-w-sm mx-auto p-2 sm:p-4 print:max-w-none print:bg-white print:p-0">
            {/* Receipt Card */}
            <div className="bg-white rounded-[1.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">

                {/* Decorative Top Background */}
                <div className="h-28 bg-slate-900 w-full absolute top-0 left-0 z-0">
                    <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/20 rounded-full filter blur-2xl"></div>
                </div>

                {/* Header */}
                <div className="relative z-10 pt-6 pb-4 px-6 flex flex-col items-center text-center border-b-2 border-dashed border-slate-200 bg-white mt-14 rounded-t-[1.5rem]">
                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 -mt-12 mb-3 border-[3px] border-white">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">Payment Successful</h2>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Receipt Generated</p>

                    <div className="mt-4">
                        <span className="text-xs font-bold text-slate-400">$</span>
                        <span className="text-4xl font-black text-slate-900">{totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                {/* Cutouts for ticket effect */}
                <div className="absolute left-[-10px] top-[180px] w-5 h-5 bg-black/5 rounded-full z-20 print:hidden"></div>
                <div className="absolute right-[-10px] top-[180px] w-5 h-5 bg-black/5 rounded-full z-20 print:hidden"></div>

                {/* Details Section */}
                <div className="p-6 space-y-5 bg-slate-50/50 relative z-10">

                    {/* Journey Details */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">From</p>
                                <p className="text-base font-bold text-slate-900">{ride.source}</p>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300" />
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">To</p>
                                <p className="text-base font-bold text-slate-900">{ride.destination}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Date & Time</p>
                                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-primary-500" />
                                    {new Date(ride.departureTime).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Passengers</p>
                                <p className="text-xs font-bold text-slate-800">
                                    {seats} {seats === 1 ? 'Seat' : 'Seats'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Transaction Info */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold text-slate-500">Transaction ID</span>
                            <span className="font-mono font-bold text-slate-900">{paymentDetails.transactionId}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold text-slate-500">Payment Method</span>
                            <span className="font-bold text-slate-900 uppercase flex items-center gap-2">
                                {paymentDetails.method.replace('_', ' ')}
                                {paymentDetails.method === 'CARD' && paymentDetails.cardLastFour && (
                                    <span className="text-slate-400 font-mono border border-slate-200 px-1.5 py-0.5 rounded text-[10px]">
                                        **{paymentDetails.cardLastFour}
                                    </span>
                                )}
                            </span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold text-slate-500">Driver</span>
                            <span className="font-bold text-slate-900">{ride.driver?.name || 'Assigned Driver'}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold text-slate-500">Status</span>
                            <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider text-[10px]">Confirmed</span>
                        </div>
                    </div>
                </div>

                {/* Footer Footer */}
                <div className="bg-slate-100/50 pt-4 pb-6 px-8 text-center hidden print:block">
                    <p className="text-xs font-bold text-slate-400">Thank you for traveling with SmartRideShare.</p>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3 print:hidden">
                <Button
                    variant="outline"
                    onClick={handleDownload}
                    className="flex-1 h-12 rounded-xl font-bold gap-2 bg-white border-slate-200 shadow-sm"
                >
                    <Download className="w-4 h-4" /> Download PDF
                </Button>
                <Button
                    onClick={onClose}
                    className="flex-1 h-12 rounded-xl font-bold bg-slate-900 hover:bg-black text-white shadow-lg"
                >
                    Done
                </Button>
            </div>

            <p className="text-center mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5 print:hidden">
                <ShieldCheck className="w-3.5 h-3.5" /> Secured by AeroRide
            </p>
        </div>
    );
};
