'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { href: '/dashboard/bookings/create', label: 'Bookings', icon: 'bi-calendar-check' },
  { href: '/dashboard/maintenance', label: 'Maintenance', icon: 'bi-tools' },
  { href: '/dashboard/storage', label: 'Storage', icon: 'bi-archive' },
  { href: '/dashboard/reports', label: 'Reports', icon: 'bi-graph-up' },
  { href: '/dashboard/users', label: 'Users', icon: 'bi-people' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar d-flex flex-column px-3 pt-4 text-white">
      <div className="mb-4">
        <span className="fw-semibold d-block">RMS Digital</span>
        <small className="text-white-50">Smart Resource Hub</small>
      </div>

      <ul className="nav flex-column mb-auto mt-2" id="menu">
        {navLinks.map((link) => {
          const isActive =
            pathname === link.href || (link.href !== '/dashboard' && pathname?.startsWith(link.href));

          return (
            <li className="nav-item mb-1" key={link.href}>
              <Link
                href={link.href}
                className={`sidebar-link d-flex align-items-center ${isActive ? 'active' : ''}`}
              >
                <i className={`bi ${link.icon} me-2`}></i>
                <span className="ms-1">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
