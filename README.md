# MiniMind v2 - Clean & Simple

A minimal productivity app with no auth, no encryption, no PWA - just the working essentials.

## What's Included

✅ Landing page
✅ Dashboard with Tasks, Boards, Notes
✅ Settings, Notifications, Archive modals
✅ PostgreSQL database in Docker
✅ Simple API routes with no authentication

## What's Removed

❌ No authentication system
❌ No encryption
❌ No PWA features
❌ No Drizzle ORM (using simple `pg` queries)

## Getting Started

1. **Start the database:**
   ```bash
   docker-compose up -d
   ```

2. **Start the dev server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   http://localhost:3000

## Database

- **Type:** PostgreSQL 16
- **Connection:** `postgresql://minimind:minimind123@localhost:5432/minimind`
- **Tables:** tasks, boards, notes

## Project Structure

```
minimind-v2/
├── app/
│   ├── api/          # API routes (tasks, boards, notes)
│   ├── dashboard/    # Dashboard page
│   ├── page.tsx      # Landing page
│   └── layout.tsx    # Root layout
├── components/
│   ├── dashboard/    # Dashboard components
│   ├── modals/       # Settings, notifications, archive
│   └── ui/           # Reusable UI components
├── lib/
│   └── db/           # Database connection and SQL init
├── public/           # Static assets (logos, icons)
└── docker-compose.yml
```

## API Routes

All routes are open (no authentication):

- **GET/POST** `/api/tasks` - Manage tasks
- **GET/POST** `/api/boards` - Manage boards
- **GET/POST** `/api/notes` - Manage notes

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **PostgreSQL** (via Docker)
- **pg** (PostgreSQL driver)
