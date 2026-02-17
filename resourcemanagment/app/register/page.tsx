'use client';

import { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Static demo: after "register" send user to login screen
    router.push('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card p-4 p-md-5">
        <h2 className="fw-bold mb-3 text-center">Create an account</h2>
        <p className="text-muted small text-center mb-4">
          This is a static demo form. Submitted data is not stored.
        </p>
        <form onSubmit={handleSubmit} className="mb-3">
          <div className="mb-3">
            <label className="form-label small fw-semibold">Full name</label>
            <input type="text" className="form-control" placeholder="Jane Doe" required />
          </div>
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
            <label className="form-label small fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Choose a secure password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-2">
            Register
          </button>
        </form>
        <p className="small text-center mb-0">
          Already have an account?{' '}
          <Link href="/login" className="text-primary text-decoration-none">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
