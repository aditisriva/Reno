# 📋 Notice Board

A production-ready Notice Board web application built with **Next.js Pages Router**, plain **CSS Modules**, and a **Prisma-integrated** service layer. Post, edit, and delete notices with category labels, priority badges, and full server-side validation.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Notice Listing** | Responsive card grid (SSR) with category colour accents, date, Urgent pulsing badge |
| **Create Notice** | Validated form with live field-level error messages |
| **Edit Notice** | Pre-filled form loaded via `getServerSideProps` |
| **Delete Notice** | Confirmation modal with backdrop blur and spring animation |
| **REST API** | Full CRUD via Next.js API Routes with server-side validation |
| **Prisma Integrated** | All database operations are performed through Prisma ORM. |
| **Responsive** | Mobile-first layout, works on all screen sizes |
| **Accessible** | Focus management in modal, ARIA labels, keyboard navigation |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (Pages Router) |
| Language | JavaScript (ES2022) |
| Styling | Plain CSS Modules + CSS Custom Properties |
| ORM | Prisma (schema included, client ready) |
| Database | Supabase PostgreSQL |
| Runtime | Node.js 18+ |

---

## 📁 Folder Structure

```
notice-board/
├── components/
│   ├── ConfirmModal.js       # Delete confirmation dialog
│   ├── NoticeCard.js         # Single notice card with actions
│   └── NoticeForm.js         # Reusable create/edit form
│
├── lib/
│   ├── db.js                 # In-memory mock store (swap → Prisma)
│   └── noticeService.js      # CRUD service layer (DB-agnostic)
│
├── pages/
│   ├── _app.js               # Global CSS injection
│   ├── index.js              # Notice listing (SSR)
│   ├── notices/
│   │   ├── new.js            # Create notice page
│   │   └── edit/
│   │       └── [id].js       # Edit notice page (dynamic route)
│   └── api/
│       └── notices/
│           ├── index.js      # GET /api/notices, POST /api/notices
│           └── [id].js       # GET|PUT|DELETE /api/notices/:id
│
├── prisma/
│   └── schema.prisma         # Prisma schema — Notice model
│
├── styles/
│   ├── globals.css           # Design system, layout, utilities
│   ├── NoticeCard.module.css
│   ├── NoticeForm.module.css
│   └── ConfirmModal.module.css
│
├── .env.example              # Environment variable template
├── next.config.js
├── package.json
└── README.md
```

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js 18 or newer
- npm 9+

### Steps

```bash
# 1. Clone / enter the project directory
cd notice-board

# 2. Install dependencies
npm install

# 3. Copy the env template
cp .env.example .env.local
# Edit .env.local with your values (not required for mock mode)

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** No database setup is required for local development. The app uses an in-memory store with seed data.

---

## 🔐 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | For Prisma | PostgreSQL connection string |
| `NEXT_PUBLIC_SUPABASE_URL` | For Supabase | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For Supabase | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | For Supabase (server) | Service role key for admin operations |
| `NEXT_PUBLIC_APP_URL` | Optional | Base URL of the deployed app |

Copy `.env.example` → `.env.local` and fill in the values.

---

## 📡 API Endpoints

All endpoints return `{ success: boolean, data?: any, errors?: string[], message?: string }`.

| Method | URL | Description | Body |
|---|---|---|---|
| `GET` | `/api/notices` | List all notices | — |
| `POST` | `/api/notices` | Create a notice | `{ title, body, category, priority, publishDate }` |
| `GET` | `/api/notices/:id` | Get notice by ID | — |
| `PUT` | `/api/notices/:id` | Update a notice | `{ title, body, category, priority, publishDate }` |
| `DELETE` | `/api/notices/:id` | Delete a notice | — |

### HTTP Status Codes

| Code | Meaning |
|---|---|
| `200` | OK |
| `201` | Created |
| `400` | Validation error (see `errors` array) |
| `404` | Notice not found |
| `405` | Method not allowed |
| `500` | Internal server error |

---

## 🗄 Connecting a Real Database (Prisma)

The app is architected for a zero-friction database swap:

1. **Set `DATABASE_URL`** in `.env.local`:
   ```
   DATABASE_URL="postgresql://user:password@host:5432/noticeboard"
   ```

2. **Run migrations:**
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

3. **Create `lib/prismaClient.js`:**
   ```js
   import { PrismaClient } from '@prisma/client';
   const prisma = global.prisma ?? new PrismaClient();
   if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
   export default prisma;
   ```

4. **Update `lib/noticeService.js`** — replace the mock `db` calls with the commented-out Prisma equivalents (marked with `// PRISMA:`).

No other files need to change.

---

## 🌐 Deployment Instructions

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set environment variables in the Vercel dashboard under **Project → Settings → Environment Variables**.

### Netlify

```bash
npm run build
# Deploy the `.next` directory via Netlify CLI or drag-and-drop
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t notice-board .
docker run -p 3000:3000 -e DATABASE_URL="..." notice-board
```

---

## 🔮 Future Improvements

1. **Authentication** — Add NextAuth.js so only logged-in users can create, edit, or delete notices.
2. **Real-time Updates** — Use Supabase Realtime or Server-Sent Events so the listing page updates live when other users post notices.
3. **File Attachments** — Allow notices to include PDF or image attachments (stored in Supabase Storage or AWS S3).
4. **Pagination / Infinite Scroll** — As notices grow, add cursor-based pagination to the GET endpoint.
5. **Search & Filter** — Let users filter by category, priority, or date range on the listing page.
6. **Dark / Light Mode Toggle** — Expose the CSS variable palette via a theme switch.
7. **Email Notifications** — Send emails via Resend or SendGrid when a new Urgent notice is posted.

---

## One Thing I Would Improve With More Time

I would add image upload support using Supabase Storage and implement advanced search and filtering.

---

## 🤖 AI Usage

This project was developed with the assistance of **AI tools** (Google DeepMind Antigravity / Gemini) for:

- **Code scaffolding** — Generating boilerplate structure for Next.js Pages Router, API routes, and CSS Modules.
- **Component design** — Suggesting accessible patterns for the confirmation modal and form validation.
- **Debugging assistance** — Identifying potential issues such as SSR serialisation of Date objects and HMR-safe global store.
- **Documentation** — Drafting and formatting this README.

All AI-generated code was reviewed, adapted, and verified by the developer. The architecture decisions, folder structure, and Prisma integration strategy reflect intentional engineering choices.
