import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, Clock, AlertTriangle, Layers, RotateCcw, ShieldAlert, CheckCheck } from 'lucide-react';
import api from '../services/api';

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.notifications || []);
      setUnreadCount(res.data.unreadCount || 0);
    } catch (error) {
      // Ignore polling errors silently
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error(error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error(error);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'ORDER_COMPLETED':
        return <CheckCircle2 className="w-4 h-4 text-success-ink" />;
      case 'NEW_ORDER':
        return <Layers className="w-4 h-4 text-brand" />;
      case 'REVERT_REQUESTED':
        return <RotateCcw className="w-4 h-4 text-warning-ink" />;
      case 'DEADLINE_APPROACHING':
        return <AlertTriangle className="w-4 h-4 text-warning-ink" />;
      case 'DEADLINE_MISSED':
        return <ShieldAlert className="w-4 h-4 text-danger" />;
      default:
        return <Clock className="w-4 h-4 text-muted" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-muted hover:text-ink rounded-lg hover:bg-subtle transition-colors focus:outline-none"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 mt-2 w-80 sm:w-96 glass-panel rounded-2xl shadow-2xl z-50 border border-line overflow-hidden">
            <div className="p-3.5 border-b border-line flex items-center justify-between bg-surface">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-brand" />
                <h3 className="font-semibold text-xs text-ink">Notifications Center</h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] bg-brand/20 text-brand px-2 py-0.5 rounded-full font-bold">
                    {unreadCount} new
                  </span>
                )}
              </div>

              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-[11px] text-brand hover:text-brand font-semibold flex items-center space-x-1"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Mark all read</span>
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-line">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-muted text-xs">
                  No notifications yet.
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => !item.isRead && handleMarkRead(item._id)}
                    className={`p-3 hover:bg-subtle transition-colors cursor-pointer flex items-start space-x-3 ${
                      !item.isRead ? 'bg-brand/20' : 'opacity-70'
                    }`}
                  >
                    <div className="mt-0.5">{getIcon(item.type)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-ink truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-muted mt-0.5 line-clamp-2">
                        {item.message}
                      </p>
                      <p className="text-[9px] text-muted mt-1">
                        {new Date(item.createdAt).toLocaleString([], {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        })}
                      </p>
                    </div>
                    {!item.isRead && (
                      <span className="w-2 h-2 rounded-full bg-brand mt-1.5 flex-shrink-0"></span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationDropdown;
