# Admin Portal & User Dashboard – Plan

## User roles
- **Donor** – Can register, sign in, donate, view own donations and profile.
- **Admin** – Default account (see seed); can access `/admin` and manage users, donations, campaigns, settings.

## Admin portal (`/admin`)

| Module     | Route                            | Purpose                                                     | Status |
|------------|----------------------------------|-------------------------------------------------------------|--------|
| Dashboard  | `/admin`                         | Overview with quick-nav cards to all modules.                | Done   |
| Users      | `/admin/users`                   | List users with search, toggle role (donor/admin).           | Done   |
| Donations  | `/admin/donations`               | List all donations, approve/reject pending manual donations. | Done   |
| Campaigns  | `/admin/campaigns`               | List, create, edit, deactivate campaigns.                    | Done   |
| Settings   | `/admin/settings`                | Profile and password (reuses dashboard settings actions).    | Done   |

Protected by proxy middleware: only `role === "admin"` can access. Otherwise redirect to `/dashboard`.

## User side after login (`/dashboard`)

| Page         | Route                  | Purpose                                              | Status |
|--------------|------------------------|------------------------------------------------------|--------|
| Dashboard    | `/dashboard`           | Welcome, analytics cards, shortcuts, Donate CTA.     | Done   |
| My Donations | `/dashboard/donations` | List user's completed donations with details.        | Done   |
| Settings     | `/dashboard/settings`  | Profile (name, email) and password update with tabs.  | Done   |

Protected by proxy middleware: only signed-in users; admins are redirected to `/admin`.

## Implementation status
- Auth (NextAuth + MongoDB), proxy middleware, SessionProvider, session-expired dialog: **done**.
- Registration + auto login + welcome email: **done**.
- Admin layout + all modules (Users, Donations, Campaigns, Settings): **done**.
- Dashboard layout + all pages (Dashboard, Donations, Settings): **done**.
- Dynamic campaigns (MongoDB model, CRUD API, admin CRUD pages, public pages fetch from DB): **done**.
- Manual donation flow (JazzCash/EasyPaisa/Bank with screenshot upload): **done**.
- Stripe donation recording to DB: **done**.
- Scroll animations, loading skeletons, page transitions, toast notifications: **done**.

## Default admin
- Run `npm run seed` (with `MONGODB_URI` in `.env.local`).
- Default: `admin@khidmateinsaniyat.org` / `123456`.
- Override with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.

## Seed campaigns
- Run `node scripts/seed-campaigns.js` (with `MONGODB_URI` in `.env.local`).
- Seeds 3 initial campaigns if none exist.
