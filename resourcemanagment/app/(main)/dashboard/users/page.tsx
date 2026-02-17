'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface UserRow {
  user_id: number;
  name: string | null;
  email: string | null;
  role: string | null;
  created_at: string | null;
}

export default function UserManagement() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRow | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Staff',
    password: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        // Update existing user
        const response = await fetch(`/api/users/${editingUser.user_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          await fetchUsers();
          closeModal();
        }
      } else {
        // Create new user
        const response = await fetch('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          await fetchUsers();
          closeModal();
        }
      }
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleEdit = (user: UserRow) => {
    setEditingUser(user);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      role: user.role || 'Staff',
      password: ''
    });
    setShowModal(true);
  };

  const handleDelete = async (userId: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`/api/users/${userId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          await fetchUsers();
        } else {
          const data = await response.json();
          alert(data.error || 'Failed to delete user');
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('An unexpected error occurred while deleting the user.');
      }
    }
  };

  const openAddModal = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'Staff', password: '' });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'Staff', password: '' });
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Filter users based on search and role
  const filteredUsers = users.filter(user => {
    const matchesSearch = !searchTerm ||
      (user.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.email?.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h3 className="fw-bold mb-1">User Directory</h3>
          <p className="text-muted small mb-0">Manage roles, access levels, and active accounts.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <div className="input-group input-group-sm shadow-sm" style={{ maxWidth: 260 }}>
            <span className="input-group-text bg-white border-end-0"><i className="bi bi-search"></i></span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search users"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="form-select form-select-sm shadow-sm"
            style={{ maxWidth: 150 }}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
          </select>
          <button
            type="button"
            onClick={openAddModal}
            className="btn btn-primary btn-sm rounded-pill px-3"
          >
            <i className="bi bi-person-plus me-1"></i>Add New User
          </button>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th className="text-end px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-muted">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.user_id}>
                      <td className="px-4 fw-semibold">{user.name || 'N/A'}</td>
                      <td>{user.email || 'N/A'}</td>
                      <td>
                        <span className={`badge px-3 d-inline-flex align-items-center ${user.role === 'Admin'
                          ? 'bg-danger-subtle text-danger'
                          : 'bg-info-subtle text-info'
                          }`}>
                          <i className="bi bi-shield-lock me-1"></i>
                          {user.role || 'N/A'}
                        </span>
                      </td>
                      <td>{formatDate(user.created_at)}</td>
                      <td className="text-end px-4">
                        <button
                          type="button"
                          onClick={() => handleEdit(user)}
                          className="btn btn-light btn-sm me-2 rounded-circle"
                          title="Edit user"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(user.user_id)}
                          className="btn btn-outline-danger btn-sm rounded-circle"
                          title="Delete user"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg overflow-hidden">
              <div className="modal-header border-0 bg-primary text-white py-4 position-relative">
                <div className="position-relative z-1">
                  <h5 className="modal-title fw-bold fs-4 mb-1">
                    {editingUser ? 'Edit User Profile' : 'Create New Account'}
                  </h5>
                  <p className="mb-0 small opacity-75">
                    {editingUser ? 'Update user details and permissions' : 'Add a new member to the organization'}
                  </p>
                </div>
                {/* Decorative circle */}
                <div className="position-absolute top-0 end-0 p-3 opacity-10">
                  <i className="bi bi-person-badge" style={{ fontSize: '5rem' }}></i>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                  onClick={closeModal}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body p-4">
                  {/* User Avatar Placeholder */}
                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center fs-3 fw-bold me-3 border border-2 border-primary border-opacity-10" style={{ width: 64, height: 64 }}>
                      {formData.name ? formData.name.charAt(0).toUpperCase() : <i className="bi bi-person"></i>}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0 text-dark">{formData.name || 'New User'}</h6>
                      <small className="text-muted">{formData.role} Role</small>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="name" className="form-label fw-semibold text-secondary small text-uppercase">Full Name</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-person text-muted"></i></span>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="form-control border-start-0 ps-0 bg-light"
                          placeholder="e.g. John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12">
                      <label htmlFor="email" className="form-label fw-semibold text-secondary small text-uppercase">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope text-muted"></i></span>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control border-start-0 ps-0 bg-light"
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="role" className="form-label fw-semibold text-secondary small text-uppercase">Role Assignment</label>
                      <select
                        id="role"
                        name="role"
                        className="form-select bg-light"
                        value={formData.role}
                        onChange={handleChange}
                        required
                      >
                        <option value="Staff">Staff Member</option>
                        <option value="Admin">Administrator</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="password" className="form-label fw-semibold text-secondary small text-uppercase">
                        Password {editingUser && <span className="fw-normal text-muted text-lowercase">(optional)</span>}
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-key text-muted"></i></span>
                        <input
                          type="password"
                          id="password"
                          name="password"
                          className="form-control border-start-0 ps-0 bg-light"
                          placeholder={editingUser ? "Unchanged" : "••••••••"}
                          value={formData.password}
                          onChange={handleChange}
                          required={!editingUser}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-top-0 bg-light px-4 py-3">
                  <button type="button" className="btn btn-link text-decoration-none text-muted" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-pill px-4 shadow-sm">
                    <i className="bi bi-check-lg me-2"></i>
                    {editingUser ? 'Save Changes' : 'Create Account'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
