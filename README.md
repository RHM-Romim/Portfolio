# Portfolio

A minimal, modular personal portfolio built with Next.js, TypeScript and Tailwind CSS v4.

## Editing your portfolio

You only need to edit files in [`content/`](./content):

| File | What it controls |
|---|---|
| `profile.ts` | name, role, location, time zone, bio, email |
| `socials.ts` | social links and hover tooltips |
| `experience.ts` | work history |
| `projects.ts` | featured project and other projects |
| `publications.ts` | research papers and book chapters |
| `education.ts` | degrees and academic details |
| `skills.ts` | technical skill groups |
| `site.ts` | SEO title, description, URL |

Content is validated with Zod (`content/schema.ts`), so typos fail at build time.
Colors and fonts live in `src/styles/tokens.css`. Put your resume at `public/pdfs/resume.pdf`.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Structure

```
content/           editable data (you edit this)
src/app/           routes, layout, global CSS
src/components/    sections/ ui/ widgets/ layout/
src/providers/     theme provider
src/styles/        design tokens
```
