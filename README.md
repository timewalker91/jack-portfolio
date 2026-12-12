# Jack (Kunjun) Ning — Personal Portfolio

Personal portfolio website for Jack (Kunjun) Ning, STEM MBA candidate in Silicon Valley with 7 years of pre-MBA experience in crypto investment and business development, interested in edge AI wearables and multimodal memory/companion devices.

Built with [Next.js](https://nextjs.org) (App Router, Server Actions, Cache Components), React, TypeScript, and Tailwind CSS. All content (projects, blog posts, events, contact messages, categories) lives in PostgreSQL, accessed through [Prisma ORM 7](https://www.prisma.io/docs/orm/v7) with the `pg` driver adapter.

## The data model

Five tables, defined in [`prisma/schema.prisma`](prisma/schema.prisma):

```
Category ──────< ContactMessage >───── Project (optional)
```

| Model | What it is | Relations |
| --- | --- | --- |
| `Category` | Why someone is reaching out (`Job opportunity`, `Collaboration`, `Question`, `Other`) | unique `name` |
| `ContactMessage` | A contact form submission | **required** `categoryId` → `Category`; **optional** `projectId` → `Project` — deleting a project sets `projectId` to `NULL` and keeps the message |
| `Project` | A portfolio project | unique `slug` (auto-generated from the title); `features` stored as JSON; `tech` as a string list |
| `BlogPost` | A blog post (`title`, `content`) | standalone |
| `Event` | An attended event (`name`, links, takeaway) | standalone |

Content pages read the database on each request (no build-time database needed), and every list page loads through the API, so new records show up without a rebuild.

## Quickstart (Docker)

```bash
cp .env.example .env
docker compose up --build
```

In a second terminal, seed the database (the app never seeds on start):

```bash
docker compose exec app npx prisma db seed
```

Then open [http://localhost:3000](http://localhost:3000). The app container waits for the database healthcheck, runs `prisma migrate deploy`, and starts the production server.

**Data persistence:** `docker compose down` keeps the data (stored in the `pgdata` volume). `docker compose down -v` **deletes** it — the next `up` builds empty tables via migrations, and you can bring the sample content back with the seed command above.

## Local development

Stop the `app` container if it is running (it owns port 3000): `docker compose stop app`. The `db` container keeps running and keeps its data.

```bash
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Notes:

- `npx prisma generate` is listed explicitly because npm may block package install scripts (`npm warn install-scripts`); without it the generated client is missing.
- `npx prisma migrate deploy` applies existing migrations. To change the schema, edit `prisma/schema.prisma` and use `npx prisma migrate dev`.
- Other scripts: `npm run lint` (ESLint), `npm run build` + `npm run start` (production build locally).

## Environment variables

Copy `.env.example` to `.env` and adjust. All values below are safe local examples.

| Variable | Example value | Used by |
| --- | --- | --- |
| `POSTGRES_USER` | `portfolio` | the `db` container |
| `POSTGRES_PASSWORD` | `portfolio-dev-password` | the `db` container |
| `POSTGRES_DB` | `portfolio` | the `db` container |
| `DATABASE_URL` | `postgresql://portfolio:portfolio-dev-password@localhost:5432/portfolio` | Prisma CLI and the app in local dev; inside Docker, `docker-compose.yml` overrides it to point at the `db` service |

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage introducing Jack |
| `/about-me` | Education, experience, and skills |
| `/projects` | Project index, loaded via the API, with Add / Edit / Delete |
| `/projects/[slug]` | Dynamically routed project detail page (renders per request) |
| `/blogs` | Blog list, loaded via the API, with Edit / Delete per post |
| `/blogs/[id]` | Dynamically routed blog post page (renders per request) |
| `/events` | Industry events attended, loaded via the API, with Edit / Delete per event |
| `/contact-me` | Contact form (client-side fetch to the API) |
| `/contact-me-server-form` | Contact form (Next.js Server Action) |
| `/admin/blogs` | Create a blog post (draft autosaved to LocalStorage) |
| `/admin/projects` | Create a project (draft autosaved to LocalStorage; slug auto-generated) |
| `/admin/events` | Add or edit events (draft autosaved to LocalStorage) |
| `/admin/contacts` | Manage contact messages — edit / delete, category badges, linked project |

API endpoints:

| Route | Methods |
| --- | --- |
| `/api/projects`, `/api/projects/[id]` | `GET`, `POST` / `PUT`, `DELETE` |
| `/api/blogs`, `/api/blogs/[id]` | `GET`, `POST` / `PUT`, `DELETE` |
| `/api/events`, `/api/events/[id]` | `GET`, `POST` / `PUT`, `DELETE` |
| `/api/contacts`, `/api/contacts/[id]` | `GET`, `POST` / `PUT`, `DELETE` |
| `/api/contact-options` | `GET` — categories and projects for the contact form dropdowns |

## Contact forms

Both forms (`/contact-me` and `/contact-me-server-form`) store submissions in the database through the same validation layer:

- **Fields:** Name, Email, **Category (required select — loaded from the database, no default)**, **Project (optional dropdown, defaults to "None")**, Message
- **Validation happens on the server:** name and message can't be empty; email must contain exactly one `@`, have text before it, contain no spaces, and have a domain with a dot and no empty parts between dots; the category must exist and, when given, so must the project. Missing or bad values return per-field errors that the forms render.
- Both forms autosave a draft (including category and project) to browser LocalStorage, restore it after a refresh with a "Draft saved" note, and clear it after a successful send.

## Project structure

```
prisma/
├── schema.prisma               # Data model (five tables)
├── migrations/                 # SQL migrations (applied with migrate deploy)
└── seed.ts                     # Sample data (run manually with prisma db seed)
src/
├── app/                        # App Router pages, API routes, and Server Actions
├── components/                 # Card components shared by public and admin pages
└── lib/
    ├── prisma.ts               # Server-only Prisma client (pg adapter)
    ├── projects.ts             # Project queries + slug helpers
    ├── blogs.ts                # Blog queries + validation
    ├── events.ts               # Event queries + validation
    ├── contact.ts              # Contact queries + validation (async, DB-backed)
    └── relative-time.ts        # LinkedIn-style relative timestamps
data/
└── contact-submissions.json    # Historical archive of pre-Prisma messages
                                # (git-ignored; the app does not read it)
```
