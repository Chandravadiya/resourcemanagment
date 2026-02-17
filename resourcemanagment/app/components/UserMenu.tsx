'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    router.push('/login');
  };

  const handleAddAccount = () => {
    setOpen(false);
    router.push('/register');
  };

  return (
    <div className="position-relative" ref={containerRef}>
      <button
        type="button"
        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center shadow-sm border-0"
        style={{ width: 36, height: 36 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <span className="small fw-semibold">RA</span>
      </button>

      {open && (
        <div
          className="user-menu position-absolute end-0 mt-2 small"
          style={{ minWidth: 220, zIndex: 1050 }}
        >
          <div className="user-menu-header">
            <div className="fw-semibold">Account</div>
            <div className="text-muted">Admin</div>
          </div>

          <button
            type="button"
            onClick={handleAddAccount}
            className="user-menu-item"
          >
            <i className="bi bi-person-plus me-2 text-primary"></i>
            <span>Add new account</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="user-menu-item text-danger"
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            <span>Log out</span>
          </button>
        </div>
      )}
    </div>
  );
}
