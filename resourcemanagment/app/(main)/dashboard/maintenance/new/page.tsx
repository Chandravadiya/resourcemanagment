'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Resource {
    resource_id: number;
    resource_name: string | null;
    building_id: number | null;
    floor_number: number | null;
}

export default function NewWorkOrderPage() {
    const router = useRouter();
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        resource_id: '',
        maintenance_type: '',
        scheduled_date: '',
        status: 'Planned',
        notes: '',
    });

    useEffect(() => {
        // Fetch resources for dropdown
        const fetchResources = async () => {
            try {
                const response = await fetch('/api/resources');
                const data = await response.json();
                setResources(data);
            } catch (error) {
                console.error('Error fetching resources:', error);
            }
        };
        fetchResources();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/maintenance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                router.push('/dashboard/maintenance');
            } else {
                alert('Failed to create work order. Please try again.');
            }
        } catch (error) {
            console.error('Error creating work order:', error);
            alert('Failed to create work order. Please try again.');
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
                                <Link href="/dashboard/maintenance" className="text-decoration-none">Maintenance</Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">New Work Order</li>
                        </ol>
                    </nav>
                    <h2 className="fw-bold mb-1">Create Work Order</h2>
                    <p className="text-muted small mb-0">Schedule a new maintenance task or report an issue for a resource.</p>
                </div>
                <div className="d-flex gap-2">
                    <Link href="/dashboard/maintenance" className="btn btn-outline-secondary btn-sm rounded-pill">
                        <i className="bi bi-arrow-left me-1"></i>Back to Maintenance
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
                                    <i className="bi bi-building me-2 text-danger"></i>Resource Information
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-12">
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
                                                    {resource.resource_name || `Resource #${resource.resource_id}`}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Maintenance Details Card */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-header bg-white py-3">
                                <h5 className="mb-0 fw-bold">
                                    <i className="bi bi-tools me-2 text-danger"></i>Maintenance Details
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="maintenance_type" className="form-label fw-semibold">Maintenance Type <span className="text-danger">*</span></label>
                                        <select
                                            id="maintenance_type"
                                            name="maintenance_type"
                                            className="form-select"
                                            value={formData.maintenance_type}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select type...</option>
                                            <option value="Cleaning">Cleaning</option>
                                            <option value="Repair">Repair</option>
                                            <option value="Inspection">Inspection</option>
                                            <option value="Replacement">Replacement</option>
                                            <option value="Preventive">Preventive Maintenance</option>
                                            <option value="Emergency">Emergency Service</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="status" className="form-label fw-semibold">Status</label>
                                        <select
                                            id="status"
                                            name="status"
                                            className="form-select"
                                            value={formData.status}
                                            onChange={handleChange}
                                        >
                                            <option value="Planned">Planned</option>
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="On Hold">On Hold</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="scheduled_date" className="form-label fw-semibold">Scheduled Date <span className="text-danger">*</span></label>
                                        <input
                                            type="date"
                                            id="scheduled_date"
                                            name="scheduled_date"
                                            className="form-control"
                                            value={formData.scheduled_date}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="notes" className="form-label fw-semibold">Technician Notes</label>
                                        <textarea
                                            id="notes"
                                            name="notes"
                                            className="form-control"
                                            rows={3}
                                            placeholder="Any special instructions or notes for the technician..."
                                            value={formData.notes}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="col-lg-4">
                        {/* Priority Guide Card */}
                        <div className="card border-0 shadow-sm bg-danger-subtle">
                            <div className="card-body">
                                <h6 className="fw-bold text-danger mb-3">
                                    <i className="bi bi-exclamation-triangle me-2"></i>Priority Guidelines
                                </h6>
                                <ul className="small mb-0 ps-3">
                                    <li className="mb-2"><strong>Emergency:</strong> Safety hazards, system failures affecting operations.</li>
                                    <li className="mb-2"><strong>Repair:</strong> Equipment malfunctions, urgent repairs needed.</li>
                                    <li className="mb-2"><strong>Preventive:</strong> Scheduled maintenance, minor repairs.</li>
                                    <li><strong>Cleaning:</strong> Regular cleaning, non-urgent improvements.</li>
                                </ul>
                            </div>
                        </div>

                        {/* Submit Section */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-body">
                                <button
                                    type="submit"
                                    className="btn btn-danger w-100 py-2 rounded-pill mb-2"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check-lg me-2"></i>Create Work Order
                                        </>
                                    )}
                                </button>
                                <Link href="/dashboard/maintenance" className="btn btn-outline-secondary w-100 py-2 rounded-pill">
                                    <i className="bi bi-x-lg me-2"></i>Cancel
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
