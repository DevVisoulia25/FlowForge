import BrandMark from '../components/BrandMark';
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Mail, Phone, MapPin, Building, ArrowRight } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: '',
    ownerName: '',
    username: '',
    password: '',
    industry: 'PCB Manufacturing',
    email: '',
    phone: '',
    address: ''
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
      await register(formData);
      navigate('/setup');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-4 py-8 relative">
      <div className="w-full max-w-xl glass-panel p-8 rounded-3xl border border-line shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl brand-mark flex items-center justify-center mx-auto shadow-lg shadow-brand/20">
            <BrandMark className="w-7 h-7 text-success" />
          </div>
          <h1 className="text-2xl font-extrabold text-ink">Register Company</h1>
          <p className="text-xs text-muted">
            Create your FlowForge account and launch setup wizard
          </p>
        </div>

        {error && (
          <div className="p-3 bg-danger/10 border border-danger/30 text-danger rounded-xl text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Company Name *</label>
              <div className="relative">
                <Building className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Apex Circuits Ltd."
                  className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2 text-xs text-ink placeholder-muted focus:border-brand"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Industry *</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-3 py-2 text-xs text-ink focus:border-brand"
              >
                <option value="PCB Manufacturing">PCB Manufacturing</option>
                <option value="Furniture">Furniture</option>
                <option value="Textile">Textile</option>
                <option value="Printing & Packaging">Printing & Packaging</option>
                <option value="Metal Fabrication">Metal Fabrication</option>
                <option value="Food Processing">Food Processing</option>
                <option value="Plastic Moulding">Plastic Moulding</option>
                <option value="Electronics Assembly">Electronics Assembly</option>
                <option value="General Manufacturing">General Manufacturing</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Owner Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="ownerName"
                  required
                  value={formData.ownerName}
                  onChange={handleChange}
                  placeholder="e.g. Robert Vance"
                  className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2 text-xs text-ink placeholder-muted focus:border-brand"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Owner Username *</label>
              <input
                type="text"
                name="username"
                required
                value={formData.username}
                onChange={handleChange}
                placeholder="e.g. robertsvance"
                className="w-full bg-surface border border-line rounded-xl px-3 py-2 text-xs text-ink placeholder-muted focus:border-brand"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Owner Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 4 characters"
                  className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2 text-xs text-ink placeholder-muted focus:border-brand"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">Company Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@company.com"
                  className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2 text-xs text-ink placeholder-muted focus:border-brand"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-brand hover:bg-brand/90 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-brand/25 transition-colors disabled:opacity-50 mt-4"
          >
            <span>{loading ? 'Creating Company...' : 'Register & Start Setup Wizard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-line text-center">
          <p className="text-xs text-muted">
            Already registered?{' '}
            <Link to="/login" className="text-brand font-bold hover:underline">
              Sign In Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
