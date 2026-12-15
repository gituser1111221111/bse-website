# Blue Sapphire Equities website

Static site, no build step, no backend. Deploy on Vercel as-is (framework: Other, no build command, output = repo root).

- Content: `data/*.json` (members/groups, pitches, new-member pitches, holdings, exec, reports, site text). Edit these, not the HTML.
- Look: `css/theme.css` (colors, fonts, radius) and `css/style.css` (layout).
- Everything marked PLACEHOLDER is fake and must be replaced before launch.
- Preview locally: `python3 -m http.server` then open http://localhost:8000
