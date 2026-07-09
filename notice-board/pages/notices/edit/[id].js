// pages/notices/edit/[id].js
// ============================================================
// Edit Notice Page
// Loads existing notice data server-side, pre-fills the form,
// and submits changes to PUT /api/notices/:id.
// ============================================================

import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import NoticeForm from '../../../components/NoticeForm';

export default function EditNoticePage({ notice }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  // notice will be null if getServerSideProps returned notFound
  if (!notice) {
    return (
      <div className="page-wrapper">
        <main className="main-content">
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">❓</span>
            <h2>Notice Not Found</h2>
            <p>This notice may have been deleted or never existed.</p>
            <Link href="/" className="btn btn-primary">
              Back to Board
            </Link>
          </div>
        </main>
      </div>
    );
  }

  async function handleSubmit(formData) {
    setApiError('');
    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/notices/${notice.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok) {
        const msg =
          json.errors?.join(' ') || json.message || 'Failed to update notice.';
        setApiError(msg);
        return;
      }

      router.push('/?updated=1');
    } catch (err) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head>
        <title>Edit Notice — Notice Board</title>
        <meta name="description" content={`Editing: ${notice.title}`} />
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
              <span className="form-page-icon" aria-hidden="true">✏️</span>
              <div>
                <h2 className="form-page-title">Edit Notice</h2>
                <p className="form-page-sub">
                  Update the details below and save your changes.
                </p>
              </div>
            </div>

            {apiError && (
              <div className="alert alert-error" role="alert">
                {apiError}
              </div>
            )}

            <NoticeForm
              initialData={notice}
              onSubmit={handleSubmit}
              submitLabel="Save Changes"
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

// ---- Server-Side Data Fetching ----
export async function getServerSideProps({ params }) {
  try {
    const { getNoticeById } = await import('../../../lib/noticeService');
    const notice = await getNoticeById(params.id);

    if (!notice) {
      return { notFound: true };
    }

    return {
      props: {
        notice: JSON.parse(JSON.stringify(notice)),
      },
    };
  } catch (error) {
    console.error('[EditPage getServerSideProps]', error);
    return { notFound: true };
  }
}
