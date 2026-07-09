// lib/db.js
// ============================================================
// IN-MEMORY MOCK DATA STORE
//
// This module simulates a database using a plain array.
// It is intentionally kept isolated so you can replace it
// with a real Prisma/Supabase client in lib/noticeService.js
// without touching any page or API route code.
//
// TO SWITCH TO PRISMA:
//   1. Run: npx prisma migrate dev --name init
//   2. Create lib/prismaClient.js:
//        import { PrismaClient } from '@prisma/client';
//        const prisma = global.prisma ?? new PrismaClient();
//        if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
//        export default prisma;
//   3. Update lib/noticeService.js to import prisma and use
//      prisma.notice.findMany(), prisma.notice.create(), etc.
// ============================================================

import { randomUUID } from 'crypto';

/** Seed data so the app isn't empty on first load. */
const seed = [
  {
    id: randomUUID(),
    title: 'End-Semester Examination Schedule',
    body: 'The end-semester examinations will commence from 15th August. All students must carry their hall tickets. Report 30 minutes before the scheduled time.',
    category: 'Exam',
    priority: 'Urgent',
    publishDate: new Date('2026-07-01').toISOString(),
    createdAt: new Date('2026-06-28').toISOString(),
    updatedAt: new Date('2026-06-28').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Annual Cultural Fest — Euphoria 2026',
    body: 'The much-awaited annual cultural fest Euphoria 2026 will be held on 20th–22nd July. Registrations for events are now open on the student portal.',
    category: 'Event',
    priority: 'Normal',
    publishDate: new Date('2026-07-05').toISOString(),
    createdAt: new Date('2026-07-04').toISOString(),
    updatedAt: new Date('2026-07-04').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Library Timing Change',
    body: 'From next week, the central library will remain open from 8 AM to 10 PM on all weekdays. Saturday and Sunday timings remain unchanged.',
    category: 'General',
    priority: 'Normal',
    publishDate: new Date('2026-07-07').toISOString(),
    createdAt: new Date('2026-07-06').toISOString(),
    updatedAt: new Date('2026-07-06').toISOString(),
  },
];

/**
 * In-memory store. Stored on the Node.js global object in development
 * to survive hot-module reloads. In production, a fresh array is used
 * per process (replace with a real DB for persistence).
 */
if (!global._noticeStore) {
  global._noticeStore = [...seed];
}

const store = global._noticeStore;

// ---- CRUD helpers used by noticeService.js ----

export function dbFindAll() {
  return [...store].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

export function dbFindById(id) {
  return store.find((n) => n.id === id) ?? null;
}

export function dbCreate(data) {
  const now = new Date().toISOString();
  const notice = {
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  store.push(notice);
  return notice;
}

export function dbUpdate(id, data) {
  const idx = store.findIndex((n) => n.id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...data, updatedAt: new Date().toISOString() };
  return store[idx];
}

export function dbDelete(id) {
  const idx = store.findIndex((n) => n.id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}
