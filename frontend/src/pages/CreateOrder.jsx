import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { PackagePlus, ArrowLeft, Hash, User, Package, Calendar, AlertCircle } from 'lucide-react';

const CreateOrder = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName: '',
    productName: '',
    quantity: 100,
    priority: 'Medium',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    remarks: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/orders', formData);
      navigate('/owner-dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto w-full space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="px-3 py-1.5 bg-subtle hover:bg-subtle text-muted rounded-xl text-xs font-semibold flex items-center space-x-1 border border-line transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-line space-y-6">
            <div className="flex items-center space-x-3 border-b border-line pb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand flex items-center justify-center shadow-lg shadow-brand/20">
                <PackagePlus className="w-7 h-7 text-ink" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-ink">Create New Production Order</h1>
                <p className="text-xs text-muted">Order will automatically enter initial department stage</p>
              </div>
            </div>

            {error && (
              <div className="p-3.5 bg-danger/10 border border-danger/30 text-danger rounded-xl text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-muted mb-1.5">Order Number *</label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="orderNumber"
                      required
                      value={formData.orderNumber}
                      onChange={handleChange}
                      placeholder="e.g. ORD-1001"
                      className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2.5 text-ink placeholder-muted focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Customer Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="customerName"
                      required
                      value={formData.customerName}
                      onChange={handleChange}
                      placeholder="e.g. Apex Industrial Solutions"
                      className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2.5 text-ink placeholder-muted focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Product Name *</label>
                  <div className="relative">
                    <Package className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="productName"
                      required
                      value={formData.productName}
                      onChange={handleChange}
                      placeholder="e.g. Multi-layer PCB Board v2"
                      className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2.5 text-ink placeholder-muted focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Quantity *</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl px-3 py-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Priority Level</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl px-3 py-2.5 text-ink focus:border-brand"
                  >
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Due Date *</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="dueDate"
                      required
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2.5 text-ink focus:border-brand"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-muted mb-1.5">Remarks / Production Instructions</label>
                <textarea
                  name="remarks"
                  rows={3}
                  value={formData.remarks}
                  onChange={handleChange}
                  placeholder="Special customer specifications or packaging notes..."
                  className="w-full bg-surface border border-line rounded-xl p-3 text-ink placeholder-muted focus:border-brand"
                ></textarea>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-4 py-2.5 bg-subtle text-muted hover:bg-subtle rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-brand hover:bg-brand/90 text-white font-bold rounded-xl shadow-lg shadow-brand/20 transition-all disabled:opacity-50"
                >
                  {loading ? 'Creating Order...' : 'Launch Order to Production'}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateOrder;
