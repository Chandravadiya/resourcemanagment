import { prisma } from '@/app/lib/prisma';
import Link from 'next/link';

async function getStats() {
    const [
        usersCount,
        resourcesCount,
        bookingsCount,
        maintenanceCount,
        pendingApprovals,
        activeBookings
    ] = await Promise.all([
        prisma.users.count(),
        prisma.resources.count(),
        prisma.bookings.count(),
        prisma.maintenance.count({
            where: { status: { not: 'Completed' } }
        }),
        prisma.bookings.count({
            where: { status: 'Pending' }
        }),
        prisma.bookings.count({
            where: {
                status: 'Approved',
                end_datetime: { gte: new Date() }
            }
        })
    ]);

    return {
        usersCount,
        resourcesCount,
        bookingsCount,
        maintenanceCount,
        pendingApprovals,
        activeBookings
    };
}

export default async function DashboardPage() {
    const stats = await getStats();

    return (
        <div className="container-fluid py-4">
            <div className="mb-4">
                <h2 className="fw-bold mb-1">Dashboard Overview</h2>
                <p className="text-muted small">Welcome to the Resource Management System.</p>
            </div>

            <div className="row g-3 mb-4">
                {/* Stats Cards */}
                <div className="col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-2">
                                <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: 48, height: 48 }}>
                                    <i className="bi bi-people fs-4"></i>
                                </div>
                                <div>
                                    <h6 className="card-title text-muted mb-0 small text-uppercase fw-bold">Total Users</h6>
                                    <h3 className="mb-0 fw-bold">{stats.usersCount}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-2">
                                <div className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center me-3" style={{ width: 48, height: 48 }}>
                                    <i className="bi bi-box-seam fs-4"></i>
                                </div>
                                <div>
                                    <h6 className="card-title text-muted mb-0 small text-uppercase fw-bold">Resources</h6>
                                    <h3 className="mb-0 fw-bold">{stats.resourcesCount}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-2">
                                <div className="rounded-circle bg-danger bg-opacity-10 text-danger d-flex align-items-center justify-content-center me-3" style={{ width: 48, height: 48 }}>
                                    <i className="bi bi-calendar-check fs-4"></i>
                                </div>
                                <div>
                                    <h6 className="card-title text-muted mb-0 small text-uppercase fw-bold">Active Bookings</h6>
                                    <h3 className="mb-0 fw-bold">{stats.activeBookings}</h3>
                                </div>
                            </div>
                            <div className="small text-muted mt-2">
                                <span className="text-danger fw-semibold">{stats.pendingApprovals}</span> pending approval
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-2">
                                <div className="rounded-circle bg-warning bg-opacity-10 text-warning d-flex align-items-center justify-content-center me-3" style={{ width: 48, height: 48 }}>
                                    <i className="bi bi-tools fs-4"></i>
                                </div>
                                <div>
                                    <h6 className="card-title text-muted mb-0 small text-uppercase fw-bold">Maintenance</h6>
                                    <h3 className="mb-0 fw-bold">{stats.maintenanceCount}</h3>
                                </div>
                            </div>
                            <div className="small text-muted mt-2">
                                Active tickets
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 fw-bold">Quick Actions</h6>
                        </div>
                        <div className="card-body">
                            <div className="d-grid gap-2">
                                <Link href="/dashboard/bookings/new" className="btn btn-primary d-flex align-items-center justify-content-center gap-2">
                                    <i className="bi bi-plus-circle"></i> New Booking
                                </Link>
                                <Link href="/dashboard/maintenance/new" className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2">
                                    <i className="bi bi-tools"></i> Report Issue
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white py-3">
                            <h6 className="mb-0 fw-bold">System Status</h6>
                        </div>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                <span>Database Connection: <span className="text-success fw-bold">Active</span></span>
                            </div>
                            <div className="d-flex align-items-center">
                                <i className="bi bi-shield-check text-primary me-2"></i>
                                <span>System Health: <span className="text-primary fw-bold">Good</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
