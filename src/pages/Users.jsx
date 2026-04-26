import React, { useEffect, useState } from 'react';
import API   from '../api/client';
import Badge from '../components/Badge';
import { useAuth } from '../context/AuthContext';

const ROLE_COLOR   = { admin:'red', manager:'amber', responder:'blue', viewer:'purple' };
const STATUS_COLOR = { active:'green', pending:'amber', inactive:'red' };

export default function Users() {
  const { user: me } = useAuth();
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [form,    setForm]    = useState({ show:false, name:'', email:'', password:'', role:'viewer' });

  const load = () => API.get('/users').then(r => setUsers(r.data))
    .catch(() => setError('Failed to load users'))
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Remove this user?')) return;
    API.delete(`/users/${id}`).then(load).catch(e => alert(e.response?.data?.error || 'Delete failed'));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post('/users', { name:form.name, email:form.email, password:form.password, role:form.role });
      setForm({ show:false, name:'', email:'', password:'', role:'viewer' });
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add user');
    }
  };

  const handleStatus = (id, status) =>
    API.patch(`/users/${id}`, { status }).then(load);

  if (me?.role !== 'admin') return (
    <div className="error-box" style={{ marginTop:20 }}>🔒 Admin access required to view this page.</div>
  );

  return (
    <>
      <div className="section-title">User Management</div>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
        <div style={{ fontSize:12, color:'#64748b' }}>{users.length} users · 4 roles</div>
        <button className="btn btn-primary" onClick={() => setForm(f => ({ ...f, show:!f.show }))}>
          {form.show ? '✕ Cancel' : '+ Add User'}
        </button>
      </div>

      {/* Add User Form */}
      {form.show && (
        <div className="card" style={{ marginBottom:16 }}>
          <div className="card-header"><div className="card-title">New User</div></div>
          <form onSubmit={handleAdd} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:12 }}>
            <div className="form-field" style={{ margin:0 }}>
              <label className="form-label">Full Name</label>
              <input className="form-input" required value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="John Doe" />
            </div>
            <div className="form-field" style={{ margin:0 }}>
              <label className="form-label">Email</label>
              <input className="form-input" type="email" required value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="user@example.com" />
            </div>
            <div className="form-field" style={{ margin:0 }}>
              <label className="form-label">Password</label>
              <input className="form-input" type="password" required value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" />
            </div>
            <div className="form-field" style={{ margin:0 }}>
              <label className="form-label">Role</label>
              <select className="form-input" value={form.role} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="responder">Responder</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
            <div style={{ display:'flex', alignItems:'flex-end' }}>
              <button type="submit" className="btn btn-primary" style={{ width:'100%' }}>Add User</button>
            </div>
          </form>
        </div>
      )}

      {error && <div className="error-box">{error}</div>}

      <div className="card">
        {loading
          ? <div className="loader"><div className="spinner" /></div>
          : <table className="user-table">
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Role</th>
                  <th>Status</th><th>Last Active</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td><div className="table-name">{u.name}</div></td>
                    <td>{u.email}</td>
                    <td><Badge color={ROLE_COLOR[u.role] || 'blue'}>{u.role.charAt(0).toUpperCase()+u.role.slice(1)}</Badge></td>
                    <td>
                      <Badge color={STATUS_COLOR[u.status] || 'blue'}>
                        {u.status.charAt(0).toUpperCase()+u.status.slice(1)}
                      </Badge>
                    </td>
                    <td>{u.last_active || '—'}</td>
                    <td>
                      <button
                        className="btn"
                        style={{ marginRight:4, fontSize:11, padding:'3px 8px' }}
                        onClick={() => handleStatus(u.id, u.status==='active'?'inactive':'active')}
                        disabled={u.id === me?.id}
                      >
                        {u.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{ fontSize:11, padding:'3px 8px' }}
                        onClick={() => handleDelete(u.id)}
                        disabled={u.id === me?.id}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        }
      </div>
    </>
  );
}
