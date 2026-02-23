# Khidmateinsaniyat – Charity Webapp

A modern charity and donation platform built with **Next.js 16**, **MongoDB**, **NextAuth**, and **Tailwind CSS**. Supports online payments (Stripe) and manual transfers (JazzCash, EasyPaisa, bank).

## Features

- **Public site**: Home page with scroll animations, campaign listings, single campaign pages, donate flow, about, contact, FAQ
- **Authentication**: NextAuth with credentials, JWT sessions, role-based access (donor/admin)
- **Donor dashboard**: Analytics, donation history, profile/password settings
- **Admin portal**: Users management, donation approval/rejection, campaign CRUD, settings
- **Donations**: Online (Stripe) and manual (JazzCash/EasyPaisa/bank with screenshot upload)
- **Dynamic campaigns**: MongoDB-backed with admin CRUD and public pages
- **UI**: shadcn/ui components, scroll-reveal animations, loading skeletons, page transitions, toast notifications

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Stripe account (for online payments)
- Resend account (for emails)

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and fill in values:
   ```bash
   cp .env.example .env.local
   ```
4. Seed the default admin account:
   ```bash
   npm run seed
   ```
5. Seed initial campaigns:
   ```bash
   node scripts/seed-campaigns.js
   ```
6. Start the dev server:
   ```bash
   npm run dev
   ```
7. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable                   | Description                          |
|----------------------------|--------------------------------------|
| `NEXT_PUBLIC_APP_URL`      | Base URL (e.g. `http://localhost:3000`) |
| `NEXTAUTH_SECRET`          | Auth secret (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL`             | Auth URL (same as app URL)           |
| `MONGODB_URI`              | MongoDB connection string            |
| `STRIPE_SECRET_KEY`        | Stripe secret key (test or live)     |
| `RESEND_API_KEY`           | Resend API key for emails            |
| `CONTACT_EMAIL_TO`         | Email to receive contact form submissions |
| `CONTACT_EMAIL_FROM`       | Sender email for contact form        |
| `ADMIN_EMAIL`              | Default admin email (optional, default: `admin@khidmateinsaniyat.org`) |
| `ADMIN_PASSWORD`           | Default admin password (optional, default: `123456`) |

### Default Admin

- Email: `admin@khidmateinsaniyat.org`
- Password: `123456`
- Override with `ADMIN_EMAIL` and `ADMIN_PASSWORD` env vars

## Project Structure

```
app/
  page.js              # Home page
  about/               # About page
  contact/             # Contact form
  donate/              # Donate page + thank-you
  donations/           # Campaign listing + single campaign
  dashboard/           # Donor dashboard (protected)
  admin/               # Admin portal (protected)
  api/                 # API routes (auth, campaigns, donations, users)
components/
  admin/               # Admin layout components
  auth/                # Auth modal
  dashboard/           # Dashboard layout components
  donations/           # Donation form card
  faq/                 # FAQ section
  home/                # Home page sections
  layout/              # Header, Footer, TopBar, etc.
  providers/           # Session provider
  shared/              # ScrollReveal, etc.
  ui/                  # shadcn UI components
lib/                   # Utilities (auth, db, campaigns, email, etc.)
models/                # Mongoose models (User, Donation, Campaign)
scripts/               # Seed scripts
public/                # Static assets
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: MongoDB + Mongoose
- **Auth**: NextAuth.js v4
- **Payments**: Stripe
- **Email**: Resend
- **UI**: Tailwind CSS v4 + shadcn/ui
- **State**: Zustand
- **Scroll**: Locomotive Scroll (Lenis) on public pages
- **Toasts**: Sonner
