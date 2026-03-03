import React, { useState, useEffect, useRef } from 'react';
import { Bell, Check, Trash2, X } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from "../../context/AuthContext";
import { useToast } from '../ui/Toast';

export const Notifications = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const prevCountRef = useRef(0);

    const playBeep = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(880, ctx.currentTime);

            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.start();
            oscillator.stop(ctx.currentTime + 0.15);
        } catch (e) {
            console.warn("Audio play blocked or not supported", e);
        }
    };

    const fetchNotifications = async () => {
        if (!user) return;
        try {
            const data = await api.get(`/notifications/user/${user.id}`);
            const newUnreadCount = data.filter(n => !n.read).length;

            // Play Beep if new unread notifications arrive
            if (newUnreadCount > prevCountRef.current && prevCountRef.current !== 0) {
                playBeep();
            }

            prevCountRef.current = newUnreadCount;
            setNotifications(data);
            setUnreadCount(newUnreadCount);
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        }
    };

    useEffect(() => {
        fetchNotifications();
        // Polling every 30 seconds
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, [user]);

    const markAsRead = async (id) => {
        try {
            await api.put(`/notifications/${id}/read`);
            setNotifications(prev =>
                prev.map(n => n.id === id ? { ...n, read: true } : n)
            );
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            addToast('Failed to mark as read', 'error');
        }
    };

    return (
        <div className="relative z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
            >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-rose-500 border-2 border-white rounded-full">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100/60 z-50 overflow-hidden transform origin-top-right transition-all">
                        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
                            <div>
                                <h3 className="font-bold text-slate-900">Notifications</h3>
                                <p className="text-xs text-slate-500">You have {unreadCount} unread messages</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-8 text-center text-slate-500">
                                    <Bell className="w-8 h-8 mx-auto mb-3 text-slate-300" />
                                    <p className="text-sm">No notifications yet.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100">
                                    {notifications.map(notification => (
                                        <div
                                            key={notification.id}
                                            className={`p-4 transition-colors hover:bg-slate-50 ${!notification.read ? 'bg-indigo-50/30' : ''}`}
                                        >
                                            <div className="flex justify-between items-start gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        {notification.type === 'BOOKING' && <div className="w-2 h-2 rounded-full bg-emerald-500"></div>}
                                                        {notification.type === 'SYSTEM' && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                                                        {notification.type === 'REVIEW' && <div className="w-2 h-2 rounded-full bg-amber-500"></div>}
                                                        <span className="text-xs font-bold text-slate-500">{notification.type}</span>
                                                        <span className="text-xs text-slate-400">&bull; {new Date(notification.createdAt).toLocaleDateString()}</span>
                                                    </div>
                                                    <p className={`text-sm ${!notification.read ? 'text-slate-900 font-semibold' : 'text-slate-600'}`}>
                                                        {notification.message}
                                                    </p>
                                                </div>
                                                {!notification.read && (
                                                    <button
                                                        onClick={() => markAsRead(notification.id)}
                                                        className="p-1.5 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors shrink-0"
                                                        title="Mark as read"
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
