import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Users, Car, MapPin, Activity, ShieldCheck, Search, SearchX, Trash2, CheckCircle, XCircle, DollarSign, CreditCard } from 'lucide-react';
import { api } from '../services/api';
import { Card, CardContent } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { useToast } from '../components/ui/Toast';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const AdminDashboard = () => {
    const { addToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [usersList, setUsersList] = useState([]);
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeDrivers: 0,
        totalTrips: 0,
        totalPayments: 0,
        totalRevenue: 0,
        systemStatus: 'Offline'
    });
    const [searchTerm, setSearchTerm] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const [usersRes, statsRes] = await Promise.all([
                api.get('/admin/users'),
                api.get('/admin/stats')
            ]);
            setUsersList(usersRes);
            setStats(statsRes);
        } catch (err) {
            addToast(err.message || 'Failed to load admin data.', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleUpdateStatus = async (userId, newStatus) => {
        try {
            await api.put(`/admin/users/${userId}/status`, { status: newStatus });
            addToast(`User status updated to ${newStatus}`, 'success');
            fetchData(); // Refresh list
        } catch (err) {
            addToast(err.message || 'Update failed', 'error');
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await api.delete(`/admin/users/${userId}`);
            addToast('User deleted successfully', 'success');
            fetchData();
        } catch (err) {
            addToast(err.message || 'Delete failed', 'error');
        }
    };

    const statCards = [
        { title: "Total Users", value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: "Total Trips", value: stats.totalTrips, icon: MapPin, color: 'text-green-600', bg: 'bg-green-50' },
        { title: "Total Payments", value: stats.totalPayments, icon: CreditCard, color: 'text-purple-600', bg: 'bg-purple-50' },
        { title: "Total Revenue", value: `$${stats.totalRevenue?.toFixed(2) || '0.00'}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { title: "Active Drivers", value: stats.activeDrivers, icon: Car, color: 'text-accent-600', bg: 'bg-accent-50' },
        { title: "System", value: stats.systemStatus, icon: Activity, color: 'text-slate-600', bg: 'bg-slate-100' }
    ];

    const filteredUsers = usersList.filter(u =>
        (u.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (u.email?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout title="Admin Command Center">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <Card key={index} className="transition-all hover:shadow-md border-0 ring-1 ring-slate-200">
                        <CardContent className="p-6 flex flex-col justify-between h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl shadow-sm ${stat.bg}`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">{stat.value}</h3>
                                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* User Management Table */}
            <Card className="border-0 ring-1 ring-slate-200 shadow-sm overflow-hidden">
                <div className="bg-white border-b border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">User Management</h3>
                        <p className="text-sm text-slate-500">View and manage all registered accounts.</p>
                    </div>
                    <div className="w-full sm:w-72">
                        <Input
                            placeholder="Search users..."
                            icon={Search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
                            <tr>
                                <th className="px-6 py-4 border-b border-slate-200">User Details</th>
                                <th className="px-6 py-4 border-b border-slate-200">Role</th>
                                <th className="px-6 py-4 border-b border-slate-200">Status</th>
                                <th className="px-6 py-4 border-b border-slate-200 text-right pr-6 w-48">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {loading ? (
                                [...Array(4)].map((_, i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-40" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-16" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-8 ml-auto" /></td>
                                    </tr>
                                ))
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center">
                                        <SearchX className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                                        <p className="text-slate-500 font-medium">No users found.</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((u) => (
                                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 border border-slate-200 shrink-0">
                                                    {u.name?.charAt(0) || '?'}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-slate-900">{u.name}</div>
                                                    <div className="text-slate-500 text-xs">{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                                                ${u.role === 'ADMIN' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                                    u.role === 'DRIVER' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                        'bg-slate-100 text-slate-700 border-slate-200'}`}
                                            >
                                                {u.role === 'ADMIN' && <ShieldCheck className="w-3 h-3 mr-1" />}
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-1.5">
                                                <div className={`w-2 h-2 rounded-full ${u.status === 'APPROVED' ? 'bg-green-500' : u.status === 'PENDING' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                                                <span className={`${u.status === 'APPROVED' ? 'text-green-700' : 'text-slate-500'}`}>{u.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                                            {u.status === 'PENDING' && (
                                                <>
                                                    <button
                                                        onClick={() => handleUpdateStatus(u.id, 'APPROVED')}
                                                        className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleUpdateStatus(u.id, 'REJECTED')}
                                                        className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                        title="Reject"
                                                    >
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}
                                            <button
                                                onClick={() => handleDeleteUser(u.id)}
                                                className="p-1.5 bg-slate-50 text-slate-400 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </DashboardLayout>
    );
};

export default AdminDashboard;
