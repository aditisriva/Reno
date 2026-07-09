// pages/api/notices/[id].js
// ============================================================
// API Route: /api/notices/:id
// Methods: GET (single), PUT (update), DELETE (remove)
// ============================================================

import {
  getNoticeById,
  updateNotice,
  deleteNotice,
  validateNoticeInput,
} from '../../../lib/noticeService';

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ success: false, message: 'Invalid ID.' });
  }

  try {
    switch (req.method) {
      // ----------------------------------------------------------
      // GET /api/notices/:id — Fetch a single notice
      // ----------------------------------------------------------
      case 'GET': {
        const notice = await getNoticeById(id);
        if (!notice) {
          return res
            .status(404)
            .json({ success: false, message: 'Notice not found.' });
        }
        return res.status(200).json({ success: true, data: notice });
      }

      // ----------------------------------------------------------
      // PUT /api/notices/:id — Update an existing notice
      // ----------------------------------------------------------
      case 'PUT': {
        const { title, body, category, priority, publishDate } = req.body ?? {};

        // Server-side validation
        const { valid, errors } = validateNoticeInput({
          title,
          body,
          category,
          priority,
          publishDate,
        });

        if (!valid) {
          return res.status(400).json({ success: false, errors });
        }

        const updated = await updateNotice(id, {
          title,
          body,
          category,
          priority,
          publishDate,
        });

        if (!updated) {
          return res
            .status(404)
            .json({ success: false, message: 'Notice not found.' });
        }

        return res.status(200).json({ success: true, data: updated });
      }

      // ----------------------------------------------------------
      // DELETE /api/notices/:id — Remove a notice
      // ----------------------------------------------------------
      case 'DELETE': {
        const existing = await getNoticeById(id);
        if (!existing) {
          return res
            .status(404)
            .json({ success: false, message: 'Notice not found.' });
        }

        await deleteNotice(id);
        return res
          .status(200)
          .json({ success: true, message: 'Notice deleted successfully.' });
      }

      // ----------------------------------------------------------
      // Method not allowed
      // ----------------------------------------------------------
      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
        return res.status(405).json({
          success: false,
          message: `Method ${req.method} Not Allowed`,
        });
    }
  } catch (error) {
    console.error(`[/api/notices/${id}]`, error);
    return res
      .status(500)
      .json({ success: false, message: 'Internal Server Error' });
  }
}
