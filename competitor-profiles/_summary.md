# Competitor SEO gap report: Belgium, Netherlands, Germany

Generated 2026-11-29. Depth: quick scan (homepage plus 1–2 key pages per competitor).
Sources: 61 searches in Dutch, French, German and English, and 16 scanned competitors. Raw notes are in `raw/`.

**Limits:** the search tool runs from the US, so this is relevance, not a measured google.be/.nl/.de ranking.
No traffic, search-volume or backlink tool was connected, so those numbers are left out, not guessed.
"Not observed" means "not seen on the pages checked", not "absent".

## 1. Main finding

**p41.be was not seen in any result, in any language, in any of the three markets.** The main cause is technical:
Google sees only the English site. The Dutch copy already exists in the code, but it's a browser-side toggle
(`localStorage`) with no URL of its own, and there is no French or German at all. Every serious competitor uses
language folders (/nl/, /fr/, /de/) with translated slugs and hreflang.

The second finding is good news: **the core searches have little commercial competition.** "tijdstudie",
"lijnbalancering", "étude des temps" and "Zeitstudie Software" return mostly academic PDFs, time-tracking tools
(attendance, not industrial engineering) and glossaries. A practical page from a firm with 30 years on the shop
floor can compete there.

## 2. Competitors by P41 product line

| P41 line | BE | NL | DE |
|---|---|---|---|
| Consultancy and Academy | kaizen.com (BE page in English only), orsys.fr/belgique (courses held in Paris or remote) | kaizen.com/nl, symbol.nl (LSS from €3,995, accredited) | kaizen.com/de, refa.de (public prices, Green Belt €3,590) |
| Time Study software | symestic.com (calculators), azumuta.com (work instructions only) | symestic, azumuta | taktiq.de (owns "Austaktung", car makers), symestic; ORTIM/PROCESS TM could not be fetched |
| TeamPlanner | teamleader.eu (work orders from €20/month), traxgo.be | out-smart.com (public annual prices, sector pages) | craftboxx.de (€15.99/user/month, comparison pages) |

Kaizen Institute is the one competitor present in all three markets. It showed up in 20 of 57 topic searches.

## 3. What competitors have and P41 doesn't (observed)

| Asset | Who has it | P41 today |
|---|---|---|
| Indexable local-language URLs with hreflang | all 16 | English only |
| Free calculators (takt time, cost per piece, line balancing) with a worked example and FAQ | Symestic (14 tools; ranks #1 for "kostprijs per stuk berekenen") | none |
| "What is X / X vs Y" explainers, 1,000–2,000 words, question-style H2s | Kaizen, Symestic, Azumuta | 5 short English blog posts |
| Course pages with price, dates, location, certificate, reviews | Symbol, Orsys, REFA | course pages exist, but at opaque ID URLs (`/academy/cmp4go…`) and in English only |
| Public pricing and a free trial for planning software | Teamleader, OutSmart, Craftboxx | not observed |
| Sector pages (installers, technicians) | OutSmart, Teamleader | none |
| Comparison pages | Craftboxx (against 6 rivals) | none |
| German legal set (Impressum, Datenschutz, AGB, hosting statement) | all DE sites | not applicable yet (no German site) |

**Where P41 is already stronger:** films with transcripts and VideoObject schema (no competitor scanned had this);
a named founder with 30 years' experience (Kaizen's articles carry no author or date); and a combined offer of
time study, line balancing and cost price per unit in one tool (Azumuta has no time study; Taktiq targets car makers).

## 4. Keywords to target

- **NL/BE (Dutch):** tijdstudie, tijdstudie uitvoeren, tijdstudie software, lijnbalancering (software), yamazumi,
  takttijd berekenen, kostprijs per stuk berekenen, werkinstructies software, productie efficiëntie verhogen,
  lean consultant productie, lean six sigma green belt opleiding, ploegplanning / werfplanning software,
  planning software buitendienst monteurs.
- **BE (French):** étude des temps, chronométrage industriel, logiciel chronométrage, équilibrage de ligne,
  consultant lean Belgique, formation lean six sigma Belgique, logiciel planification équipes terrain.
- **DE:** Zeitstudie (Software), Zeitaufnahme, Vorgabezeit ermitteln, Austaktung / Linienabtaktung, Taktzeit
  berechnen, Taktzeit vs. Zykluszeit, Stückkosten berechnen, digitale Arbeitsanweisung, Ausschuss reduzieren,
  Lean Six Sigma Green Belt Schulung, Einsatzplanung Monteure, Plantafel Handwerk.

Wording rule for every language: describe P41's own method in vendor-neutral terms (e.g. "Standardzeiten aus
eigenen Zeitstudien"). Never name or show MTM-UAS, BSI or code tables.

## 5. Prioritised improvements

| # | Improvement | Impact | Effort | Notes |
|---|---|---|---|---|
| 1 | **Indexable Dutch site**: `/nl/` routes, prerendered, hreflang (en, nl, nl-BE, x-default), self-canonicals, NL sitemap entries, `<html lang>` per page | Very high | Medium | Dutch copy already exists for most pages; mainly routing and SEO plumbing |
| 2 | **Readable course URLs**: `/academy/lean-six-sigma-green-belt` instead of `cmp4go…`, with Course schema, price, format, location, FAQ | High | Low–medium | Needs a slug field in the DB, with redirects from the old URLs |
| 3 | **Free calculators**: takt time, line balancing (minimum stations / balance loss), cost price per unit, in EN and NL, each with a formula in text, a worked example and FAQ schema, linking to Time Study | High | Medium | Strongest link-earning format observed; "kostprijs per stuk" has no production tool ranking |
| 4 | **Pillar guides**: "Tijdstudie uitvoeren: stap voor stap", "Lijnbalancering met Yamazumi", "Takttijd vs cyclustijd vs doorlooptijd", bylined by Ives with dates | High | Medium (writing) | Thin, academic SERPs |
| 5 | **TeamPlanner landing pages** for installers and crews, with pricing or a trial path and an FAQ | Medium | Medium | Needs a pricing decision from you |
| 6 | **German section** `/de/`: 4 product pages, Impressum/Datenschutz, one calculator, 3–5 articles | High (DE) | High | Needs a native-quality German translation, not machine output |
| 7 | **French section** `/fr/` for Wallonia/Brussels | Medium | High | Same: translation needed |
| 8 | Organization schema: `areaServed` BE, NL, DE; `availableLanguage` per real language | Low | Very low | Quick win |
