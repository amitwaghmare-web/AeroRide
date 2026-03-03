import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const user = JSON.parse(localStorage.getItem('user'));
    const location = useLocation();

    if (!user) {
        // Redirect to login if not logged in, saving the attempted url
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard based on their actual role if they try to access unauthorized pages
        if (user.role === 'PASSENGER') {
            return <Navigate to="/passenger-dashboard" replace />;
        } else if (user.role === 'DRIVER') {
            return <Navigate to="/driver-dashboard" replace />;
        } else if (user.role === 'ADMIN') {
            return <Navigate to="/admin-dashboard" replace />;
        } else {
            return <Navigate to="/" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;
