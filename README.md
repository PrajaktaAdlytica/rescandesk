# RescanDesk website

This is a research-stage site and interactive synthetic review workbench. The homepage, four product pages, use cases, demo and buyer account, pricing, pilot intake and supporting pages are part of one local preview.

The implementation uses React with Vite, GSAP ScrollTrigger and Lenis. The bundled production client is in `dist/client`, with the Sites-ready build artifacts alongside it. The source lives in `src`, and the local image assets are in `public/assets`.

To work on the source after the local preview session, use `npm ci` and then `npm run dev`. Build with `npm run build` and verify the Sites packaging with `npm run test:sites`.

Preview intake and sign-in use local form states. No lead backend or live identity service is connected. Review decisions use session storage and export as individually labeled JSON records. Analytics use allowlisted browser events with a limited event category and context.

The outlined logo and microscope SVGs are in `public/assets/brand`. The browser and touch icons are in `public`. See the [design QA](design-qa.md).

## Deploy on Vercel

Import `PrajaktaAdlytica/rescandesk` in Vercel and keep the root directory at the repository root. Use the Vite preset and production branch `main`. The checked-in configuration runs `npm run build`, serves `dist/client`, and handles direct links such as `/demo/rescan-queue`. The preview needs no environment variables.
