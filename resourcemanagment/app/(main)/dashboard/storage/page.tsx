'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Shelf {
  shelf_id: number;
  shelf_number: number;
  description: string | null;
  capacity: number | null;
}

interface Cupboard {
  cupboard_id: number;
  cupboard_name: string | null;
  total_shelves: number | null;
  resources: {
    resource_name: string | null;
    buildings: {
      building_name: string | null;
    } | null;
    floor_number: number | null;
  } | null;
  shelves: Shelf[];
}

export default function StoragePage() {
  const [cupboards, setCupboards] = useState<Cupboard[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCupboards = async () => {
    try {
      const response = await fetch('/api/cupboards');
      if (response.ok) {
        const data = await response.json();
        setCupboards(data);
      }
    } catch (error) {
      console.error('Error fetching cupboards:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCupboards();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this cupboard and all its contents?')) {
      try {
        await fetch(`/api/cupboards/${id}`, { method: 'DELETE' });
        fetchCupboards();
      } catch (error) {
        console.error('Error deleting cupboard:', error);
      }
    }
  };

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
          <h2 className="fw-bold mb-1">Inventory Control</h2>
          <p className="text-muted small mb-0">Visual overview of cupboards, shelves, and capacity.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Link
            href="/dashboard/storage/new"
            className="btn btn-primary btn-sm rounded-pill shadow-sm"
          >
            <i className="bi bi-plus-lg me-1"></i>Add Cupboard
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12">
          <div className="row g-4">
            {cupboards.length === 0 ? (
              <div className="col-12 text-center py-5">
                <p className="text-muted">No cupboards found. Add one to get started.</p>
              </div>
            ) : (
              cupboards.map((cupboard) => (
                <div className="col-md-6 col-lg-4" key={cupboard.cupboard_id}>
                  <div className="card border-0 shadow-sm h-100 overflow-hidden">
                    <div className="card-header bg-primary text-white py-3 d-flex justify-content-between align-items-center">
                      <div>
                        <h5 className="mb-0">{cupboard.cupboard_name}</h5>
                        <small className="opacity-75">
                          {cupboard.resources?.resource_name} • {cupboard.resources?.buildings?.building_name}
                        </small>
                      </div>
                      <button
                        className="btn btn-sm btn-outline-light border-0"
                        onClick={() => handleDelete(cupboard.cupboard_id)}
                        title="Delete Cupboard"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                    <div className="card-body">
                      <p className="small text-muted mb-3">Total Shelves: {cupboard.shelves.length}</p>
                      <ul className="list-group list-group-flush small">
                        {cupboard.shelves.map((shelf) => (
                          <li
                            key={shelf.shelf_id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                          >
                            <span>
                              <strong>Shelf {shelf.shelf_number}:</strong> {shelf.description || 'No description'}
                            </span>
                            <span className="badge bg-secondary-subtle text-secondary">
                              Cap: {shelf.capacity || '-'}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
