// pages/notices/new.js
// ============================================================
// Create Notice Page
// Submits form data to POST /api/notices.
// ============================================================

import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import NoticeForm from '../../components/NoticeForm';

export default function NewNoticePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  async function handleSubmit(formData) {
    setApiError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok) {
        const msg =
          json.errors?.join(' ') || json.message || 'Failed to create notice.';
        setApiError(msg);
        return;
      }

      // Navigate back to listing on success
      router.push('/?created=1');
    } catch (err) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head>
        <title>Create Notice — Notice Board</title>
        <meta name="description" content="Post a new notice to the board." />
      </Head>

      <div className="page-wrapper">
        <header className="page-header">
          <div className="header-inner">
            <div className="header-brand">
              <span className="brand-icon" aria-hidden="true">📋</span>
              <div>
                <h1 className="brand-title">Notice Board</h1>
                <p className="brand-sub">Your central hub for announcements</p>
              </div>
            </div>
            <Link href="/" className="btn btn-secondary">
              ← Back
            </Link>
          </div>
        </header>

        <main className="main-content">
          <div className="form-page-container">
            <div className="form-page-header">
              <span className="form-page-icon" aria-hidden="true">➕</span>
              <div>
                <h2 className="form-page-title">Create New Notice</h2>
                <p className="form-page-sub">
                  Fill in the details below to publish a new notice.
                </p>
              </div>
            </div>

            {apiError && (
              <div className="alert alert-error" role="alert">
                {apiError}
              </div>
            )}

            <NoticeForm
              onSubmit={handleSubmit}
              submitLabel="Create Notice"
              isSubmitting={isSubmitting}
            />
          </div>
        </main>

        <footer className="page-footer">
          <p>Notice Board &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </>
  );
}
