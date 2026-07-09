// lib/noticeService.js
// ============================================================
// NOTICE SERVICE LAYER
//
// All database operations go through this file.
// Currently uses the in-memory mock store (lib/db.js).
//
// TO SWITCH TO PRISMA:
//   Replace the import at the top with:
//     import prisma from './prismaClient';
//   Then rewrite each function body to use Prisma methods.
//   The function signatures remain the same so no API routes
//   or pages need to change.
//
// TO SWITCH TO SUPABASE:
//   Replace with the Supabase JS client, same pattern applies.
// ============================================================

import prisma from './prismaClient';

// ---- Validation ----

const VALID_CATEGORIES = ['Exam', 'Event', 'General'];
const VALID_PRIORITIES = ['Normal', 'Urgent'];

/**
 * Validates notice input data.
 * @param {object} data
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateNoticeInput(data) {
  const errors = [];

  if (!data.title || data.title.trim().length === 0) {
    errors.push('Title is required.');
  }
  if (!data.body || data.body.trim().length === 0) {
    errors.push('Body is required.');
  }
  if (data.category && !VALID_CATEGORIES.includes(data.category)) {
    errors.push(`Category must be one of: ${VALID_CATEGORIES.join(', ')}.`);
  }
  if (data.priority && !VALID_PRIORITIES.includes(data.priority)) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}.`);
  }
  if (data.publishDate) {
    const d = new Date(data.publishDate);
    if (isNaN(d.getTime())) {
      errors.push('Publish date must be a valid date.');
    }
  }

  return { valid: errors.length === 0, errors };
}

// ---- Service functions ----

/**
 * Returns all notices sorted newest-first.
 * @returns {Promise<object[]>}
 */
export async function getAllNotices() {
  return await prisma.notice.findMany({ orderBy: { createdAt: 'desc' } });
}

/**
 * Returns a single notice by ID, or null if not found.
 * @param {string} id
 * @returns {Promise<object|null>}
 */
export async function getNoticeById(id) {
  return await prisma.notice.findUnique({ where: { id } });
}

/**
 * Creates a new notice after sanitising input.
 * @param {object} data
 * @returns {Promise<object>}
 */
export async function createNotice(data) {
  const payload = {
    title: data.title.trim(),
    body: data.body.trim(),
    category: data.category || 'General',
    priority: data.priority || 'Normal',
    publishDate: data.publishDate
      ? new Date(data.publishDate).toISOString()
      : new Date().toISOString(),
  };

  return await prisma.notice.create({ data: payload });
}

/**
 * Updates an existing notice. Returns null if not found.
 * @param {string} id
 * @param {object} data
 * @returns {Promise<object|null>}
 */
export async function updateNotice(id, data) {
  const payload = {
    title: data.title.trim(),
    body: data.body.trim(),
    category: data.category || 'General',
    priority: data.priority || 'Normal',
    publishDate: data.publishDate
      ? new Date(data.publishDate).toISOString()
      : new Date().toISOString(),
  };

  try {
    return await prisma.notice.update({ where: { id }, data: payload });
  } catch (error) {
    return null;
  }
}

/**
 * Deletes a notice by ID. Returns true on success.
 * @param {string} id
 * @returns {Promise<boolean>}
 */
export async function deleteNotice(id) {
  try {
    await prisma.notice.delete({ where: { id } });
    return true;
  } catch (error) {
    return false;
  }
}

