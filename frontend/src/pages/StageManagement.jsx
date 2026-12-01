import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { GitCommit, Plus, Trash2, Edit2, MoveUp, MoveDown, Check, Building2 } from 'lucide-react';

const StageManagement = () => {
  const [stages, setStages] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newStageName, setNewStageName] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingDeptId, setEditingDeptId] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [stagesRes, deptsRes] = await Promise.all([
        api.get('/stages'),
        api.get('/departments')
      ]);
      setStages(stagesRes.data);
      setDepartments(deptsRes.data);
      if (deptsRes.data.length > 0) {
        setSelectedDeptId(deptsRes.data[0]._id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newStageName.trim() || !selectedDeptId) return;
    setError('');
    try {
      await api.post('/stages', {
        name: newStageName,
        departmentId: selectedDeptId
      });
      setNewStageName('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim() || !editingDeptId) return;
    setError('');
    try {
      await api.put(`/stages/${id}`, {
        name: editingName,
        departmentId: editingDeptId
      });
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete production stage '${name}'?`)) return;
    setError('');
    try {
      await api.delete(`/stages/${id}`);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReorder = async (index, direction) => {
    const updated = [...stages];
    const temp = updated[index];
    updated[index] = updated[index + direction];
    updated[index + direction] = temp;
    setStages(updated);

    try {
      await api.put('/stages/reorder', {
        stageIds: updated.map((s) => s._id)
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
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">Production Workflow Stages</h1>
            <p className="text-xs text-muted">Define the sequential stages through which orders move from start to finish</p>
          </div>

          {error && (
            <div className="p-3.5 bg-danger/10 border border-danger/30 text-danger rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          {/* Create Stage Form */}
          <div className="glass-panel p-5 rounded-2xl border border-line">
            <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <input
                type="text"
                value={newStageName}
                onChange={(e) => setNewStageName(e.target.value)}
                placeholder="New Stage Name (e.g. Quality Inspection)"
                className="bg-surface border border-line rounded-xl px-4 py-2.5 text-ink placeholder-muted focus:outline-none focus:border-brand"
              />

              <select
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
                className="bg-surface border border-line rounded-xl px-3 py-2.5 text-ink focus:outline-none focus:border-brand"
              >
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    Assign to: {d.name}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="px-4 py-2.5 bg-brand hover:bg-brand/90 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 shadow-lg shadow-brand/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add Stage</span>
              </button>
            </form>
          </div>

          {/* Stage List */}
          <div className="glass-panel p-6 rounded-3xl border border-line space-y-3">
            <h2 className="text-sm font-bold text-ink flex items-center space-x-2">
              <GitCommit className="w-4 h-4 text-brand" />
              <span>Production Stage Sequence ({stages.length})</span>
            </h2>

            {loading ? (
              <div className="py-8 text-center text-muted text-xs animate-pulse">Loading stages...</div>
            ) : stages.length === 0 ? (
              <p className="text-xs text-muted text-center py-4">No stages defined yet.</p>
            ) : (
              <div className="space-y-2">
                {stages.map((stg, idx) => (
                  <div key={stg._id} className="flex items-center justify-between bg-surface p-3 rounded-xl border border-line text-xs">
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
                          disabled={idx === stages.length - 1}
                          className="text-muted hover:text-ink disabled:opacity-20"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono font-bold text-brand text-xs">Stage #{idx + 1}</span>

                      {editingId === stg._id ? (
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            className="bg-canvas border border-brand rounded-lg px-2.5 py-1 text-xs text-ink"
                          />
                          <select
                            value={editingDeptId}
                            onChange={(e) => setEditingDeptId(e.target.value)}
                            className="bg-canvas border border-brand rounded-lg px-2 py-1 text-xs text-ink"
                          >
                            {departments.map((d) => (
                              <option key={d._id} value={d._id}>
                                {d.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <div>
                          <span className="font-semibold text-ink">{stg.name}</span>
                          <span className="ml-2 text-[10px] bg-subtle text-muted px-2 py-0.5 rounded">
                            {stg.departmentId?.name || 'Department'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {editingId === stg._id ? (
                        <button
                          onClick={() => handleUpdate(stg._id)}
                          className="p-1.5 bg-success text-ink rounded-lg hover:bg-success"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingId(stg._id);
                            setEditingName(stg.name);
                            setEditingDeptId(stg.departmentId?._id || stg.departmentId);
                          }}
                          className="p-1.5 text-muted hover:text-brand hover:bg-subtle rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(stg._id, stg.name)}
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

export default StageManagement;
