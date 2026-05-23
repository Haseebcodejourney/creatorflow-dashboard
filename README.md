# CreatorFlow

**CreatorFlow** is an all-in-one **creator management dashboard** for adult content creators. It is the tool **she** (the creator) uses to run her business — **not** the website where fans watch or pay for content.

| Who uses what | Platform | Purpose |
|---------------|----------|---------|
| **Creator** | **CreatorFlow** (this app) | Schedule posts, track money, message fans, AI help, compliance |
| **Fans / clients** | OnlyFans, Fansly, Instagram, X, etc. | Subscribe, buy PPV, view content |

CreatorFlow does **not** replace OnlyFans or similar sites. It sits **on top** of them and pulls your work into one place so you are not juggling five apps and spreadsheets.

---

## What is this?

CreatorFlow is a modern SaaS-style dashboard (dark UI, purple/pink accents) that helps creators:

- See **earnings and fan growth** in one view  
- **Plan and schedule** content across multiple platforms  
- **Reply to fans** with AI-suggested messages and mass DM templates  
- Stay on top of **legal/compliance** tasks (age verification, 2257, tax reminders)  
- Use an **AI assistant** for captions, strategy, and PPV ideas  

**Current status:** Front-end prototype with demo login, mock data, and browser storage (`localStorage`). No real payments, fan accounts, or platform APIs yet — ideal for demos, portfolios, and product validation before building a backend.

---

## Who is it for?

- **Independent adult content creators** managing OnlyFans, Fansly, social promo, and DMs  
- **Pro creators** who want analytics, calendar, and messaging in one UI  
- **Agencies** (future) who manage multiple creators — multi-tenant admin can be added later  

**Not for:**

- Fans or viewers (they use OnlyFans, Fansly, etc.)  
- Platform admins of a tube site like xHamster (different product)  
- Replacing where content is actually hosted or sold  

---

## How will a creator use it?

Typical day with CreatorFlow:

1. **Log in** — Demo: `demo@creatorflow.app` / `demo123` + press-and-hold human verification (mock).  
2. **Dashboard** — Check 30-day earnings, fans, engagement, and top posts.  
3. **Content calendar** — Schedule a PPV drop on OnlyFans and a teaser on X; drag posts between days.  
4. **Create post** — Write caption, pick platforms, set time, save to calendar.  
5. **Messages** — Read fan DMs, use AI reply suggestions, send mass welcome templates.  
6. **AI assistant** — “Give me 10 caption ideas” or “7-day content strategy.”  
7. **Analytics** — See PPV vs subs vs tips, top countries, best content.  
8. **Fans** — View VIPs, spend, notes; open a fan profile before replying.  
9. **Compliance** — Tick off 2257, releases, tax tasks so nothing is forgotten.  
10. **Settings** — Profile, connected platforms, notifications (saved locally in demo).  

Fans never open CreatorFlow. They stay on the platforms where they subscribe and buy.

---

## Benefits

| Benefit | Why it matters |
|---------|----------------|
| **One dashboard** | Less tab-switching between OnlyFans, DMs, notes, and spreadsheets |
| **Cross-platform calendar** | Plan OF, Fansly, IG, X, TikTok in one grid |
| **AI built in** | Faster captions, replies, and strategy without leaving the app |
| **Earnings clarity** | Revenue breakdown, growth charts, top posts and countries |
| **Fan context** | Inbox + spend + notes so replies feel personal |
| **Compliance checklist** | Reduces risk of missed legal/platform requirements |
| **Professional UX** | Premium dark UI suitable for a real paid SaaS product |

---

## How is CreatorFlow unique?

Compared to using **only** each platform’s built-in tools:

| Others | CreatorFlow |
|--------|-------------|
| OnlyFans/Fansly dashboards are **single-platform** | **Multi-platform** calendar and overview |
| No unified **AI** for captions + DMs + strategy | **AI assistant** + reply suggestions + templates |
| Analytics scattered per site | **Combined** earnings and fan metrics (when APIs connect) |
| Compliance tracked in notes or not at all | **Dedicated compliance** checklist with reminders |
| Generic tools (Notion, Google Calendar) are not creator-specific | **Purpose-built** for creator workflow (PPV, tiers, mass DM) |

Compared to **generic** social schedulers (Buffer, Hootsuite):

- Those target **SFW brands**, not PPV, tiers, fan DMs, or 2257-style compliance.  
- CreatorFlow is designed for **adult creator monetization** and fan relationships.

Compared to **fan-facing** sites (OnlyFans, tube sites, etc.):

- Those are where **fans consume and pay**.  
- CreatorFlow is where the **creator operates** the business.

**Unique angle:** *The operating system for the creator — not the stage for the audience.*

---

## Demo login

1. Run the app (see below).  
2. Open `/login`.  
3. Use **demo@creatorflow.app** / **demo123** (or “Fill demo credentials”).  
4. **Press and hold** “Verify humanity” (~2 seconds).  
5. Sign in — session is stored in the browser for the demo only.  

Sign out from the profile menu in the header to return to login.

> **Note:** This is mock auth. There is no real server security until a backend is added.

---

## Features included (front-end)

- Dashboard — metrics, earnings chart, upcoming content, AI quick box, top posts  
- Content calendar — month / week / day / list, drag-and-drop, edit drawer  
- Create post — full composer + quick modal  
- AI assistant — chat, prompts, mock replies, saved history  
- Messages — inbox, filters, send replies, mass templates, fan sidebar  
- Analytics — revenue breakdown, fan growth, countries, date ranges (7d / 30d / 90d)  
- Fans — table, filters, detail page with notes  
- Compliance — checklist with local save  
- Settings — profile, platforms, notifications, billing UI  
- Header — search (Ctrl+K), notifications dropdown, profile menu  
- Mobile bottom navigation  

---

## Getting started (developers)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — you will land on the login page.

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

### Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Recharts · Lucide React

### Project structure

```
src/
├── components/   # UI, layout, dashboard, calendar, auth, etc.
├── context/      # Auth, posts, layout, toasts
├── data/         # Mock data
├── hooks/        # Persisted state, scheduled posts
├── lib/          # Utils, storage helpers
└── pages/        # Route pages
```

---

## Roadmap (when you add a backend)

- Real sign-up / login (OAuth, email, 2FA)  
- Connect OnlyFans, Fansly, and social APIs  
- Live sync for messages, earnings, and subscribers  
- Real file uploads and post publishing  
- Payments for CreatorFlow subscription (Stripe)  
- Agency mode — multiple creators per account  

---

## License & disclaimer

This repository is a **UI prototype** for demonstration and development. It does not provide legal advice. Creators should consult professionals for compliance (2257, taxes, platform rules) in their jurisdiction.

---

**CreatorFlow** — *Run your creator business in one place. Your fans stay on the platforms they already use.*
