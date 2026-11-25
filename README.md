# Asad Waseem — Developer Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Motion

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | Resend API key (starts with `re_`). Without it the form returns a clear "not configured" message. |
| `CONTACT_RECEIVER_EMAIL` | No | Inbox that receives messages. Defaults to `asadwaseem299@gmail.com`. |
| `NEXT_PUBLIC_GITHUB_USERNAME` | No | GitHub user for the contribution graph. Defaults to `Asadwasee`. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL used for sitemap, robots, and Open Graph. |

Resend's `onboarding@resend.dev` sender can only deliver to the email address of your Resend account. To send to any inbox, verify your own domain in Resend and change the `from` address in `src/app/api/contact/route.ts`.

## Structure

- `src/app` — routes (`/`, `/projects`, `/projects/[slug]`, `/contact`), API route, sitemap, robots
- `src/components` — `sections/`, `ui/`, `layout/`, `projects/`, `contact/`, `github/`
- `src/data` — all content (personal info, projects, skills, experience, education)
- `src/lib` — metadata helpers, GitHub contribution fetcher

## Scripts

`npm run dev` · `npm run build` · `npm run start` · `npm run lint`

Public resume file: `public/resume.pdf`.
