import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { Building2, Plus, Trash2, Edit2, MoveUp, MoveDown, Check } from 'lucide-react';

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDeptName, setNewDeptName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [error, setError] = useState('');

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newDeptName.trim()) return;
    setError('');
    try {
      await api.post('/departments', { name: newDeptName });
      setNewDeptName('');
      fetchDepartments();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) return;
    setError('');
    try {
      await api.put(`/departments/${id}`, { name: editingName });
      setEditingId(null);
      fetchDepartments();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete department '${name}'?`)) return;
    setError('');
    try {
      await api.delete(`/departments/${id}`);
      fetchDepartments();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReorder = async (index, direction) => {
    const updated = [...departments];
    const temp = updated[index];
    updated[index] = updated[index + direction];
    updated[index + direction] = temp;
    setDepartments(updated);

    try {
      await api.put('/departments/reorder', {
        departmentIds: updated.map((d) => d._id)
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">Department Management</h1>
            <p className="text-xs text-muted">Configure factory departments and reorder production sequence</p>
          </div>

          {error && (
            <div className="p-3.5 bg-danger/10 border border-danger/30 text-danger rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          {/* Add Department Form */}
          <div className="glass-panel p-5 rounded-2xl border border-line">
            <form onSubmit={handleCreate} className="flex gap-3">
              <input
                type="text"
                value={newDeptName}
                onChange={(e) => setNewDeptName(e.target.value)}
                placeholder="Enter new department name (e.g. Painting, CNC Machining)"
                className="flex-1 bg-surface border border-line rounded-xl px-4 py-2.5 text-xs text-ink placeholder-muted focus:outline-none focus:border-brand"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-brand hover:bg-brand/90 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-lg shadow-brand/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add Department</span>
              </button>
            </form>
          </div>

          {/* Department List */}
          <div className="glass-panel p-6 rounded-3xl border border-line space-y-3">
            <h2 className="text-sm font-bold text-ink flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-brand" />
              <span>Configured Departments ({departments.length})</span>
            </h2>

            {loading ? (
              <div className="py-8 text-center text-muted text-xs animate-pulse">Loading departments...</div>
            ) : departments.length === 0 ? (
              <p className="text-xs text-muted text-center py-4">No departments configured yet.</p>
            ) : (
              <div className="space-y-2">
                {departments.map((dept, idx) => (
                  <div key={dept._id} className="flex items-center justify-between bg-surface p-3 rounded-xl border border-line text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="flex flex-col space-y-1">
                        <button
                          onClick={() => handleReorder(idx, -1)}
                          disabled={idx === 0}
                          className="text-muted hover:text-ink disabled:opacity-20"
                        >
                          <MoveUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleReorder(idx, 1)}
                          disabled={idx === departments.length - 1}
                          className="text-muted hover:text-ink disabled:opacity-20"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono font-bold text-brand text-xs">#{idx + 1}</span>

                      {editingId === dept._id ? (
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          className="bg-canvas border border-brand rounded-lg px-2.5 py-1 text-xs text-ink"
                        />
                      ) : (
                        <span className="font-semibold text-ink">{dept.name}</span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {editingId === dept._id ? (
                        <button
                          onClick={() => handleUpdate(dept._id)}
                          className="p-1.5 bg-success text-ink rounded-lg hover:bg-success"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingId(dept._id);
                            setEditingName(dept.name);
                          }}
                          className="p-1.5 text-muted hover:text-brand hover:bg-subtle rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(dept._id, dept.name)}
                        className="p-1.5 text-muted hover:text-danger hover:bg-subtle rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DepartmentManagement;
