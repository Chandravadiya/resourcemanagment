'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface User {
    user_id: number;
    name: string;
    email: string;
}

interface Resource {
    resource_id: number;
    resource_name: string;
}

export default function NewBookingPage() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        resource_id: '',
        user_id: '',
        date: '',
        startTime: '',
        endTime: '',
    });

    useEffect(() => {
        // Fetch users and resources for dropdowns
        const fetchData = async () => {
            try {
                const [usersRes, resourcesRes] = await Promise.all([
                    fetch('/api/users'),
                    fetch('/api/resources')
                ]);

                if (usersRes.ok) setUsers(await usersRes.json());
                if (resourcesRes.ok) setResources(await resourcesRes.json());
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Combine date and time for ISO strings
            const startDateTime = new Date(`${formData.date}T${formData.startTime}`).toISOString();
            const endDateTime = new Date(`${formData.date}T${formData.endTime}`).toISOString();

            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    resource_id: formData.resource_id,
                    user_id: formData.user_id,
                    start_datetime: startDateTime,
                    end_datetime: endDateTime,
                    status: 'Pending'
                })
            });

            if (response.ok) {
                router.push('/dashboard/bookings/create');
            } else {
                alert('Failed to submit booking request.');
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                <div>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb mb-1">
                            <li className="breadcrumb-item">
                                <Link href="/dashboard" className="text-decoration-none">Dashboard</Link>
                            </li>
                            <li className="breadcrumb-item">
                                <Link href="/dashboard/bookings/create" className="text-decoration-none">Bookings</Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">New Booking</li>
                        </ol>
                    </nav>
                    <h2 className="fw-bold mb-1">Create New Booking</h2>
                    <p className="text-muted small mb-0">Fill in the details below to request a resource booking.</p>
                </div>
                <div className="d-flex gap-2">
                    <Link href="/dashboard/bookings/create" className="btn btn-outline-secondary btn-sm rounded-pill">
                        <i className="bi bi-arrow-left me-1"></i>Back to Bookings
                    </Link>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    {/* Resource Selection Card */}
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-white py-3">
                                <h5 className="mb-0 fw-bold">
                                    <i className="bi bi-building me-2 text-primary"></i>Booking Details
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="user_id" className="form-label fw-semibold">Requester (User) <span className="text-danger">*</span></label>
                                        <select
                                            id="user_id"
                                            name="user_id"
                                            className="form-select"
                                            value={formData.user_id}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select user...</option>
                                            {users.map((user) => (
                                                <option key={user.user_id} value={user.user_id}>
                                                    {user.name} ({user.email})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="resource_id" className="form-label fw-semibold">Resource <span className="text-danger">*</span></label>
                                        <select
                                            id="resource_id"
                                            name="resource_id"
                                            className="form-select"
                                            value={formData.resource_id}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select resource...</option>
                                            {resources.map((resource) => (
                                                <option key={resource.resource_id} value={resource.resource_id}>
                                                    {resource.resource_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Date & Time Card */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-header bg-white py-3">
                                <h5 className="mb-0 fw-bold">
                                    <i className="bi bi-calendar-event me-2 text-primary"></i>Date & Time
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <label htmlFor="date" className="form-label fw-semibold">Date <span className="text-danger">*</span></label>
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            className="form-control"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label htmlFor="startTime" className="form-label fw-semibold">Start Time <span className="text-danger">*</span></label>
                                        <input
                                            type="time"
                                            id="startTime"
                                            name="startTime"
                                            className="form-control"
                                            value={formData.startTime}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label htmlFor="endTime" className="form-label fw-semibold">End Time <span className="text-danger">*</span></label>
                                        <input
                                            type="time"
                                            id="endTime"
                                            name="endTime"
                                            className="form-control"
                                            value={formData.endTime}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Submit Section */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-body">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2 rounded-pill mb-2"
                                    disabled={loading}
                                >
                                    {loading ? 'Submitting...' : 'Submit Booking Request'}
                                </button>
                                <Link href="/dashboard/bookings/create" className="btn btn-outline-secondary w-100 py-2 rounded-pill">
                                    Cancel
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Quick Info Sidebar */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm bg-primary-subtle">
                            <div className="card-body">
                                <h6 className="fw-bold text-primary mb-3">
                                    <i className="bi bi-info-circle me-2"></i>Booking Guidelines
                                </h6>
                                <ul className="small mb-0 ps-3">
                                    <li className="mb-2">Bookings should be made at least 24 hours in advance.</li>
                                    <li className="mb-2">Ensure the selected resource is available for the desired time slot.</li>
                                    <li className="mb-2">Pending bookings require admin approval.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
