import type { Metadata } from 'next';
import Sidebar from '@/app/components/Sidebar';
import ThemeToggle from '@/app/components/ThemeToggle';
import UserMenu from '@/app/components/UserMenu';

export const metadata: Metadata = {
  title: 'Resource Management System',
  description: 'Manage organizational resources efficiently',
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* App header that adapts to theme via CSS variables */}
      <nav className="navbar navbar-expand-lg app-navbar border-bottom shadow-sm sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center gap-2" id="logo">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary"
              style={{ width: 36, height: 36 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="20"
                height="20"
              >
                <rect x="3" y="3" width="8" height="8" rx="2" />
                <rect x="13" y="3" width="8" height="5" rx="2" />
                <rect x="13" y="10" width="8" height="11" rx="2" />
                <rect x="3" y="13" width="8" height="8" rx="2" />
              </svg>
            </span>
            <span className="fw-semibold">RMS Digital</span>
          </a>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small d-none d-sm-inline">Welcome back, Admin</span>
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      </nav>

      <div className="d-flex">
        <Sidebar />
        <main className="main-content flex-grow-1">{children}</main>
      </div>
    </>
  );
}
