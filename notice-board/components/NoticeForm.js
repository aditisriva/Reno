// components/NoticeForm.js
// ============================================================
// Reusable notice form used by both Create and Edit pages.
//
// Props:
//   initialData  — pre-filled values (for edit mode), optional
//   onSubmit     — async callback(formData) from parent page
//   submitLabel  — button label string (e.g. "Create Notice")
//   isSubmitting — boolean, disables submit during API call
// ============================================================

import { useState, useEffect } from 'react';
import styles from '../styles/NoticeForm.module.css';

const DEFAULT_FORM = {
  title: '',
  body: '',
  category: 'General',
  priority: 'Normal',
  publishDate: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
};

export default function NoticeForm({
  initialData,
  onSubmit,
  submitLabel = 'Submit',
  isSubmitting = false,
}) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // When editing, pre-fill the form once initialData is available
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title ?? '',
        body: initialData.body ?? '',
        category: initialData.category ?? 'General',
        priority: initialData.priority ?? 'Normal',
        publishDate: initialData.publishDate
          ? new Date(initialData.publishDate).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10),
      });
    }
  }, [initialData]);

  // ---- Validation ----
  function validate(values) {
    const errs = {};
    if (!values.title.trim()) errs.title = 'Title is required.';
    if (values.title.trim().length > 150)
      errs.title = 'Title must be 150 characters or fewer.';
    if (!values.body.trim()) errs.body = 'Body is required.';
    if (!values.publishDate) errs.publishDate = 'Publish date is required.';
    else if (isNaN(new Date(values.publishDate).getTime()))
      errs.publishDate = 'Must be a valid date.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Live-validate once a field has been touched
    if (touched[name]) {
      const errs = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(form);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // Mark all fields touched to show errors
    setTouched({ title: true, body: true, publishDate: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    await onSubmit(form);
  }

  const fieldError = (name) =>
    touched[name] && errors[name] ? (
      <span className={styles.errorMsg} role="alert">
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Title <span className={styles.required}>*</span>
        </label>
        <input
          className={`${styles.input} ${
            touched.title && errors.title ? styles.inputError : ''
          }`}
          id="title"
          name="title"
          type="text"
          placeholder="Enter notice title…"
          value={form.title}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={150}
          required
        />
        {fieldError('title')}
      </div>

      {/* Body */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="body">
          Body <span className={styles.required}>*</span>
        </label>
        <textarea
          className={`${styles.textarea} ${
            touched.body && errors.body ? styles.inputError : ''
          }`}
          id="body"
          name="body"
          placeholder="Describe the notice in detail…"
          value={form.body}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={5}
          required
        />
        {fieldError('body')}
      </div>

      {/* Row: Category + Priority */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">
            Category
          </label>
          <select
            className={styles.select}
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="General">General</option>
            <option value="Exam">Exam</option>
            <option value="Event">Event</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="priority">
            Priority
          </label>
          <select
            className={styles.select}
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="Normal">Normal</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      {/* Publish Date */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="publishDate">
          Publish Date <span className={styles.required}>*</span>
        </label>
        <input
          className={`${styles.input} ${
            touched.publishDate && errors.publishDate ? styles.inputError : ''
          }`}
          id="publishDate"
          name="publishDate"
          type="date"
          value={form.publishDate}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        {fieldError('publishDate')}
      </div>

      {/* Submit */}
      <div className={styles.submitRow}>
        <button
          className={styles.submitBtn}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : null}
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
