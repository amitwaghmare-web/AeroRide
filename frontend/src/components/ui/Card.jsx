import React from 'react';

export const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`bg-white rounded-[2.5rem] border border-slate-200/60 shadow-premium transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className = '' }) => (
    <div className={`px-8 py-6 border-b border-slate-100/80 bg-slate-50/30 ${className}`}>
        {children}
    </div>
);

export const CardTitle = ({ children, className = '' }) => (
    <h3 className={`text-xl font-bold tracking-tight text-slate-900 font-display ${className}`}>
        {children}
    </h3>
);

export const CardContent = ({ children, className = '' }) => (
    <div className={`px-8 py-6 ${className}`}>
        {children}
    </div>
);

export const CardFooter = ({ children, className = '' }) => (
    <div className={`px-8 py-5 bg-slate-50/50 border-t border-slate-100/80 mt-auto ${className}`}>
        {children}
    </div>
);
