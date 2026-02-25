'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import s from './UserManagement.module.css';
import Toggle from '@/components/Toggle';

export default function UsersPage() {
    const { users, addUser, updateUser, deleteUser } = useAuth();
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', role: 'Inspector', status: 'active' });
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const openAdd = () => {
        setEditingUser(null);
        setFormData({ name: '', email: '', role: 'Inspector', status: 'active' });
        setShowModal(true);
    };

    const openEdit = (user) => {
        setEditingUser(user);
        setFormData({ name: user.name, email: user.email, role: user.role, status: user.status });
        setShowModal(true);
    };

    const handleSave = () => {
        if (!formData.name || !formData.email) return;
        if (editingUser) {
            updateUser(editingUser.id, formData);
        } else {
            addUser(formData);
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        deleteUser(id);
        setDeleteConfirm(null);
    };

    const roleColors = {
        'Senior Inspector': '#5856D6',
        'Inspector': '#007AFF',
        'Surveyor': '#FF9500',
        'Admin': '#FF3B30',
        'Administrator': '#FF3B30',
    };

    return (
        <>
            <div className={s.topBar}>
                <div>
                    <h2 className="section-header" style={{ marginBottom: '4px' }}>User Management</h2>
                    <p style={{ fontSize: '14px', color: 'var(--secondary)' }}>{users.length} users registered</p>
                </div>
                <button className={s.addBtn} onClick={openAdd}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 3v12M3 9h12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Add User
                </button>
            </div>

            {/* Desktop Table */}
            <div className={s.tableWrap}>
                <table className={s.table}>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th style={{ width: '120px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <div className={s.userCell}>
                                        <div className={s.avatar} style={{ background: `linear-gradient(135deg, ${roleColors[user.role] || '#007AFF'}, #5856D6)` }}>
                                            {user.initials}
                                        </div>
                                        <span className={s.userName}>{user.name}</span>
                                    </div>
                                </td>
                                <td className={s.emailCell}>{user.email}</td>
                                <td>
                                    <span className={s.roleBadge} style={{ background: `${roleColors[user.role] || '#007AFF'}14`, color: roleColors[user.role] || '#007AFF' }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>
                                    <span className={`${s.statusDot} ${user.status === 'active' ? s.active : s.inactive}`}></span>
                                    {user.status === 'active' ? 'Active' : 'Inactive'}
                                </td>
                                <td>
                                    <div className={s.actions}>
                                        <button className={s.actionBtn} onClick={() => openEdit(user)} title="Edit">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M11.5 2.5l2 2M2 14l1-4L11.5 1.5l2 2L5 12l-4 1z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                        <button className={`${s.actionBtn} ${s.deleteBtn}`} onClick={() => setDeleteConfirm(user.id)} title="Delete">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M3 4h10M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1M5 4v8a1 1 0 001 1h4a1 1 0 001-1V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className={s.mobileCards}>
                {users.map(user => (
                    <div key={user.id} className={s.mobileCard}>
                        <div className={s.mobileCardTop}>
                            <div className={s.avatar} style={{ background: `linear-gradient(135deg, ${roleColors[user.role] || '#007AFF'}, #5856D6)` }}>
                                {user.initials}
                            </div>
                            <div className={s.mobileCardInfo}>
                                <div className={s.userName}>{user.name}</div>
                                <div className={s.mobileEmail}>{user.email}</div>
                            </div>
                            <span className={`${s.statusDot} ${user.status === 'active' ? s.active : s.inactive}`}></span>
                        </div>
                        <div className={s.mobileCardBottom}>
                            <span className={s.roleBadge} style={{ background: `${roleColors[user.role] || '#007AFF'}14`, color: roleColors[user.role] || '#007AFF' }}>
                                {user.role}
                            </span>
                            <div className={s.actions}>
                                <button className={s.actionBtn} onClick={() => openEdit(user)}>Edit</button>
                                <button className={`${s.actionBtn} ${s.deleteBtn}`} onClick={() => setDeleteConfirm(user.id)}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className={s.overlay} onClick={() => setShowModal(false)}>
                    <div className={s.modal} onClick={e => e.stopPropagation()}>
                        <div className={s.modalHeader}>
                            <h3 className={s.modalTitle}>{editingUser ? 'Edit User' : 'Add New User'}</h3>
                            <button className={s.closeBtn} onClick={() => setShowModal(false)}>✕</button>
                        </div>

                        <div className={s.modalBody}>
                            <label className="form-label">Full Name</label>
                            <input
                                className="form-input"
                                type="text"
                                placeholder="e.g. Jane Smith"
                                value={formData.name}
                                onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                            />

                            <label className="form-label">Email Address</label>
                            <input
                                className="form-input"
                                type="email"
                                placeholder="e.g. jane@uqms.gov"
                                value={formData.email}
                                onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                            />

                            <label className="form-label">Role</label>
                            <select
                                className="form-input"
                                value={formData.role}
                                onChange={e => setFormData(p => ({ ...p, role: e.target.value }))}
                            >
                                <option>Inspector</option>
                                <option>Senior Inspector</option>
                                <option>Surveyor</option>
                                <option>Admin</option>
                            </select>

                            <div style={{ marginTop: '4px' }}>
                                <Toggle
                                    label="Account Active"
                                    checked={formData.status === 'active'}
                                    onChange={on => setFormData(p => ({ ...p, status: on ? 'active' : 'inactive' }))}
                                />
                            </div>
                        </div>

                        <div className={s.modalFooter}>
                            <button className="btn-secondary" style={{ width: '100%', minWidth: 0 }} onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn-primary" style={{ width: '100%', minWidth: 0, marginBottom: 0 }} onClick={handleSave}>
                                {editingUser ? 'Save Changes' : 'Add User'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {deleteConfirm && (
                <div className={s.overlay} onClick={() => setDeleteConfirm(null)}>
                    <div className={s.modal} onClick={e => e.stopPropagation()} style={{ maxWidth: '360px' }}>
                        <div className={s.modalBody} style={{ textAlign: 'center', padding: '28px 24px' }}>
                            <div style={{ fontSize: '40px', marginBottom: '12px' }}>⚠️</div>
                            <h3 className={s.modalTitle} style={{ marginBottom: '8px' }}>Delete User?</h3>
                            <p style={{ fontSize: '14px', color: 'var(--secondary)' }}>This action cannot be undone.</p>
                        </div>
                        <div className={s.modalFooter}>
                            <button className="btn-secondary" style={{ width: '100%', minWidth: 0 }} onClick={() => setDeleteConfirm(null)}>Cancel</button>
                            <button className="btn-primary" style={{ width: '100%', minWidth: 0, marginBottom: 0, background: 'var(--red)' }} onClick={() => handleDelete(deleteConfirm)}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
