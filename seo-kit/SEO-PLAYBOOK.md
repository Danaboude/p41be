# SEO and AI-search playbook

Use this on any website: **test, plan, fix, retest**. Copy the whole `seo-kit` folder to the other project.

| File | What it does |
|---|---|
| `SEO-PLAYBOOK.md` | This guide |
| `seo-check.mjs` | Checks every page of a site. No install, only Node 22 or newer |
| `serve.mjs` | Shows a finished static build on localhost, so you can test before you publish |
| `forbidden.example.txt` | Example of words that may not appear on a site |

## Quick start with Claude Code

Copy the folder into the project, then paste this. Change the two values.

> Read `seo-kit/SEO-PLAYBOOK.md` and follow it for **https://www.example.com**. Site rules: **[words, prices or claims that may not appear, or "none"]**. Run all tests on the live site first and save the results. Give me the plan, fix what is in the code, then run the same tests again until there are no errors. Do not send real forms, do not publish and do not commit without asking me. Write the result in `seo-audit/AUDIT-<date>.md`.

## 0. Before you start

Write down:

- The real address, with or without `www`, and all languages.
- How the site is built (static, server, WordPress, Shopify) and the build command.
- **Site rules**: words, prices, client names or claims that may not appear. Put them in a file, one per line, like `forbidden.example.txt`.
- What a form does when it is sent. Never send a real test message without permission.
- Only test sites that you own or may test.

## 1. Tools from GitHub

Checked in December 2026. Look at each repository again before you use it: is it still maintained, and what does its install script do?

| Tool | Use it for |
|---|---|
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | Claude Code skills: full audit, structured data, AI search, access for AI bots |
| [seo-skills/seo-audit-skill](https://github.com/seo-skills/seo-audit-skill) (SEOmator) | One score out of 100 from almost 400 rules, for the whole site |
| [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) | Speed, accessibility and SEO per page, in a real browser |
| [JustinBeckwith/linkinator](https://github.com/JustinBeckwith/linkinator) | Broken links |
| `seo-check.mjs` in this folder | What the others miss: forms that send nothing, languages that do not link back, schema ids that point nowhere, your own forbidden words |

Install the tools outside your project, so they do not end up in its `package.json`:

```powershell
mkdir $HOME\seo-tools; cd $HOME\seo-tools; npm init -y; npm install @seomator/seo-audit linkinator lighthouse --ignore-scripts
```

`--ignore-scripts` stops install scripts from running. SEOmator then has no local database, so always add `--no-save`.

## 2. Test (baseline)

Save every result. Without a baseline you cannot prove that something got better.

**Whole site, about a minute:**

```powershell
node seo-kit/seo-check.mjs https://www.example.com --forbid seo-kit/forbidden.txt --out seo-audit/raw/check-before.json
```

**Score, a few minutes. Run it in the background:**

```powershell
npx seomator audit https://www.example.com --crawl -m 200 --concurrency 5 --no-save -f json -o seomator-before.json
```

**Speed and accessibility.** Test one page of each type (home, product, article, form). One at a time, because two at once make each other slower:

```powershell
npx lighthouse https://www.example.com --output=json --output-path=home-before.json --chrome-flags="--headless=new"
```

**Broken links:**

```powershell
npx linkinator https://www.example.com --recurse --concurrency 10
```

**AI search**, in Claude Code with claude-seo installed: `/seo geo https://www.example.com`

**By hand:**

- Send nothing, but open every form. Is there a real submit action behind the button? Is there an error message when sending fails?
- Search Console: which pages are not indexed, and which searches show the site. No tool can replace this data.

## 3. Plan

Put every finding in one of three lists.

**A. Fix now**

| Order | What | Why first |
|---|---|---|
| 1 | Forms or buttons that do not work | You lose customers today |
| 2 | Pages that cannot be found: `noindex`, robots.txt, wrong canonical, 404, server errors | Nothing else matters if a page is not indexed |
| 3 | Text that is only there with JavaScript | Most AI crawlers do not run it |
| 4 | Titles, descriptions, one H1, language links | Decide what people see in the results |
| 5 | Structured data: organisation, breadcrumbs, article, product | Helps machines understand who and what |
| 6 | Accessibility: labels, contrast, heading order | Better for people, and AI agents read the same structure |
| 7 | Speed: large images, slow scripts | LCP under 2.5 s, CLS under 0.1, INP under 200 ms |
| 8 | Sitemap dates, llms.txt | Small |

**B. For the owner**: things that need a person, such as a photo, a login, a real review or a business decision.

**C. Not doing, and why.** Tools also complain about things that are fine. Write the reason down, so nobody looks at it again next time.

Write each point like this:

| Problem | Pages | Proof (tool or link) | Fix | File | Done when |
|---|---|---|---|---|---|

## 4. Fix

- Fix the shared part (layout, SEO service, template), not every page by itself.
- **Never invent** ratings, reviews, prices, dates, authors or numbers to please a tool. Fake structured data can get a Google penalty.
- Keep structured data the same as the text people see.
- A date in the sitemap must be the real date of the last change of that page.
- Do not write a page only for a keyword. One good page is better than ten thin ones.

### What helps with AI search

Google says that good SEO is what counts for its AI answers too. There is no secret file. What does help:

- The answer is in the HTML, in the first paragraph under a clear heading.
- Facts with a number, a source and a date. Show who wrote it and why they know.
- The company name, address and founder are the same everywhere: site, LinkedIn, Google Business Profile.
- robots.txt does not block the search bots: `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Bingbot`, `Googlebot`. Training bots such as `GPTBot` and `CCBot` are a separate choice for the owner.
- `llms.txt` is optional. Google does not use it.

## 5. Retest

Use the **same tools, the same options and the same pages**. For a static site you can do this before you publish:

```powershell
node seo-kit/serve.mjs dist/my-site 4301
```

```powershell
node seo-kit/seo-check.mjs http://localhost:4301 --origin https://www.example.com --forbid seo-kit/forbidden.txt --out seo-audit/raw/check-after.json
```

Compare a local build with a local build. A local copy has no hosting headers or redirects, so its score differs from the live site.

It is finished when:

- [ ] `seo-check.mjs` gives 0 errors, and each warning is fixed or explained in list C
- [ ] The SEOmator score did not go down in any category without a reason
- [ ] Lighthouse is not lower on any page type
- [ ] 0 broken links
- [ ] The project's own tests pass
- [ ] Every changed form was tried in a browser with the request blocked: empty, success and failure
- [ ] The pages look right on a phone and on a computer
- [ ] After publishing: run the same commands on the live site, then send the sitemap in Search Console

Rankings and AI answers take weeks. Check Search Console again after 4 to 6 weeks.

## 6. Traps

| Trap | What to do |
|---|---|
| Status 0 or a timeout is reported as a broken link | Open it with `curl` first. Often two crawlers were running, or your own connection was slow |
| The site seems slow | Test a second site or a static page. Is that slow too? Then it is your connection |
| The retest shows old results | Restart the local server or check that it does not keep old files |
| Social sites, Vimeo and LinkedIn give 401, 403 or 999 | They block robots. Check by hand |
| Lighthouse gives a different speed each time | Run it 3 times and use the middle one. Do nothing else on the computer |
| "No skip link" on a site with `<base href>` | Tools look for `#main`. With a base address the link needs the full path, and that is correct |
| The sitemap is made by a server function | It is not in the static build, and on localhost the checker only reports that as info. Generate or copy `sitemap.xml` into the build folder first |
| A build stops with a timeout | The build may read from a live API. Check your connection and build again |
| A tool wants ratings, a search box or prices in the schema | Only add them if they are really on the page |
| A tool says that something is missing which is there | Look at the page source. Tools make mistakes too |
| The score is 100 but there are no customers | The score measures technique. Test the forms, and read the pages as a customer |

## 7. Report template

Save as `seo-audit/AUDIT-<date>.md`:

```markdown
# SEO audit [site], [date]

## Result
| Test | Before | After |
|---|---|---|

Tested on: [live / local build]. Not tested: [what and why].

## Fixed
| Problem | Pages | Fix | File |
|---|---|---|---|

## For the owner
1.

## Not doing, and why
| Point | Reason |
|---|---|
```
