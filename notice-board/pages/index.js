// pages/index.js
// ============================================================
// Notice Listing Page
// Fetches all notices server-side (SSR) for fast first paint.
// Client-side delete re-fetches the list via API.
// ============================================================

import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import NoticeCard from '../components/NoticeCard';

export default function HomePage({ initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);
  const [deleteError, setDeleteError] = useState('');

  async function handleDelete(id) {
    setDeleteError('');
    try {
      const res = await fetch(`/api/notices/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete notice.');
      // Remove from local state for instant UI feedback
      setNotices((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setDeleteError(err.message || 'Something went wrong. Please try again.');
    }
  }

  return (
    <>
      <Head>
        <title>Notice Board — All Notices</title>
        <meta
          name="description"
          content="Browse all published notices including exams, events, and general announcements."
        />
      </Head>

      <div className="page-wrapper">
        {/* ---- Header ---- */}
        <header className="page-header">
          <div className="header-inner">
            <div className="header-brand">
              <span className="brand-icon" aria-hidden="true">📋</span>
              <div>
                <h1 className="brand-title">Notice Board</h1>
                <p className="brand-sub">Your central hub for announcements</p>
              </div>
            </div>
            <Link href="/notices/new" className="btn btn-primary">
              + New Notice
            </Link>
          </div>
        </header>

        {/* ---- Main ---- */}
        <main className="main-content">
          {deleteError && (
            <div className="alert alert-error" role="alert">
              {deleteError}
            </div>
          )}

          {notices.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">📭</span>
              <h2>No notices yet</h2>
              <p>Be the first to post an announcement.</p>
              <Link href="/notices/new" className="btn btn-primary">
                Create a Notice
              </Link>
            </div>
          ) : (
            <>
              <div className="notices-meta">
                <span className="notice-count">
                  {notices.length} {notices.length === 1 ? 'notice' : 'notices'}
                </span>
              </div>
              <div className="notices-grid">
                {notices.map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    notice={notice}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </>
          )}
        </main>

        <footer className="page-footer">
          <p>Notice Board &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </>
  );
}

// ---- Server-Side Data Fetching ----
// Replace with real Prisma/Supabase calls in noticeService when ready.
export async function getServerSideProps() {
  try {
    // Import directly from service layer (no HTTP round-trip needed on server)
    const { getAllNotices } = await import('../lib/noticeService');
    const notices = await getAllNotices();

    return {
      props: {
        // Serialise dates as strings (Next.js requirement for SSR props)
        initialNotices: JSON.parse(JSON.stringify(notices)),
      },
    };
  } catch (error) {
    console.error('[getServerSideProps] Failed to fetch notices:', error);
    return { props: { initialNotices: [] } };
  }
}
