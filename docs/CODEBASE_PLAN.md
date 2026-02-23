# Codebase Plan – Khidmateinsaniyat Charity Webapp

## Status: All phases complete

### Phase 1: Admin Features (DONE)
- [x] Admin donation status: PATCH API (`/api/donations/[id]`) + approve/reject UI with admin notes
- [x] Admin users list: GET/PATCH API (`/api/admin/users`) + search, role toggle page
- [x] Admin settings: Profile + password tabs (reuses dashboard server actions)

### Phase 2: Dynamic Campaigns (DONE)
- [x] Campaign model (`models/Campaign.js`) with categories, goals, featured flag
- [x] Seed script (`scripts/seed-campaigns.js`) with 3 initial campaigns
- [x] Campaign API: CRUD routes (`/api/campaigns`, `/api/campaigns/[id]`)
- [x] Admin campaigns CRUD: List, create, edit, deactivate pages
- [x] Admin sidebar: Added "Campaigns" link
- [x] Public pages: Donations listing, single campaign, and home Donation section all fetch from DB
- [x] Single campaign page computes raised amount from completed donations via aggregation

### Phase 3: UX Fixes (DONE)
- [x] Hero "Donate Now" button: Now links to `/donate`
- [x] About "Read More" button: Now links to `/about`
- [x] About page video section: Changed from link to static placeholder ("coming soon")
- [x] Header: Removed non-functional search icon (desktop + mobile)
- [x] ImpactAndCampaign: Removed non-functional carousel dots
- [x] TopBar: Dismissal state persisted in `localStorage`
- [x] 404 page: Added Donate and Contact links alongside Home
- [x] Thank-you page: Added receipt confirmation message
- [x] Manual donation success: Form replaced with prominent thank-you card after submission

### Phase 4: Design Polish (DONE)
- [x] ScrollReveal component (`components/shared/ScrollReveal.jsx`) using IntersectionObserver
- [x] Applied scroll animations to all home page sections
- [x] Skeleton component (`components/ui/skeleton.jsx`) + loading.js for donations, dashboard, admin pages
- [x] Page transitions via `template.js` (fade-in) for dashboard and admin
- [x] Enhanced hover states: `card-hover` utility class, image zoom on campaign cards, `active:scale-[0.98]` on all buttons
- [x] Toast notifications (sonner): Added to settings, admin actions, campaign forms

### Phase 5: Documentation (DONE)
- [x] Updated `docs/ADMIN_AND_USER_PLAN.md` with all completed features
- [x] Updated `docs/CODEBASE_PLAN.md` (this file)
- [x] Updated `README.md` with project-specific setup, env vars, structure, tech stack
