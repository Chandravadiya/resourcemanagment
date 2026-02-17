export default function Home() {
  return (
    <div className="container-fluid py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-6">
          <h1 className="display-5 fw-bold mb-3 text-dark">Resource Management System</h1>
          <p className="lead text-muted mb-4">
            Keep track of rooms, equipment, bookings, and maintenance with a clean, modern dashboard
            powered by Bootstrap.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <a href="/dashboard" className="btn btn-primary btn-lg shadow-sm px-4 rounded-pill">
              Go to Dashboard
            </a>
            <button className="btn btn-outline-secondary btn-lg px-4 rounded-pill" type="button">
              View Reports
            </button>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-0 shadow-lg overflow-hidden">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="fw-bold mb-1">Today&apos;s Snapshot</h5>
                  <p className="text-muted small mb-0">A quick overview of how your resources are used.</p>
                </div>
                <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                  Live Preview
                </span>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <div className="stat-card p-3 d-flex align-items-center">
                    <div className="stat-icon bg-primary bg-opacity-10 text-primary me-3">
                      <i className="bi bi-building"></i>
                    </div>
                    <div>
                      <div className="fw-semibold">48 Resources</div>
                      <small className="text-muted">Rooms &amp; equipment</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stat-card p-3 d-flex align-items-center">
                    <div className="stat-icon bg-success bg-opacity-10 text-success me-3">
                      <i className="bi bi-calendar-check"></i>
                    </div>
                    <div>
                      <div className="fw-semibold">24 Bookings</div>
                      <small className="text-muted">In progress</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="position-relative rounded-4 overflow-hidden" style={{ minHeight: 140 }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 400 160"
                  preserveAspectRatio="none"
                  className="w-100 h-100"
                >
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#b74b4b" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#eab0b0" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#f9d5d5" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="160" fill="#fff5f5" />
                  <path
                    d="M0 120 C 60 90, 120 130, 180 110 C 240 90, 300 130, 360 100 L 400 90 L 400 160 L 0 160 Z"
                    fill="url(#grad)"
                  />
                  <circle cx="60" cy="70" r="5" fill="#b74b4b" />
                  <circle cx="150" cy="95" r="5" fill="#eab0b0" />
                  <circle cx="240" cy="80" r="5" fill="#f9d5d5" />
                  <circle cx="330" cy="105" r="5" fill="#eab0b0" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
