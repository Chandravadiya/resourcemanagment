import { prisma } from '@/app/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function getMaintenanceRecords() {
    return await prisma.maintenance.findMany({
        include: {
            resources: true
        },
        orderBy: { scheduled_date: 'desc' }
    });
}

export default async function MaintenancePage() {
    const maintenanceRecords = await getMaintenanceRecords();

    return (
        <div className="container-fluid py-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                <div>
                    <h3 className="fw-bold mb-1">Maintenance Requests</h3>
                    <p className="text-muted small mb-0">Track and manage equipment repairs and scheduled maintenance.</p>
                </div>
                <Link href="/dashboard/maintenance/new" className="btn btn-primary btn-sm rounded-pill">
                    <i className="bi bi-plus-lg me-1"></i>New Work Order
                </Link>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light text-muted small text-uppercase">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Resource</th>
                                    <th>Type</th>
                                    <th>Scheduled Date</th>
                                    <th>Status</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {maintenanceRecords.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-5 text-muted">
                                            No maintenance records found
                                        </td>
                                    </tr>
                                ) : (
                                    maintenanceRecords.map((record) => (
                                        <tr key={record.maintenance_id}>
                                            <td className="ps-4 fw-semibold">#{record.maintenance_id}</td>
                                            <td>
                                                <div className="fw-semibold">{record.resources?.resource_name || 'Unknown Resource'}</div>
                                            </td>
                                            <td>
                                                <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle rounded-pill">
                                                    {record.maintenance_type}
                                                </span>
                                            </td>
                                            <td>
                                                {record.scheduled_date ? new Date(record.scheduled_date).toLocaleDateString() : 'N/A'}
                                            </td>
                                            <td>
                                                <span className={`badge rounded-pill px-3 ${record.status === 'Completed' ? 'bg-success-subtle text-success' :
                                                        record.status === 'In Progress' ? 'bg-primary-subtle text-primary' :
                                                            record.status === 'Scheduled' ? 'bg-info-subtle text-info' :
                                                                'bg-warning-subtle text-warning'
                                                    }`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                            <td className="text-muted small text-truncate" style={{ maxWidth: '200px' }}>
                                                {record.notes}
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
