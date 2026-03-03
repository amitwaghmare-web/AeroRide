import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider, useToast } from './components/ui/Toast';

// Layout components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Pages
import { Home } from './pages/Home';
import AboutUs from './pages/AboutUs';
import Login from './pages/Login';
import Registration from './pages/Registration';
import PassengerDashboard from './pages/PassengerDashboard';
import DriverDashboard from './pages/DriverDashboard';
import OfferRide from './pages/OfferRide';
import AddVehicle from './pages/AddVehicle';
import AdminDashboard from './pages/AdminDashboard';
import History from './pages/History';
import MyRides from './pages/MyRides';

// Custom Private Route wrapper
const PrivateRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const { addToast } = useToast();
  const [hasNotified, setHasNotified] = React.useState(false);

  React.useEffect(() => {
    if (!loading && !hasNotified) {
      if (!isAuthenticated) {
        addToast('Please log in to access this page.', 'info', 3000);
        setHasNotified(true);
      } else if (allowedRoles && !allowedRoles.includes(user.role)) {
        addToast('You do not have permission to access that page.', 'error', 3000);
        setHasNotified(true);
      }
    }
  }, [loading, isAuthenticated, allowedRoles, user, addToast, hasNotified]);

  if (loading) {
    return <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-500">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboardRoute = user.role === 'ROLE_DRIVER' ? '/driver-dashboard' :
      user.role === 'ROLE_ADMIN' ? '/admin-dashboard' : '/passenger-dashboard';
    return <Navigate to={dashboardRoute} replace />;
  }

  return children;
};

// Layout wrapper for public pages (with Navbar/Footer)
const PublicLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

function AppContent() {
  return (
    <Routes>
      {/* Public Routes with Navbar/Footer */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><AboutUs /></PublicLayout>} />

      {/* Auth Routes (No Navbar/Footer) */}
      <Route path="/login" element={<Login />} />
      <Route path="/registration" element={<Registration />} />
      <Route path="/register" element={<Registration />} />

      {/* Protected Dashboard Routes (DashboardLayout handles its own Nav) */}
      <Route
        path="/passenger-dashboard"
        element={
          <PrivateRoute allowedRoles={['ROLE_PASSENGER', 'ROLE_DRIVER', 'ROLE_ADMIN']}>
            <PassengerDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/search-ride"
        element={<Navigate to="/passenger-dashboard" replace />}
      />

      <Route
        path="/history"
        element={
          <PrivateRoute allowedRoles={['ROLE_PASSENGER', 'ROLE_DRIVER', 'ROLE_ADMIN']}>
            <History />
          </PrivateRoute>
        }
      />

      <Route
        path="/driver-dashboard"
        element={
          <PrivateRoute allowedRoles={['ROLE_DRIVER', 'ROLE_ADMIN']}>
            <DriverDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/offer-ride"
        element={
          <PrivateRoute allowedRoles={['ROLE_DRIVER', 'ROLE_ADMIN']}>
            <OfferRide />
          </PrivateRoute>
        }
      />
      <Route
        path="/add-vehicle"
        element={
          <PrivateRoute allowedRoles={['ROLE_DRIVER', 'ROLE_ADMIN']}>
            <AddVehicle />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-rides"
        element={
          <PrivateRoute allowedRoles={['ROLE_DRIVER', 'ROLE_ADMIN']}>
            <MyRides />
          </PrivateRoute>
        }
      />

      <Route
        path="/admin-dashboard"
        element={
          <PrivateRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
