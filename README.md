# Mandar Tamboli — Portfolio (Next.js)

A premium, dark, Netflix-inspired portfolio site built with Next.js 14 (App Router),
TypeScript, and Tailwind CSS. Includes a live-streaming deploy log console and
real tool logos for the stack Mandar has worked with.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy to Vercel (recommended)

**Option A — GitHub (best for ongoing edits)**
1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com → **Add New → Project → Import Git Repository**.
3. Select the repo. Vercel auto-detects Next.js — no config needed.
4. Click **Deploy**. You'll get a live URL like `mandar-tamboli.vercel.app`.
5. Every future push to the repo auto-redeploys.

**Option B — Vercel CLI (fastest, no GitHub needed)**
```bash
npm install -g vercel
vercel
```
Follow the prompts — it will build and deploy directly from this folder.

## Structure

```
app/                  Next.js App Router pages + global styles
components/           Nav, Hero, LogConsole, Experience, SkillsRow, Education, Contact
tailwind.config.ts    Color palette (base black + red accent)
```

## Notes

- Tool logos are pulled live from `cdn.simpleicons.org`. Icons without a
  matching brand mark (Checkmarx, Prisma Cloud, HP Fortify, CloudWatch)
  fall back to a clean initials tile automatically.
- All content (experience, skills, education) is sourced directly from
  Mandar's resume — edit the arrays at the top of each component in
  `components/` to update.
