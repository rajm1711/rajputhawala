# Raj Puthawala portfolio

A freelance-first portfolio with a secondary path for hiring teams. Built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Development runs at http://localhost:3001.

```sh
npm run typecheck
npm test
npm run build
npm start
```

The contact tests mock Nodemailer and never send email. The production build also checks TypeScript and pre-renders the content routes.

## Content

- `src/data/resumeData.ts`: contact details, experience, education, skills, and project records.
- `src/data/portfolio.ts`: project presentation and freelance services.
- `src/data/caseStudiesData.ts`: project technical details.
- `src/data/longFormCaseStudiesData.ts`: longer case studies.
- `src/data/articlesData.ts`: development articles.
- `PRODUCT.md` and `DESIGN.md`: audience, content constraints, and visual system.

Professional projects retain their attribution to Codelamda Technology. Personal recreations and in-progress projects are labeled separately. The About page provides a print/save-as-PDF résumé view based on the displayed experience; no external résumé file is required.

## Contact form

Set `SMTP_USER` and `SMTP_PASS` in `.env.local` locally and in the Vercel project's environment settings for deployment. The existing transport uses Gmail; `SMTP_PASS` must be an appropriate Gmail app password. Do not commit credentials.

The form supports freelance and employment inquiries, an optional project budget, validation, pending/error/success states, and an email fallback. User-supplied email HTML is escaped. A honeypot and best-effort per-instance rate limiter reduce simple abuse; the in-memory limiter is not a distributed guarantee across Vercel instances.

Email delivery requires valid deployment credentials. Offline and browser tests use simulated delivery rather than sending a real inquiry.

## Assets

The `*-live.webp` project previews are screenshots captured from the corresponding public demos on October 4, 2026. Adjacent JSON files record their source. Screenshots are static previews, not live status displays. The previous JPG illustrations are not used by the redesigned interface.

## Isolated preview

If a development server is running, keep the review build separate so that it cannot overwrite production output:

```powershell
$env:PORTFOLIO_PREVIEW='1'
npm run build
npm start -- -p 3002
```

This uses `.next-preview`; normal local and Vercel builds use `.next`. Stop the preview process before rebuilding that same output directory. Review captures and logs are kept in the ignored `.impeccable/review` directory.

## Publishing

The redesign is a local change until committed and deployed through the existing Vercel workflow. Check the preview and contact environment variables before publishing.
