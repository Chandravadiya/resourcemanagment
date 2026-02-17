'use client';

import { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Static demo: pretend auth succeeded and go to dashboard
    router.push('/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-card login-panel p-4 p-md-5">
        <div className="row g-4 align-items-center">
          {/* Brand / illustration side */}
          <div className="col-md-5 d-none d-md-block border-end">
            <div className="auth-illustration p-3 mb-4">
              <span className="badge bg-primary-subtle text-primary mb-2">RMS Digital</span>
              <h3 className="fw-bold mb-2">Welcome back</h3>
              <p className="text-muted small mb-3">
                Manage resources, bookings, storage, and maintenance from a single modern
                dashboard.
              </p>
              {/* Simple dashboard cartoon using cards */}
              <div className="row g-2">
                <div className="col-6">
                  <div className="card border-0 shadow-sm mb-2">
                    <div className="card-body py-2 px-3">
                      <div className="small text-muted">Bookings</div>
                      <div className="fw-semibold">24</div>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="card border-0 shadow-sm mb-2">
                    <div className="card-body py-2 px-3">
                      <div className="small text-muted">Resources</div>
                      <div className="fw-semibold">48</div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body py-2 px-3 d-flex align-items-center">
                      <i className="bi bi-graph-up-arrow text-danger me-2"></i>
                      <span className="small text-muted">Utilization trending up</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ul className="list-unstyled small mb-4">
              <li className="d-flex align-items-center mb-2">
                <i className="bi bi-calendar-check me-2 text-success"></i>
                Live booking overview
              </li>
              <li className="d-flex align-items-center mb-2">
                <i className="bi bi-box-seam me-2 text-primary"></i>
                Smart inventory &amp; storage tracking
              </li>
              <li className="d-flex align-items-center mb-2">
                <i className="bi bi-tools me-2 text-warning"></i>
                Maintenance alerts in one place
              </li>
            </ul>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge bg-light text-muted">
                <i className="bi bi-people-fill me-1 text-primary"></i> 48 active resources
              </span>
              <span className="badge bg-light text-muted">
                <i className="bi bi-graph-up-arrow me-1 text-danger"></i> Utilization snapshot
              </span>
            </div>
          </div>

          {/* Form side */}
          <div className="col-12 col-md-7">
            <h2 className="fw-bold mb-3 text-center text-md-start">Sign in to RMS Digital</h2>
            <p className="text-muted small mb-4 text-center text-md-start">
              Use any email and password to continue. This demo uses static data only.
            </p>
            <form onSubmit={handleSubmit} className="mb-3">
              <div className="mb-3">
                <label className="form-label small fw-semibold">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label small fw-semibold mb-0">Password</label>
                  <a href="#" className="small text-decoration-none text-muted">
                    Forgot?
                  </a>
                </div>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 mt-2">
                Sign in
              </button>
            </form>
            <p className="small text-center mb-0">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-primary text-decoration-none">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
