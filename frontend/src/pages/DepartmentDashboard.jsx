import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import OrderCard from '../components/OrderCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Workflow, RefreshCw, CheckCircle2, Boxes, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';

const DepartmentDashboard = () => {
  const { user, company } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchDepartmentOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/orders?search=${encodeURIComponent(searchQuery)}`);
      setOrders(res.data);
    } catch (error) {
      console.error('Failed to load department orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartmentOrders();
  }, []);

  const handleSearch = (term) => {
    setSearchQuery(term);
    fetchDepartmentOrders();
  };

  const handleCompleteStage = async (orderId, remarks) => {
    try {
      await api.post(`/orders/${orderId}/complete-stage`, { remarks });
      fetchDepartmentOrders();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleRequestRevert = async (orderId, reason) => {
    try {
      await api.post('/revert-requests', { orderId, reason });
      fetchDepartmentOrders();
    } catch (error) {
      alert(error.message);
    }
  };

  const deptName = user?.department?.name || user?.name || 'Department';

  // Urgent Orders filter (High priority or near deadline/overdue)
  const urgentOrders = orders.filter((o) => {
    if (o.priority === 'High' || o.status === 'Delayed') return true;
    if (o.dueDate) {
      const diffMs = new Date(o.dueDate).getTime() - Date.now();
      return diffMs <= 48 * 60 * 60 * 1000;
    }
    return false;
  });

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar onSearch={handleSearch} />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Department Banner Header */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-brand/20 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-brand flex items-center justify-center shadow-lg shadow-brand/30">
              <Workflow className="w-8 h-8 text-ink" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold bg-brand/20 text-brand px-2 py-0.5 rounded border border-brand/30">
                  {company?.name}
                </span>
                <span className="text-[10px] uppercase font-bold bg-success/20 text-success-ink px-2 py-0.5 rounded border border-success/30">
                  Active Station
                </span>
              </div>
              <h1 className="text-2xl font-extrabold text-ink mt-1">{deptName} Workstation</h1>
              <p className="text-xs text-muted">
                Displaying orders currently assigned to {deptName}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-surface px-4 py-2 rounded-2xl border border-line flex items-center space-x-2">
              <Boxes className="w-5 h-5 text-brand" />
              <div>
                <p className="text-[10px] text-muted font-semibold">Station Load</p>
                <p className="text-base font-extrabold text-ink">{orders.length} Orders</p>
              </div>
            </div>

            <button
              onClick={fetchDepartmentOrders}
              className="p-3 bg-subtle hover:bg-subtle text-ink rounded-2xl transition-colors border border-line"
              title="Refresh Department Orders"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* My Urgent Orders Section (if any) */}
        {urgentOrders.length > 0 && (
          <div className="glass-panel p-6 rounded-3xl border border-danger/30 bg-danger/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-danger" />
                <h2 className="text-sm font-extrabold text-ink">My Urgent Orders ({urgentOrders.length})</h2>
              </div>
              <span className="text-xs text-danger font-semibold">High Priority or Due Soon</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {urgentOrders.map((ord) => (
                <OrderCard
                  key={ord._id}
                  order={ord}
                  onCompleteStage={handleCompleteStage}
                  onRequestRevert={handleRequestRevert}
                  isDepartmentView={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* Workstation Queue */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink flex items-center space-x-2">
              <Clock className="w-5 h-5 text-brand" />
              <span>Assigned Station Queue</span>
            </h2>
            <span className="text-xs text-muted">
              Orders move automatically when completed or reverted
            </span>
          </div>

          {loading ? (
            <div className="py-16 text-center text-muted text-xs font-medium animate-pulse">
              Loading workstation queue...
            </div>
          ) : orders.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-3xl border border-line space-y-3">
              <CheckCircle2 className="w-12 h-12 text-success-ink mx-auto" />
              <h3 className="text-base font-bold text-ink">Queue Empty!</h3>
              <p className="text-xs text-muted">
                No orders are currently waiting in {deptName}. New orders will automatically appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.map((ord) => (
                <OrderCard
                  key={ord._id}
                  order={ord}
                  onCompleteStage={handleCompleteStage}
                  onRequestRevert={handleRequestRevert}
                  isDepartmentView={true}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DepartmentDashboard;
