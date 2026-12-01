import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Settings, Building, Save, CheckCircle } from 'lucide-react';

const CompanyProfile = () => {
  const { company, refreshUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    workingHours: '',
    phone: '',
    email: '',
    address: '',
    logo: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        industry: company.industry || '',
        workingHours: company.workingHours || '',
        phone: company.phone || '',
        email: company.email || '',
        address: company.address || '',
        logo: company.logo || ''
      });
    }
  }, [company]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      await api.put('/company/profile', formData);
      await refreshUser();
      setMessage('Company profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update company profile.');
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
          <div>
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">Company Profile & Settings</h1>
            <p className="text-xs text-muted">Manage manufacturing company details and operating parameters</p>
          </div>

          {message && (
            <div className="p-3.5 bg-success/10 border border-success/30 text-success-ink rounded-xl text-xs font-medium flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success-ink" />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="p-3.5 bg-danger/10 border border-danger/30 text-danger rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-line space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-muted mb-1.5">Company Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Industry Sector</label>
                  <input
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    placeholder="e.g. PCB, Furniture, Textile, Plastics"
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Working Hours</label>
                  <input
                    type="text"
                    name="workingHours"
                    value={formData.workingHours}
                    onChange={handleChange}
                    placeholder="e.g. 08:00 - 17:00 (Mon - Sat)"
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted mb-1.5">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-muted mb-1.5">Company Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-muted mb-1.5">Factory Address</label>
                  <textarea
                    name="address"
                    rows={2}
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-surface border border-line rounded-xl p-2.5 text-ink focus:border-brand"
                  ></textarea>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-brand hover:bg-brand/90 text-white font-bold rounded-xl shadow-lg shadow-brand/20 transition-all flex items-center space-x-1.5 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{loading ? 'Saving Changes...' : 'Save Profile Settings'}</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CompanyProfile;
