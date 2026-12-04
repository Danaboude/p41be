# Show less, protect the form, be found: report (4 December 2026)

Brief: `p41time/docs/project-packages/04-website-p41be-show-less/README.md` (meeting with Ives, 2 December 2026).
The original copy files are kept in this folder (`src/...`, same paths), so every removed sentence can be restored.
The films were not touched: same videos, same transcripts.

## A. Decision sheet (applied in EN, NL, FR and DE)

Rule: say the problem and the result, not the mechanism.

### TeamPlanner (`/teamplanner`)

| Block | What it showed | Decision | Why |
|---|---|---|---|
| Warnings: "Five rule checks" | The 5 checks, on/off switch, order, sequenced or parallel + screenshot | **Removed** | Ives: remove. It is the core of how the planner decides (our own method). |
| Warnings: "Competence matrix" | Levels training / beginner / professional, "fewer than three tasks" rule + screenshot | **Removed** | Competence levels and thresholds are our method. The benefit stays in the problem list line ("not trained"). |
| Warnings: "One problem list" | Full list of every check type | **Shortened** | Now: everything that needs attention in one list, before the crew leaves. |
| Warnings: "Conflicts & affinity" | Who should not / likes to work together | Kept | Plain benefit, no mechanism. |
| New, under warnings | — | **Added contact call to action** | "Want to see it check your own planning?" + demo button. |
| Drag: "Partial shifts" | Hours, start time, Ctrl-drag to a second job + screenshot | **Removed** | Ives: less detail on part shifts. |
| Drag: insert & push, tray, swap | Key presses (↑, Ctrl+Z, crew numbers) | **Shortened** | One benefit sentence each. |
| Contrast table row | "insert & push, partial shifts, swap, undo" | **Shortened** | "Replanning takes seconds." |
| Job card point | "Position 0 is the coach" | **Shortened** | "The crew, with the coach first." |
| Work days | "Absence for part of a day: the job splits itself" | **Shortened** | Mechanism of part shifts. |
| Crews extra | Rotation per day/week/month, intern start/end dates | **Shortened** | One line. |
| Draft invoices (block + FAQ) | "Priced with your resource and role rates" | **Shortened** | Pricing logic. Now: "No retyping." |
| Capacity | "80 to 85 % is the ideal" | **Shortened** | That number is know-how. Now: see if the week is too full. |
| Map & instructions | PDF with estimated travel time | **Shortened** | Detail, not a benefit. |
| Your words | "Elements built from code, verb and object" (text and image alt) | **Shortened** | That is the element method. |
| Roles, timeline, FAQ (other) | — | Kept | Generic. |
| Prices | none | Kept: none | No prices anywhere; demo call to action. |

### TeamPlanner for installers (`/teamplanner/installers`)

| Block | What it showed | Decision | Why |
|---|---|---|---|
| FAQ "Does it check skills…" | "Five rule checks…, switch on/off, set order" | **Replaced** | Benefit only: warns about missing training, double bookings, full van. |
| Day timeline 13:00 "Someone is only free in the afternoon" | Partial shift with hours and start time | **Removed** | Part shifts. |
| Day timeline 11:30 | Crew numbers, Ctrl+Z | **Shortened** | "Every change can be undone." |
| Day timeline 17:00 + FAQ invoices | Resource and role rates | **Shortened** | Pricing logic. |
| Comparison row "Skills and training" | "Competence matrix per person and task" | **Replaced** | "A warning when someone is not trained for the task." |

### Time Study (`/time-study`)

Ives: the page is fine, a bit long, films are OK. Only the method details were taken out.

| Block | What it showed | Decision | Why |
|---|---|---|---|
| Line balancing point + FAQ "balance loss" | Colour thresholds 20 % / 30 % | **Shortened** | Our thresholds. Now: a colour shows where the loss is. |
| Cost price point | Allowance "scored on physical load, mental load and environment" | **Shortened** | Our scoring method. Now: allowance included. |
| Films (bike light, price, first day) | — | Kept, untouched | Ives: films are OK. |
| Demo figures (€1.18 per lamp etc.) | Output of a fictional demo study | Kept | Not a P41 price; it shows the result. |

### Time Registration (`/time-registration`)

| Check | Result |
|---|---|
| What the user gets (one login for coaches, scan, live view, customer view) | Already shown that way: coach phone, QR scan, live attendance board, customer sites map. Kept. |
| Internal screens with real data | None. All screenshots come from the demo environment ("Demo Industries", fictional names). |
| Prices | None. |

### Screenshots and videos (rule 5)

Checked the TeamPlanner day view and the Time Registration board: both are demo tenants ("Groenteam Demo", "Demo Industries") with fictional names. The page copy already states this. The removed images (`rule-checks.webp`, `competence-matrix.webp`, `partial-shift.webp`) are no longer linked from any page; the files stay in `public/` so the blocks can be restored.

## B. Contact form

Server: `api/emails/lead/index.ts` + `api/lib/lead-guard.ts` + `api/lib/rate-limit.ts`. Tests: `tests/lead.test.ts` (24 tests).

1. **Honeypot**: hidden `website` field on both forms (contact page and the home/lead form). Filled = silently dropped (the bot gets "ok").
2. **Rate limit**: 3 messages per hour per IP and per email address, plus 40 per day for the whole site (protects the Resend quota). Stored in Postgres (`RateLimitHit` table, hashed keys, no IP or email in clear text). The table creates itself on first use.
3. **Time and content checks**: at least 3 seconds between page load and submit; links in the name, subject or phone; more than one link in the message; BBCode / HTML; invisible characters; mostly Cyrillic/Arabic/Chinese text; typical spam phrases (SEO services, backlinks, casino, crypto…). Posts not sent from our own pages (missing or foreign `Origin`) are dropped too.
4. **No captcha** added. Tell me if spam still gets through after a week; then we talk about one.
5. A real message still arrives (tested), and when Resend refuses a message the visitor now gets an error with the fallback email address, instead of a false "sent".

Other security fixes on the same site:
- Admin login: 10 failed attempts per IP per 15 minutes, then locked for a while.
- Removed the `'default-secret'` fallback for `JWT_SECRET` (admin routes stay closed if the variable is missing).
- Academy enrollment: names are escaped in the email (nobody can inject links into a P41 email) and enrollments are limited to 5 per hour per IP and per email.

## C. Search words and AI visibility: plan (waiting for OK, nothing built)

### 1. Target words per page (to verify with real volumes)

| Page | NL | FR | DE | EN |
|---|---|---|---|---|
| Time Study | tijdstudie, takttijd berekenen, lijnbalancering, kostprijs per stuk berekenen, werkinstructies digitaal | étude des temps, temps de cycle / takt time, équilibrage de ligne, calcul du prix de revient | Zeitstudie, Taktzeit berechnen, Austaktung / Linienabtaktung, Arbeitsanweisung digital | time study software, takt time calculation, line balancing software |
| TeamPlanner | personeelsplanning, ploegplanning, bezettingsplanning, planningssoftware buitendienst, maatwerkbedrijf planning | planification du personnel, planning des équipes terrain, logiciel de planning d'interventions | Personaleinsatzplanung, Einsatzplanung Außendienst, Kolonnenplanung | crew scheduling software, field service scheduling, workforce planning |
| Time Registration | tijdsregistratie, aanwezigheidsregistratie, prikklok app, uren registreren QR | pointage, enregistrement du temps de travail, badgeuse QR | Zeiterfassung, Anwesenheitserfassung, Stempeluhr App, QR Zeiterfassung | time registration, attendance tracking, QR time clock |

Tools: Google Search Console (free, needs access to the p41.be property: the best source, real queries we already show up for), Google Keyword Planner (free with a Google Ads account), Bing Webmaster Tools (free, also shows backlinks), Ahrefs Webmaster Tools (free, needs site verification; the free public Ahrefs pages now ask for a login), Semrush/Ahrefs paid (only if needed).

### 2. The book: visible, not hidden

Hidden text for crawlers breaks Google's spam rules (hidden text and cloaking) and can get the whole site penalised. Proposal once the PDF arrives: a glossary page per language (takt time, balance loss, cycle time, bucket brigade, poka-yoke…), 6 to 10 articles built from the chapters, and a questions-and-answers block per tool page. All visible, all linked from the tool pages.

### 3. Easy for AI tools to read

Already in place: JSON-LD per tool page (`*.jsonld.ts`), sitemap (`/sitemap.xml`), `llms.txt`, prerendered HTML, a "what is it, who is it for" FAQ answer per tool. To add: a first paragraph on each tool page that answers "what is it, for whom" in one sentence (TeamPlanner and Time Study open with a slogan now), `FAQPage` JSON-LD for the new Q&A blocks, and the glossary in `llms.txt`.

### 4. Languages

EN, NL, FR and DE all exist for the three tool pages and the installers page. The TeamPlanner app itself is only Dutch and English (the pages say so). Films have English voice-over with Dutch subtitles: FR and DE subtitles are missing.
