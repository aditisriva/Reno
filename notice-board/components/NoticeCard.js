// components/NoticeCard.js
// ============================================================
// Displays a single notice as a styled card.
// Props:
//   notice   — the notice object
//   onDelete — callback(id) triggered when Delete is confirmed
// ============================================================

import { useRouter } from 'next/router';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';
import styles from '../styles/NoticeCard.module.css';

const CATEGORY_COLORS = {
  Exam: '#ef4444',
  Event: '#8b5cf6',
  General: '#0ea5e9',
};

export default function NoticeCard({ notice, onDelete }) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const categoryColor =
    CATEGORY_COLORS[notice.category] || CATEGORY_COLORS.General;

  const formattedDate = notice.publishDate
    ? new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(notice.publishDate))
    : '—';

  const handleDeleteConfirm = async () => {
    setShowModal(false);
    if (onDelete) onDelete(notice.id);
  };

  return (
    <>
      <article className={styles.card}>
        {/* Top bar: category color accent */}
        <span
          className={styles.categoryAccent}
          style={{ backgroundColor: categoryColor }}
        />

        <div className={styles.header}>
          <div className={styles.meta}>
            <span
              className={styles.categoryBadge}
              style={{
                backgroundColor: categoryColor + '22',
                color: categoryColor,
                border: `1px solid ${categoryColor}44`,
              }}
            >
              {notice.category}
            </span>

            {notice.priority === 'Urgent' && (
              <span className={styles.urgentBadge}>🔴 Urgent</span>
            )}
          </div>

          <time className={styles.date} dateTime={notice.publishDate}>
            {formattedDate}
          </time>
        </div>

        <h2 className={styles.title}>{notice.title}</h2>
        <p className={styles.body}>{notice.body}</p>

        <div className={styles.actions}>
          <button
            className={`${styles.btn} ${styles.editBtn}`}
            onClick={() => router.push(`/notices/edit/${notice.id}`)}
            aria-label={`Edit notice: ${notice.title}`}
          >
            ✏️ Edit
          </button>
          <button
            className={`${styles.btn} ${styles.deleteBtn}`}
            onClick={() => setShowModal(true)}
            aria-label={`Delete notice: ${notice.title}`}
          >
            🗑️ Delete
          </button>
        </div>
      </article>

      {showModal && (
        <ConfirmModal
          title="Delete Notice"
          message={`Are you sure you want to delete "${notice.title}"? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
}
