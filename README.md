# e-Library Syllabi Management System for BGFC

Web app for building submission-ready course syllabi in the current Bucas Grande Foundation College (BGFC) F-ASA-013 format.

**Faculty / end-user guide:** open **User Manual** in the app header (`/manual`), or go to [http://localhost:3000/manual](http://localhost:3000/manual) after starting the app.

## Features

- Faculty template gallery (IT, Education, Criminology, Business) plus blank start
- Live preview matched to the college form (header, body, proprietary footer)
- Export: clipboard text, print / PDF, DOCX (repeating header + Word page numbers)
- Save custom templates in the browser for reuse
- Restore Template vs Clear Form (with confirmation)
- Persistent drafts via localStorage

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui + Lucide React
- Zustand (persist) for syllabus + saved templates
- Zod validation, `docx` + `file-saver` for Word export

## Requirements

- Node.js >= 18
- npm >= 8

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → pick a template → edit → export.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run production build |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with fixes |
| `npm run format` | Prettier |
| `npm run type-check` | `tsc --noEmit` |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Template gallery
│   ├── editor/page.tsx       # Form + preview
│   ├── manual/page.tsx       # In-app user manual
│   └── layout.tsx
├── components/
│   ├── AppHeader.tsx         # Shared nav (Templates + User Manual)
│   ├── HomePage.tsx
│   ├── SyllabusForm.tsx
│   ├── SyllabusDocument.tsx  # Printable / preview body
│   ├── SyllabusFormHeader.tsx
│   ├── PrintModal.tsx
│   ├── Toolbar.tsx
│   └── …
├── lib/
│   ├── defaults.ts           # PF 101 seed + empty syllabus
│   ├── templates.ts          # Built-in faculty templates
│   ├── store.ts              # Working syllabus + baseline
│   ├── template-store.ts     # Saved templates
│   ├── export.ts             # Clipboard / PDF trigger / DOCX
│   └── …
└── styles/globals.css        # Print CSS (landscape F-ASA-013)
```

## Deployment

```bash
npm run build
npm start
```

Deploy the Next.js app to Vercel, Netlify, Railway, or any Node host. No database is required; drafts and saved templates stay in each user’s browser unless you add a backend later.

## License

MIT

---

Built for Bucas Grande Foundation College
