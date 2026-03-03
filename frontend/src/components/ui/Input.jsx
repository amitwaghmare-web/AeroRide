import React, { forwardRef } from 'react';

export const Input = forwardRef(({
    label,
    error,
    id,
    className = '',
    containerClassName = '',
    icon: Icon,
    ...props
}, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className={`w-full ${containerClassName}`}>
            {label && (
                <label htmlFor={inputId} className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-600 transition-colors">
                        <Icon className="h-5 w-5" />
                    </div>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={`
            block w-full rounded-2xl border-slate-200 shadow-sm bg-white/70 backdrop-blur-sm
            focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 sm:text-sm px-4 py-3.5 transition-all
            disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
            ${Icon ? 'pl-12' : ''}
            ${error ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-200 placeholder-slate-400'}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-2 ml-1 text-xs font-bold text-red-500 animate-in fade-in slide-in-from-top-1">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';
