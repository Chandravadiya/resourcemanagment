'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Resource {
    resource_id: number;
    resource_name: string;
}

interface ShelfEntry {
    shelf_number: number;
    description: string;
    capacity: string;
}

export default function NewCupboardPage() {
    const router = useRouter();
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        cupboard_name: '',
        resource_id: '',
        total_shelves: '',
    });

    const [shelves, setShelves] = useState<ShelfEntry[]>([
        { shelf_number: 1, description: '', capacity: '' },
    ]);

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const response = await fetch('/api/resources');
                if (response.ok) {
                    setResources(await response.json());
                }
            } catch (error) {
                console.error('Error fetching resources:', error);
            }
        };
        fetchResources();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleShelfChange = (index: number, field: keyof ShelfEntry, value: string | number) => {
        setShelves((prev) =>
            prev.map((shelf, i) =>
                i === index ? { ...shelf, [field]: value } : shelf
            )
        );
    };

    const addShelf = () => {
        setShelves((prev) => [
            ...prev,
            { shelf_number: prev.length + 1, description: '', capacity: '' },
        ]);
    };

    const removeShelf = (index: number) => {
        if (shelves.length > 1) {
            setShelves((prev) => prev.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/cupboards', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    total_shelves: shelves.length,
                    shelves: shelves.map(s => ({
                        shelf_number: s.shelf_number,
                        capacity: s.capacity ? parseInt(s.capacity) : 0,
                        description: s.description
                    }))
                })
            });

            if (response.ok) {
                router.push('/dashboard/storage');
            } else {
                alert('Failed to create cupboard');
            }
        } catch (error) {
            console.error('Error creating cupboard:', error);
            alert('An error occurred');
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
                                <Link href="/dashboard/storage" className="text-decoration-none">Storage</Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">Add Cupboard</li>
                        </ol>
                    </nav>
                    <h2 className="fw-bold mb-1">Add New Cupboard</h2>
                    <p className="text-muted small mb-0">Register a new cupboard and configure its shelves.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    <div className="col-lg-8">
                        {/* Cupboard Details */}
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-white py-3">
                                <h5 className="mb-0 fw-bold">
                                    <i className="bi bi-box-seam me-2 text-primary"></i>Cupboard Information
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="cupboard_name" className="form-label fw-semibold">Cupboard Name <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            id="cupboard_name"
                                            name="cupboard_name"
                                            className="form-control"
                                            placeholder="e.g., Equipment Storage A"
                                            value={formData.cupboard_name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="resource_id" className="form-label fw-semibold">Location (Resource) <span className="text-danger">*</span></label>
                                        <select
                                            id="resource_id"
                                            name="resource_id"
                                            className="form-select"
                                            value={formData.resource_id}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select resource...</option>
                                            {resources.map((res) => (
                                                <option key={res.resource_id} value={res.resource_id}>
                                                    {res.resource_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shelves Configuration */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                                <h5 className="mb-0 fw-bold">
                                    <i className="bi bi-layers me-2 text-primary"></i>Shelf Configuration
                                </h5>
                                <button
                                    type="button"
                                    onClick={addShelf}
                                    className="btn btn-outline-primary btn-sm rounded-pill"
                                >
                                    <i className="bi bi-plus-lg me-1"></i>Add Shelf
                                </button>
                            </div>
                            <div className="card-body">
                                {shelves.map((shelf, index) => (
                                    <div key={index} className="row g-3 mb-3 pb-3 border-bottom">
                                        <div className="col-md-2">
                                            <label className="form-label fw-semibold small">Shelf #</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={shelf.shelf_number}
                                                onChange={(e) => handleShelfChange(index, 'shelf_number', parseInt(e.target.value) || 0)}
                                                min="1"
                                                readOnly
                                            />
                                        </div>
                                        <div className="col-md-5">
                                            <label className="form-label fw-semibold small">Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="e.g., Laptops"
                                                value={shelf.description}
                                                onChange={(e) => handleShelfChange(index, 'description', e.target.value)}
                                            />
                                        </div>
                                        <div className="col-md-3">
                                            <label className="form-label fw-semibold small">Capacity</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Qty"
                                                value={shelf.capacity}
                                                onChange={(e) => handleShelfChange(index, 'capacity', e.target.value)}
                                                min="1"
                                            />
                                        </div>
                                        <div className="col-md-2 d-flex align-items-end">
                                            <button
                                                type="button"
                                                onClick={() => removeShelf(index)}
                                                className="btn btn-outline-danger btn-sm w-100"
                                                disabled={shelves.length === 1}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4">
                            <button type="submit" className="btn btn-primary rounded-pill px-4 me-2" disabled={loading}>
                                {loading ? 'Creating...' : 'Create Cupboard'}
                            </button>
                            <Link href="/dashboard/storage" className="btn btn-outline-secondary rounded-pill px-4">
                                Cancel
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm bg-info-subtle">
                            <div className="card-body">
                                <h6 className="fw-bold text-info mb-3">
                                    <i className="bi bi-lightbulb me-2"></i>Tips
                                </h6>
                                <p className="small mb-0">
                                    Each shelf can be tracked individually. Assign clear descriptions to help with inventory audits later.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
