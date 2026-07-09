// pages/api/notices/index.js
// ============================================================
// API Route: /api/notices
// Methods: GET (list all), POST (create new)
// ============================================================

import {
  getAllNotices,
  createNotice,
  validateNoticeInput,
} from '../../../lib/noticeService';

export default async function handler(req, res) {
  try {
    switch (req.method) {
      // ----------------------------------------------------------
      // GET /api/notices — Return all notices
      // ----------------------------------------------------------
      case 'GET': {
        const notices = await getAllNotices();
        return res.status(200).json({ success: true, data: notices });
      }

      // ----------------------------------------------------------
      // POST /api/notices — Create a new notice
      // ----------------------------------------------------------
      case 'POST': {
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

        const notice = await createNotice({
          title,
          body,
          category,
          priority,
          publishDate,
        });

        return res.status(201).json({ success: true, data: notice });
      }

      // ----------------------------------------------------------
      // Method not allowed
      // ----------------------------------------------------------
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).json({
          success: false,
          message: `Method ${req.method} Not Allowed`,
        });
    }
  } catch (error) {
    console.error('[/api/notices]', error);
    return res
      .status(500)
      .json({ success: false, message: 'Internal Server Error' });
  }
}
