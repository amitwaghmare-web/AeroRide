import React from 'react';

export const Skeleton = ({ className = '', ...props }) => {
    return (
        <div
            className={`animate-pulse rounded-md bg-slate-200 ${className}`}
            {...props}
        />
    );
};
