# Blue Sapphire Equities website: rebuild handoff (Astro)

This is a content and functional brief for building the BSE website in Astro. It says what the site needs and nothing about how it should look.

**Imagine the design from scratch. Do not reference or reuse any existing code, styling, or layout in this repo.** Only the data files in `data/` and the images in `assets/` are inputs. Full creative freedom on structure, look, and feel.

## What BSE is

Blue Sapphire Equities (BSE) is Miami University's student-managed equity portfolio, housed in the Gamma Chi chapter of Alpha Kappa Psi. It was reestablished in 2020. Members work in industry teams to find and evaluate investments, run financial analysis, and make buy, sell, or hold decisions. Motto: **"Raise voices, not hands."** It means members share ideas instead of deferring to the majority or to authority, because diverse perspectives make better investment decisions and reduce risk.

## Fixed constraints

- Brand blue is **#158FCA**. The logo (`assets/logo.png`) stays.
- All content lives in `data/*.json`. Pages read from those files, so a non-developer can update the site by editing JSON. Move the files into the Astro project as content collections or imports, and keep the shapes close to what is there.
- Keep a visible **draft bar** on every page while the site is a draft, and keep `noindex` (meta tag and `robots.txt`). A single flag should turn both off at launch.
- Do **not** touch the real domain `bluesapphireequities.com`. It runs on Squarespace. This site deploys to a Vercel preview URL only.
- Static output. No database, no accounts, no backend.
- Mobile friendly, accessible (alt text, real headings, keyboard navigation), fast.

## Pages and sections

### 1. Home
- Name, motto, one-line description of BSE.
- Short about and mission text (draft copy in `data/site.json`).
- The four things BSE does: weekly meetings, industry teams, new member education, report generation (copy in `site.json`).
- A few facts: founded 2020, number of industry groups, performance claim (see open questions).
- Ways to reach Recruiting, Reports, and Team.

### 2. About
- Mission and the meaning of "Raise voices, not hands".
- How the firm works: weekly meetings, how a pitch becomes a buy, sell, or hold vote, how industry teams are organized.
- Relationship to Alpha Kappa Psi, Gamma Chi chapter, and Miami University.
- Optional: a letter from the Managing Directors (the old site had one from Declan Brennan, who is no longer a current MD, so this needs new text or should be dropped).

### 3. Executive team
Six people, in this order, from `data/exec.json`:

| Name | Role |
|---|---|
| Adam Zinser | Managing Director |
| Ryan Barone | Managing Director |
| Ava Zerrillo | Executive Vice President |
| Jack Barrett | Portfolio Manager |
| Jacksen Bice | Corporate Relations |
| Zach Shawberry | New Member Education |

- Real headshots are in `assets/team/` (one per person). If a photo fails to load, handle it gracefully, never show a broken image.
- Each person can have an optional short bio and LinkedIn link. None is written yet, so leave the fields empty and hide them when empty.

### 4. Members, by industry group
- The full roster is **48 members** (`data/members.json`). Some entries have `partialName: true`, meaning the last name is still missing. List them as given.
- Members are shown grouped by industry team. Group assignments in `data/groups.json` are **placeholders** (dealt round-robin as sample data). Do not present them as real. Keep the placeholder flag in the data, and have the page show a visible "assignments pending" note while the flag is set.
- Groups confirmed on the current public site: **Industrials, Consumer Staples, Technology, Energy & Utilities, Healthcare**. The sixth group is unknown (see open questions). Show it as "TBD" until named.
- Each group has a one-sentence description (placeholder text now) and its member list. Each group page or section should also show that group's pitches and holdings, filtered by `industry` id.
- A member has a name and an optional role (default "Member"). Optional later: graduation year, major, LinkedIn.

### 5. Stock pitches
- Library of completed firm pitches from `data/pitches.json`: ticker, company, industry group, date, recommendation (Buy, Hold, or Sell), presenter, summary, optional link to the deck or PDF.
- Filter by industry group and by recommendation. Sort newest first.
- **All current entries are placeholders.** Mark them clearly as sample data until replaced.

### 6. New member pitches
- Every new member completes a stock pitch during new member education. This section is a study library of them, from `data/new-member-pitches.json`: member, ticker, company, industry, recommendation, a one-line "what this pitch teaches" takeaway, and optional link.
- Grouped by pitch class (for example "Fall 2026").
- All current entries are placeholders.

### 7. Holdings
- Current portfolio from `data/holdings.json`: ticker, company, industry group, weight, entry date or price, plus an "as of" date.
- The as-of date must be visible. Stale holdings shown without a date are worse than none.
- Placeholder data now. Show a clear sample-data notice while `placeholder` is true.
- Performance numbers (returns vs. S&P 500) only if Ryan supplies real figures.

### 8. Reports
Eight PDFs, from `data/reports.json`. The files are currently hosted on the old Squarespace site. Treat those URLs as temporary and plan to move the PDFs into this repo (`/public/reports/`) so they survive the old site going away.

1. Spring '24 Semester Report
2. Fall '24 Semester Report
3. China's Real Estate Growth Report
4. Presidential Policy Report
5. Monetary Policy Impact Report
6. Presidential Market Impact Report
7. AI Market Report
8. EV Market Report

Each entry needs a title, a link, and ideally a date and one-line description (not written yet).

### 9. Recruiting and contact
- Who can join and how: BSE is part of Alpha Kappa Psi at Miami University. Exact eligibility, recruitment timeline, application steps, and info-session dates are **not yet written**, so build the section with placeholders.
- What new members go through: the new member education program, ending in their own stock pitch.
- Contact: LinkedIn (https://www.linkedin.com/company/82801759/). A contact email and Instagram handle are needed (see open questions). No contact form is needed; a mailto link is enough.
- Corporate Relations contact (Jacksen Bice) for outside partners, speakers, and alumni.

### 10. Footer and site-wide
- Logo, navigation, LinkedIn link, "Gamma Chi, Alpha Kappa Psi, Miami University".
- A short disclaimer: this is a student organization, content is educational, nothing here is investment advice.
- Draft bar (see constraints).
- 404 page.

## Data model notes
- `industry` fields in pitches, new-member pitches, and holdings are group ids that must match an `id` in `groups.json`. Validate this at build time and fail the build on a mismatch.
- `placeholder: true` in a data file means every record in it is fake. The UI must surface that visibly.
- Adding a member, pitch, holding, or report should only require editing JSON (and dropping in a file for a photo or PDF).

## Open questions for Ryan

1. **Sixth industry group.** The current public site lists five (Industrials, Consumer Staples, Technology, Energy & Utilities, Healthcare). Ryan believes there are six. What is the sixth?
2. **Real group assignments.** Which of the 48 members are in which group? Who leads each group? Also the 5 members whose last names are still missing.
3. **Real pitches.** The firm's actual completed pitches (ticker, date, recommendation, presenter, deck link).
4. **Real holdings.** Current positions, weights, entry data, and the as-of date. Also whether holdings should be public at all.
5. **New member pitches.** Which class, and whether new members have agreed to have their pitch published.
6. **Performance claim.** The old site says BSE beat the S&P 500 by about 4% per year on a 5-year average. Is that still true, and what is the source and date? Leave it out if it cannot be backed up.
7. **Recruiting details.** Eligibility, timeline, application link, and info-session dates.
8. **Contact details.** A public email address, Instagram handle, and whether the exec bios and LinkedIn links should be shown.
9. **Managing Director letter.** Write a new one or drop the section.
10. **Report PDFs.** Can someone get the eight files so they can be hosted in this repo? Dates and one-line descriptions for each.
11. **Launch.** When this replaces the Squarespace site, who handles the domain change, and when do `noindex` and the draft bar come off?
