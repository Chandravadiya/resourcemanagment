'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type BookingStatus = 'Pending' | 'Approved' | 'Rejected';

interface Resource {
  resource_name: string | null;
  buildings: {
    building_name: string | null;
  } | null;
  floor_number: number | null;
}

interface User {
  name: string | null;
  email: string | null;
}

interface Booking {
  booking_id: number;
  resource_id: number | null;
  user_id: number | null;
  start_datetime: string | null;
  end_datetime: string | null;
  status: string | null;
  resources: Resource | null;
  users_bookings_user_idTousers: User | null;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id: number, status: BookingStatus) => {
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        await fetchBookings(); // Refresh the list
      } else {
        console.error('Failed to update status');
      }
    } catch (error) {
      console.error('Error updating booking status:', error);
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return '??';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return { date: 'N/A', time: 'N/A' };
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  const getTimeRange = (start: string | null, end: string | null) => {
    const s = formatDateTime(start);
    const e = formatDateTime(end);
    return `${s.time} - ${e.time}`;
  };

  // Filter bookings
  const filteredBookings = bookings.filter((booking) => {
    const matchesStatus = statusFilter === 'All Statuses' || booking.status === statusFilter;
    const matchesSearch = !searchTerm ||
      booking.resources?.resource_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.users_bookings_user_idTousers?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.booking_id.toString().includes(searchTerm);

    return matchesStatus && matchesSearch;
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
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h3 className="fw-bold mb-1">Resource Bookings</h3>
          <p className="text-muted small mb-0">Track, approve, and manage booking requests in one place.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <div className="input-group input-group-sm shadow-sm" style={{ maxWidth: 260 }}>
            <span className="input-group-text bg-white border-end-0"><i className="bi bi-search"></i></span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search bookings"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="form-select form-select-sm shadow-sm"
            style={{ maxWidth: 160 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
          <Link
            href="/dashboard/bookings/new"
            className="btn btn-primary btn-sm rounded-pill"
          >
            <i className="bi bi-plus-lg me-1"></i>New Booking
          </Link>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="ps-4">Booking ID</th>
                  <th>Resource</th>
                  <th>Requested By</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th className="text-end pe-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-5 text-muted">
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr key={booking.booking_id}>
                      <td className="ps-4 fw-semibold">#{booking.booking_id}</td>
                      <td>
                        <div className="d-flex flex-column">
                          <span className="fw-semibold">{booking.resources?.resource_name || 'Unknown Resource'}</span>
                          <small className="text-muted">
                            {booking.resources?.buildings?.building_name || 'Building N/A'} • Floor {booking.resources?.floor_number ?? 'N/A'}
                          </small>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div
                            className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center me-2"
                            style={{ width: 30, height: 30 }}
                          >
                            <span className="small">{getInitials(booking.users_bookings_user_idTousers?.name || null)}</span>
                          </div>
                          <div>
                            <div>{booking.users_bookings_user_idTousers?.name || 'Unknown User'}</div>
                            <small className="text-muted">{booking.users_bookings_user_idTousers?.email || 'No Email'}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex flex-column">
                          <span>{formatDateTime(booking.start_datetime).date}</span>
                          <small className="text-muted">
                            {getTimeRange(booking.start_datetime, booking.end_datetime)}
                          </small>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`badge rounded-pill px-3 d-inline-flex align-items-center ${booking.status === 'Approved'
                            ? 'bg-success-subtle text-success'
                            : booking.status === 'Rejected'
                              ? 'bg-danger-subtle text-danger'
                              : 'bg-warning-subtle text-warning'
                            }`}
                        >
                          <i
                            className={`bi me-1 ${booking.status === 'Approved'
                              ? 'bi-check-circle'
                              : booking.status === 'Rejected'
                                ? 'bi-x-circle'
                                : 'bi-hourglass-split'
                              }`}
                          ></i>
                          {booking.status || 'Pending'}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            type="button"
                            onClick={() => updateStatus(booking.booking_id, 'Approved')}
                            className="btn btn-success-subtle border-0 text-success d-flex align-items-center"
                            disabled={booking.status === 'Approved'}
                          >
                            <i className="bi bi-check2 me-1"></i>Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(booking.booking_id, 'Rejected')}
                            className="btn btn-danger-subtle border-0 text-danger d-flex align-items-center"
                            disabled={booking.status === 'Rejected'}
                          >
                            <i className="bi bi-x-lg me-1"></i>Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
