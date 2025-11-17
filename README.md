# BLKSHP OS - Frontend MVP

Minimal Next.js frontend for internal company validation.

## Purpose

This is a **proof-of-concept** for internal demo only. NOT a customer-ready product.

**Goal:** Demonstrate core value proposition to company leadership for adoption decision.

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup

Create `.env.local`:

```env
NEXT_PUBLIC_FRAPPE_API_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Tech Stack

- Next.js 14 (App Router)
- NextAuth.js v5 (Authentication)
- TypeScript
- Tailwind CSS
- Frappe Backend APIs (30 endpoints ready)

## Project Structure

```
frontend/
├── app/
│   ├── dashboard/         # Dashboard page
│   ├── products/          # Products module (coming soon)
│   ├── inventory/         # Inventory module (coming soon)
│   ├── reports/           # Reports module (coming soon)
│   ├── login/             # Login page
│   └── api/auth/          # NextAuth API routes
├── components/
│   └── layout/            # Layout components (Sidebar, TopBar)
├── lib/
│   └── frappe-client.ts   # Frappe API client
├── types/
│   └── next-auth.d.ts     # NextAuth type extensions
├── auth.ts                # NextAuth configuration
└── middleware.ts          # Route protection
```

## Frappe API Client

See `lib/frappe-client.ts` for API integration:

```typescript
import { frappeClient } from '@/lib/frappe-client';

// Login
await frappeClient.login('user@example.com', 'password');

// Get products
const products = await frappeClient.getProducts();

// Get inventory
const balances = await frappeClient.getInventoryBalances();
```

## Features Implemented

✅ **Authentication (BLK-MVP-03)**
- NextAuth.js v5 with Frappe credentials provider
- Login/logout functionality
- Protected routes with middleware
- Session management with JWT tokens

✅ **Navigation Shell (BLK-MVP-04)**
- Sidebar navigation with active state highlighting
- Top bar with user info and sign out
- Responsive layout component
- Main dashboard with stats and quick actions

✅ **Products Module (BLK-MVP-06, 07, 08)**
- Products list with search and category filtering
- Product detail view with full information
- Create/Edit product forms with validation
- Integration with Frappe API (CRUD operations)
- Real-time data fetching and error handling

✅ **Inventory Module (BLK-MVP-09)**
- Inventory balance view with search and department filtering
- Summary cards showing total items, quantity, and value
- Real-time inventory levels across departments
- Integration with Frappe API

✅ **Pages**
- Login page with error handling
- Dashboard with user profile and quick links
- Products list, detail, create, and edit pages
- Inventory balance view
- Reports page (placeholder)

## MVP Timeline (2-3 Months)

**Week 1-2:** ✅ Project setup, Auth, Navigation
**Week 2-3:** ✅ Products Module (List, Detail, Forms)
**Week 3:** ✅ Inventory Module (Balance View)
**Week 4-8:** Polish, Testing, Internal Demo Prep
**Week 9-12:** Company presentation and decision

## Decision Point

**End of Month 2-3:** Company decides YES/NO
- ✅ YES → Phase 2 (FastAPI platform)
- ❌ NO → Continue with Frappe Desk

## Documentation

- Strategy: `../apps/blkshp_os/docs/DEVELOPMENT-STRATEGY-MVP-TO-PLATFORM.md`
- Timeline: `../apps/blkshp_os/docs/PROJECT-TIMELINE.md`
- Issues: `../apps/blkshp_os/docs/LINEAR-MVP-ISSUES.md`

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/EricIrby/thepass-frontend)

**Environment Variables Required:**
- `NEXT_PUBLIC_FRAPPE_API_URL` - Your Frappe backend URL
- `NEXTAUTH_URL` - Your deployment URL
- `NEXTAUTH_SECRET` - Random secret (generate with `openssl rand -base64 32`)

**Manual Deployment:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Then deploy to production
vercel --prod
```

---

**Status:** 100% Complete ✅ (13/13 MVP issues done)
**Timeline:** Week 3 of 12 - Ahead of schedule!

## Current Capabilities

The MVP can now:
- ✅ Authenticate users with Frappe credentials
- ✅ Browse and search products
- ✅ View detailed product information
- ✅ Create and edit products
- ✅ View inventory balances by department
- ✅ Search and filter inventory items
- ✅ Display real-time data from Frappe backend
