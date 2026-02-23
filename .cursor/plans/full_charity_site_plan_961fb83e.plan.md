---
name: Full Charity Site Plan
overview: Comprehensive plan to complete all pending features (admin donations status, users list, settings), make campaigns fully dynamic with a MongoDB model and admin CRUD, fix all UX issues (broken links, dead buttons, placeholder content), and add design polish with scroll animations, micro-interactions, loading skeletons, and page transitions.
todos:
  - id: phase1a
    content: "Admin: PATCH donation status API + UI buttons in admin donations page"
    status: completed
  - id: phase1b
    content: "Admin: Users list API + page with search and role toggle"
    status: completed
  - id: phase1c
    content: "Admin: Settings page (reuse dashboard settings pattern)"
    status: completed
  - id: phase2a
    content: Campaign model + seed script
    status: completed
  - id: phase2b
    content: Campaign API (CRUD routes)
    status: completed
  - id: phase2c
    content: Admin campaigns CRUD pages (list, create, edit)
    status: completed
  - id: phase2d
    content: Update public pages to fetch campaigns from DB
    status: completed
  - id: phase3
    content: UX fixes batch (broken links, TopBar persistence, 404, success states)
    status: completed
  - id: phase4a
    content: ScrollReveal component + scroll-triggered animations on home sections
    status: completed
  - id: phase4b
    content: Skeleton loader component + apply to async pages
    status: completed
  - id: phase4c
    content: Page transitions (template.js fade-in)
    status: completed
  - id: phase4d
    content: Enhanced hover/focus states across cards, buttons, links, images
    status: completed
  - id: phase4e
    content: Toast notification system (sonner) for form feedback
    status: completed
  - id: phase5
    content: Update docs and README
    status: completed
isProject: false
---

# Full Charity Webapp Completion Plan

---

## Phase 1: Complete Pending Admin Features

### 1A. Admin: Update Donation Status

Add ability for admin to mark manual donations (JazzCash/EasyPaisa/bank) as "completed" or "failed", with optional admin note.

- **API**: Add `PATCH /api/donations/[id]/route.js` — accepts `{ status, adminNote }`, requires admin role
- **Admin Donations page** (`app/admin/donations/page.js`): Add a status dropdown or action buttons (Approve / Reject) per donation row, with a small modal or inline form for admin note
- Uses server action or client-side fetch to PATCH

### 1B. Admin: Users List + Role Management

Build the admin Users page to list all users with search, and allow role editing.

- **API**: Add `GET /api/admin/users/route.js` (list users, optional `?search=` query) and `PATCH /api/admin/users/[id]/route.js` (update role)
- **Admin Users page** (`app/admin/users/page.js`): Table/card list of users (name, email, role, joined date), search input, role toggle (donor/admin) with confirmation
- Uses shadcn Badge for role, Card for layout

### 1C. Admin: Settings Page

Give admin a proper settings page (profile + password, same as donor).

- **Admin Settings page** (`app/admin/settings/page.js`): Reuse the same Tabs + forms pattern from `app/dashboard/settings/page.js`, calling the same server actions (`updateProfile`, `updatePassword`)
- Optionally add a "Donation Accounts" tab to edit JazzCash/EasyPaisa/bank details (store in a `SiteConfig` model or keep as code for now)

---

## Phase 2: Dynamic Campaigns

### 2A. Campaign Model

Create a MongoDB model for campaigns with all the fields needed.

- **New file**: `models/Campaign.js`
- **Fields**: `title`, `description`, `longDescription`, `category` (enum: Education, Food Aid, Emergency, Health, Community), `goal` (Number), `raised` (Number, computed or stored), `image` (String URL), `alt` (String), `isActive` (Boolean, default true), `featured` (Boolean), timestamps
- Index on `isActive` + `createdAt`

### 2B. Campaign API

- **New**: `GET /api/campaigns/route.js` — list active campaigns (public, no auth)
- **New**: `POST /api/campaigns/route.js` — create campaign (admin only)
- **New**: `GET /api/campaigns/[id]/route.js` — single campaign
- **New**: `PATCH /api/campaigns/[id]/route.js` — update campaign (admin only)
- **New**: `DELETE /api/campaigns/[id]/route.js` — soft delete / deactivate (admin only)

### 2C. Admin Campaigns CRUD

- **New sidebar link**: "Campaigns" in `components/admin/AdminSidebar.jsx`
- **New page**: `app/admin/campaigns/page.js` — list all campaigns (active + inactive), create button
- **New page**: `app/admin/campaigns/new/page.js` — create campaign form (title, description, longDescription, category, goal, image URL, featured toggle)
- **New page**: `app/admin/campaigns/[id]/edit/page.js` — edit campaign form
- Uses Card, Input, Label, Textarea, Button, Badge

### 2D. Update Public Pages to Use DB

- `**app/donations/page.js`**: Fetch campaigns from DB instead of `lib/campaigns.js`; add category filter tabs
- `**app/donations/[id]/page.js`**: Fetch single campaign from DB; compute `raised` from `Donation.aggregate` where `campaignId` matches and `status === "completed"`
- `**components/home/Donation.jsx**`: Fetch featured/active campaigns from DB (or pass as props from server component)
- `**lib/campaigns.js**`: Keep as seed data; add a seed script (`scripts/seed-campaigns.js`) to populate DB initially
- `**DonationFormCard**`: `campaignId` prop stays the same; manual donations already store it

### 2E. Campaign Image Upload (optional stretch)

- For now, campaigns use image URLs (Unsplash or hosted). Later, can add upload to `/public/uploads/campaigns/` or cloud storage.

---

## Phase 3: UX Fixes

### 3A. Broken Links and Dead Buttons

These are critical issues found in the codebase audit:

- **Hero** (`components/home/Hero.jsx`): "Donate Now" button has no link → wrap with `Link href="/donate"`
- **About** (`components/home/About.jsx`): "Read More" button has no link → wrap with `Link href="/about"`
- **About page** (`app/about/page.js`): Video play button links to `/contact` → link to a real video or remove
- **Footer** (`components/layout/Footer.jsx`): Social media links are `#` placeholders → either add real URLs or remove the icons
- **Header** (`components/layout/Header.jsx`): Search icon has no functionality → remove it or implement a simple search modal
- **ImpactAndCampaign** (`components/home/ImpactAndCampaign.jsx`): Carousel dots are non-functional → remove them or note "single campaign featured"
- **Donations listing** (`app/donations/page.js`): Nested links (card wraps a button that also links) → remove inner button or make card not a link

### 3B. TopBar Persistence

- `components/layout/TopBar.jsx`: Dismissal state resets on refresh → persist in `localStorage`

### 3C. Thank-You Page Polish

- `app/donate/thank-you/page.js`: Add "A receipt has been sent to your email" message (or note that receipts are coming soon); show donation method context

### 3D. 404 Page Improvement

- `app/not-found.js`: Add suggested links (Home, Donate, Contact) below the 404 message

### 3E. Manual Donation Success Flow

- `DonationFormCard`: After successful manual submission, show a more prominent success state (replace the form with a thank-you message instead of just a banner)

---

## Phase 4: Design Polish and Micro-Interactions

### 4A. Scroll-Triggered Animations

Leverage the existing Locomotive Scroll (Lenis) or add a lightweight intersection observer approach for scroll reveals.

- **Approach**: Create a reusable `<ScrollReveal>` wrapper component using `IntersectionObserver` (simpler and works everywhere, no dependency on Locomotive)
- **Apply to**: Hero section, ServicesStrip items, About section, ImpactAndCampaign stats, Donation cards, Volunteers cards, FAQ items
- **Animation types**: fade-up, fade-in, stagger (delay children)
- **CSS**: Add keyframes `fadeUp`, `fadeIn` in `globals.css` with `animation-fill-mode: both`

### 4B. Loading Skeletons

- **New component**: `components/ui/skeleton.jsx` (shadcn pattern: simple `div` with `animate-pulse` and `bg-muted` rounded)
- **Apply to**:
  - Dashboard analytics cards (while data loads)
  - Admin donations list
  - Admin users list
  - Campaign listing page (when moved to DB)
  - Single campaign page

### 4C. Page Transitions

- **Approach**: Add a subtle fade transition using Next.js `template.js` or a `<PageTransition>` wrapper with CSS `@starting-style` or a simple opacity transition on route change
- Create `app/dashboard/template.js` and `app/admin/template.js` with fade-in animation

### 4D. Enhanced Hover and Focus States

- **Cards**: Add subtle `translate-y` lift on hover (`hover:-translate-y-1 transition-transform`) to campaign cards, dashboard cards, admin cards
- **Buttons**: Ensure all primary buttons have `active:scale-[0.98]` press effect
- **Links**: Add underline animation (width transition) on nav links
- **Images**: Add `hover:scale-105` with `overflow-hidden` on campaign and volunteer images
- **Focus-visible**: Ensure all interactive elements have visible focus rings (already partially done via shadcn)

### 4E. Toast Notifications

- **Add**: `components/ui/sonner.jsx` or a simple toast system for success/error feedback (e.g. after profile update, password change, donation submission, admin actions)
- Install `sonner` (lightweight toast library that works with shadcn)
- Wrap app in `<Toaster>` and use `toast.success()` / `toast.error()` in forms

### 4F. Empty States

- Improve empty states across the app with illustrations or icons + descriptive text:
  - Admin Users (when no users)
  - Admin Donations (when no donations)
  - Dashboard donations (already done, but can polish)

### 4G. Consistent Spacing and Typography

- Audit heading sizes across pages for consistency
- Ensure all page headers follow the same pattern: tagline (uppercase, primary) + h1 (heading font, bold) + description (muted)
- Standardize card padding and gap values

---

## Phase 5: Documentation Update

### 5A. Update `docs/ADMIN_AND_USER_PLAN.md`

- Mark completed items
- Add campaign management section

### 5B. Update `docs/CODEBASE_PLAN.md`

- Reflect all changes made

### 5C. Update `README.md`

- Replace boilerplate with project-specific setup instructions
- Document env vars, seed scripts, main flows

---

## Implementation Order (suggested)

```mermaid
graph TD
    P1A["1A: Admin donation status"] --> P1B["1B: Admin users list"]
    P1B --> P1C["1C: Admin settings"]
    P1C --> P2A["2A: Campaign model"]
    P2A --> P2B["2B: Campaign API"]
    P2B --> P2C["2C: Admin campaigns CRUD"]
    P2C --> P2D["2D: Public pages use DB"]
    P2D --> P3["3: UX fixes batch"]
    P3 --> P4A["4A: Scroll animations"]
    P4A --> P4B["4B: Skeletons"]
    P4B --> P4C["4C: Page transitions"]
    P4C --> P4D["4D: Hover/focus"]
    P4D --> P4E["4E: Toast notifications"]
    P4E --> P5["5: Docs update"]
```



This order ensures backend features are solid before polishing the frontend.

---

## Key Files That Will Be Created or Modified

**New files:**

- `models/Campaign.js`
- `app/api/campaigns/route.js`
- `app/api/campaigns/[id]/route.js`
- `app/api/donations/[id]/route.js`
- `app/api/admin/users/route.js`
- `app/api/admin/users/[id]/route.js`
- `app/admin/campaigns/page.js`
- `app/admin/campaigns/new/page.js`
- `app/admin/campaigns/[id]/edit/page.js`
- `scripts/seed-campaigns.js`
- `components/ui/skeleton.jsx`
- `components/shared/ScrollReveal.jsx`
- `app/dashboard/template.js`
- `app/admin/template.js`

**Modified files:**

- `app/admin/donations/page.js` (add status actions)
- `app/admin/users/page.js` (replace placeholder)
- `app/admin/settings/page.js` (replace placeholder)
- `components/admin/AdminSidebar.jsx` (add Campaigns link)
- `app/donations/page.js` (fetch from DB)
- `app/donations/[id]/page.js` (fetch from DB)
- `components/home/Donation.jsx` (fetch from DB)
- `components/home/Hero.jsx` (fix link)
- `components/home/About.jsx` (fix link)
- `components/layout/Header.jsx` (remove search icon)
- `components/layout/Footer.jsx` (fix social links)
- `components/layout/TopBar.jsx` (persist dismissal)
- `components/home/ImpactAndCampaign.jsx` (fix dots)
- `app/donate/thank-you/page.js` (polish)
- `app/not-found.js` (add links)
- `components/donations/DonationFormCard.jsx` (success state)
- Multiple home components (add ScrollReveal)
- `app/globals.css` (add animation keyframes)

