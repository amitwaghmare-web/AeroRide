import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-bold tracking-tight rounded-2xl transition-all duration-300 focus:outline-none ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 font-display";

    const variants = {
        primary: "bg-gradient-to-r from-primary-600 to-indigo-600 text-white hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5",
        secondary: "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm",
        outline: "border-2 border-slate-200/60 bg-white/50 backdrop-blur-sm text-slate-700 hover:border-primary-500 hover:text-primary-600",
        ghost: "bg-transparent text-slate-500 hover:bg-primary-50 hover:text-primary-700",
        danger: "bg-gradient-to-r from-rose-500 to-red-600 text-white hover:shadow-xl hover:shadow-red-600/30 hover:-translate-y-0.5",
    };

    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </button>
    );
};
