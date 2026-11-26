# RescanDesk release QA

**Final result: passed for the microscope brand update and local production preview.**

| Check | Result |
| --- | --- |
| Brand identity | The approved lab microscope and serif lettering were traced as scalable paths. Inspected the dark header on desktop and mobile. Verified the light and dark logo assets on every route, plus the standalone marks and browser icon formats. |
| Layout | Checked all 24 routes at 1440 px and 390 px. Checked the homepage at 13 additional widths from 320 to 1280 px. The compact menu now starts at 960 px to prevent tablet overflow. |
| Navigation and motion | Verified keyboard access to the skip link and desktop product menu, Escape dismissal, mobile menu navigation, the home link, the hero pause control, and arrow-key navigation in the scroll-linked product gallery. The layout and key flows also work with reduced motion. |
| Rescan Queue | Compared the two source images, merged overlapping alerts, recorded a high-priority request and confirmed that it persisted across reload. Exported the result and the separate open case. The exported records retained their simulated-data label, sources and decision states. |
| Paid evaluation | Checked required fields, local completion and the allowlisted pilot-interest event with fictional form data. The site uses local preview forms and sign-in states. |
| Build and links | Clean dependency install, production build and all four Sites worker tests passed. The dependency audit reported zero vulnerabilities. The browser reported no errors, warnings or failed local requests during the tested flows. The four external research links resolved. |

QA used the local production build in Chromium. Captures were taken of the homepage and workbench at 1440 px and 390 px. The checked-in Vercel configuration targets `dist/client` and provides the SPA rewrite for direct navigation to internal pages.
