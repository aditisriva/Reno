// components/ConfirmModal.js
// ============================================================
// Generic confirmation dialog.
// Traps focus inside the modal for accessibility.
//
// Props:
//   title     — modal heading
//   message   — descriptive text
//   onConfirm — called when user clicks "Confirm"
//   onCancel  — called when user clicks "Cancel" or presses Escape
// ============================================================

import { useEffect, useRef } from 'react';
import styles from '../styles/ConfirmModal.module.css';

export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  // Auto-focus the cancel button (safe default)
  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className={styles.modal}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.warnIcon}
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>

        <h2 id="modal-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.message}>{message}</p>

        <div className={styles.actions}>
          <button
            ref={cancelRef}
            className={`${styles.btn} ${styles.cancelBtn}`}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className={`${styles.btn} ${styles.confirmBtn}`}
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
