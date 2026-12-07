# work.raphaelcabrera.com

Professional site for Raphael Cabrera. Next.js (App Router), TypeScript, Tailwind CSS v4. Every page is statically prerendered.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; all routes should show as static (○)
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Name, URL, email, social links, nav | `lib/site.ts` |
| Selected work cards (typed data) | `lib/work.ts` |
| Colors, type scale, prose width, focus ring | `app/globals.css` (`:root` + `@theme`) |
| Fonts (IBM Plex Sans / Mono) and default metadata | `app/layout.tsx` |
| Favicon (placeholder) | `app/icon.svg` |
| Resume (placeholder) | `public/resume.pdf` |

## Images

Use `components/image.tsx` instead of `next/image`. `alt` is required; for a purely decorative image pass `alt=""` with `decorative`.

## Before launch

- Replace `public/resume.pdf` with the real resume (same filename).
- Replace placeholder GitHub and LinkedIn URLs in `lib/site.ts`.
- Write the About copy in `app/about/page.tsx`.
- Replace `app/icon.svg` if you want a real mark.
- Connect the repo in Vercel and point `work.raphaelcabrera.com` at it.
