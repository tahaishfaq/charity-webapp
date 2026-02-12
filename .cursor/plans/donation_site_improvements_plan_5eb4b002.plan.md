---
name: Donation site improvements plan
overview: Single plan covering link fixes, legal pages, form backends, payments, SEO, and UX for the Khidmateinsaniyat donation-only website (no blog, events, or shop).
todos: []
isProject: false
---

# Khidmateinsaniyat donation website – full improvements plan

Scope: donation-only site. No blog, events, or shop. All links and features below align with that.

---

## 1. Remove shop and fix broken/placeholder links

**Footer [components/layout/Footer.jsx**](components/layout/Footer.jsx)  

- Remove "Shop" from Explore (no shop). Keep: Home, About Us, Donations, Volunteers, FAQ.  
- Point Legal links to new pages: `/cookies` → Cookie Policy page, `/terms` → Terms page, `/refund` → Refund Policy page, `/donation-policy` → Donation Policy page, Contact Us already correct.  
- Social links (Instagram, Twitter, YouTube, Facebook): keep `href="#"` until you have real URLs, or add a note in plan that they are placeholders.  
- Optional: remove or replace "Powered by Gloria Themes" in copyright with "Khidmateinsaniyat" or your own credit.

**TopBar [components/layout/TopBar.jsx**](components/layout/TopBar.jsx)  

- "Become a supporter today" link: change `href="#"` to `/donate` (or `/donations`).

**Auth modal [components/auth/AuthModal.jsx**](components/auth/AuthModal.jsx)  

- "Lost Your Password?": link to `/contact` with query e.g. `?subject=password-reset`, or a dedicated `/forgot-password` page (simple "Contact us" page is enough if no real auth).  
- "Create Account": either keep as contact/signup CTA or link to `/contact` with `?subject=signup`.

**About page [app/about/page.js**](app/about/page.js)  

- "Read more" that points to `#mission`: keep as is.  
- "Watch Khidmateinsaniyat's story unfold" video link: replace `href="#"` with real video URL (YouTube/Vimeo) or remove/link to `/contact` if no video yet.  
- Second "Read more" button: point to a real anchor or section (e.g. `#mission`) or remove if redundant.

**Contact form [components/contact/ContactForm.jsx**](components/contact/ContactForm.jsx)  

- Privacy Policy link: already points to `/privacy`; ensure [Privacy page](#2-legal-pages) exists.

---

## 2. Legal pages

Add these routes so footer and contact form links work. Content can be placeholder text you replace later with legal advice.


| Route              | File                          | Purpose                                                                     |
| ------------------ | ----------------------------- | --------------------------------------------------------------------------- |
| `/privacy`         | `app/privacy/page.js`         | Privacy Policy (data, cookies, contact/donation). Linked from contact form. |
| `/terms`           | `app/terms/page.js`           | Terms and Conditions (use of site, donations).                              |
| `/cookies`         | `app/cookies/page.js`         | Cookie Policy (what cookies you use).                                       |
| `/refund`          | `app/refund/page.js`          | Refund and Returns Policy.                                                  |
| `/donation-policy` | `app/donation-policy/page.js` | How donations are used, no refunds/refunds, etc.                            |


Implementation: each page uses the same layout as Contact/About (Header + main + Footer). Shared layout wrapper or reuse the same structure. Simple title + long-form content (sections with headings). No blog, events, or shop – so no extra app structure for those.

---

## 3. Contact form backend

**Current:** [components/contact/ContactForm.jsx](components/contact/ContactForm.jsx) – `handleSubmit` only prevents default and has a TODO.

**Add:**  

- **Server Action** (e.g. `app/contact/actions.js` or next to the page) that:  
  - Accepts form fields (firstName, lastName, email, phone, company, message) and privacy checkbox.  
  - Validates (required fields, email format).  
  - Sends email (e.g. Resend, SendGrid, Nodemailer) to `hello@khidmateinsaniyat.org` or an env-based address.  
  - Returns `{ success: true }` or `{ success: false, error: "..." }`.
- **Contact form:** call the action on submit; show loading state on the button; on success show a success message (inline or toast); on error show error message.  
- **Env:** e.g. `EMAIL_API_KEY` or `SMTP_*` in `.env.local` and document in `.env.example`.

No blog/events/shop – contact is only for general and “support” enquiries.

---

## 4. Donation form and payments

**Current:** [components/donations/DonationFormCard.jsx](components/donations/DonationFormCard.jsx) – submit has a TODO; used on [app/donate/page.js](app/donate/page.js) and [app/donations/[id]/page.js](app/donations/[id]/page.js).

**Add:**  

- **Payment provider:** Stripe (recommended) for one-time donations.  
- **Flow:**  
  - Donation form collects amount (preset or custom) and optional campaign ID (on single campaign page).  
  - On submit: create Stripe Checkout Session via a **Server Action** or API route (use Stripe server SDK with `STRIPE_SECRET_KEY`).  
  - Redirect user to Stripe Checkout; after payment, redirect to a thank-you page (e.g. `/donate/thank-you`) with query params or session to show amount/campaign.
- **Optional:** store donation intent in DB (e.g. amount, campaignId, email, Stripe session ID) for receipts and reporting.  
- **Donation form UI:** loading state on "Donate Now", disable double submit; after redirect back, show success (thank-you page).  
- **Env:** `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` if needed; `NEXT_PUBLIC_APP_URL` for redirects. Document in `.env.example`.

No subscription/monthly in first version unless you explicitly add it later (same plan can extend to Stripe Subscriptions).

---

## 5. SEO: sitemap and robots

**Add:**  

- `**app/sitemap.js**` – export a default function returning dynamic sitemap entries for: `/`, `/about`, `/contact`, `/donate`, `/donations`, `/privacy`, `/terms`, `/cookies`, `/refund`, `/donation-policy`, and for each campaign `/donations/[id]` (read IDs from [lib/campaigns.js](lib/campaigns.js)). Use `lastModified` and `changeFrequency` as appropriate.  
- `**app/robots.js**` (or `robots.txt` in `public/`) – allow all crawlers, `sitemap: https://yourdomain.com/sitemap.xml` (or use `NEXT_PUBLIC_APP_URL` for base URL).

No blog or events – sitemap only includes the above static and donation campaign URLs.

---

## 6. Error and loading UX

**Global error UI:**  

- `**app/error.js**` – client component that shows a friendly "Something went wrong" message and a button to try again or go home. Use for runtime errors in the app.

**Form feedback:**  

- **Contact form:** after implementing the Server Action, add success message (e.g. "Thank you, we'll get back to you") and error message (e.g. "Something went wrong. Please try again or email us.").  
- **Donation form:** loading state on submit (spinner or "Processing…"); success is handled by redirect to thank-you page; if Stripe session creation fails, show error message and do not redirect.

---

## 7. Optional but recommended

- `**.env.example**` – list all env vars (e.g. `EMAIL_*`, `STRIPE_*`, `NEXT_PUBLIC_APP_URL`) with placeholder values and short comments so others can run the project without guessing.  
- **Skip link** – in [app/layout.js](app/layout.js) (or a shared layout component), add a "Skip to main content" link at the very top that targets `#main` or the main landmark; ensure the main content wrapper has that id.  
- **Thank-you page** – `app/donate/thank-you/page.js` (or `/donations/thank-you`) for post-Stripe redirect with a short message and link back to home or donations.

---

## 8. Out of scope (per your choice)

- No blog: no blog routes, no blog components, no CMS for articles.  
- No events: events page already removed; no events listing or calendar.  
- No shop: remove Shop from footer; no product or cart functionality.

---

## Implementation order (suggested)

1. **Links and content** – Remove Shop, fix TopBar/Auth/About/Contact links, optional footer "Powered by" change.
2. **Legal pages** – Add privacy, terms, cookies, refund, donation-policy so all footer and form links resolve.
3. **SEO** – Add sitemap and robots.
4. **Contact form** – Server Action + email sending + success/error UI.
5. **Donation payments** – Stripe integration, thank-you page, form loading/error states.
6. **Error UX** – Add `app/error.js`.
7. **Polish** – `.env.example`, skip link, any remaining copy or link tweaks.

You can proceed in this order and do one phase at a time (e.g. first all link fixes + legal pages, then SEO, then contact backend, then Stripe).