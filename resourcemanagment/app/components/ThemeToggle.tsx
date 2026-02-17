'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isLightTheme, setIsLightTheme] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const body = document.body;
    setIsLightTheme(body.classList.contains('light-theme'));
  }, []);

  const toggleTheme = () => {
    const body = document.body;
    body.classList.toggle('light-theme');
    setIsLightTheme(body.classList.contains('light-theme'));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-outline-secondary rounded-circle border-0 d-flex align-items-center justify-content-center theme-toggle"
      aria-label="Toggle theme"
    >
      {isLightTheme ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 4.5a1 1 0 0 1 1 1V7a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1zm0 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.5-3a1 1 0 0 1 1 1V13a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zm-13 0a1 1 0 0 1 1 1V13a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zm9.9-4.4a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4zm-9.8 9.8a1 1 0 0 1 1.4 0l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4zm9.8 1.4a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0zm-9.8-9.8a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20 13.5A8.5 8.5 0 0 1 10.5 4c.3 0 .6.02.9.05A1 1 0 0 1 12 5.5 6.5 6.5 0 0 0 18.5 12a1 1 0 0 1 1.45.86c.03.29.05.59.05.89z" />
          <path d="M12 21a7.5 7.5 0 0 1-7.48-7.94 1 1 0 0 1 1.7-.64A5.5 5.5 0 0 0 13.58 19.8a1 1 0 0 1-.58 1.13A7.5 7.5 0 0 1 12 21z" />
        </svg>
      )}
    </button>
  );
}
