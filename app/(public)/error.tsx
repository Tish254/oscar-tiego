'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page error:', error);
  }, [error]);

  return (
    <div className="error-container">
      <section className="section" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 className="section__title">Something went wrong</h2>
        <p style={{ marginTop: '1rem', marginBottom: '2rem', color: '#666' }}>
          We apologize for the inconvenience. Please try refreshing the page.
        </p>
        <button
          onClick={reset}
          className="btn"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </section>
    </div>
  );
}
