# Changes

Add a new entry at the top of "Completed" for every change. Move items from "Still to do" when they are finished.

## Completed

### 2026-12-07
- Connection map: removed hover scale to stop node jitter; fixed panel height.
- Archive: cards open an expanded popup over a blurred backdrop.
- Planner: 27 image combinations and 27 weak points, keyed by population, goal and priority.
- Planner: starts with nothing selected; Reset clears all choices.
- Hero: phone layout moved to a background-style skyline.

### Earlier
- Hero, intro, six systems grid, connection map, archive, closing section, footer.
- Desktop images moved to `public/` so they load on Vercel.
- Deployed on Vercel from the `main` branch.

## Still to do
- [ ] Phone: confirm the hero headline and button spacing on 375px and 390px screens.
- [ ] Phone: check every section at 375px for overlaps.
- [ ] Planner: test all 27 combinations on desktop and phone.
- [ ] Connection map: confirm no vibration on phone.
- [ ] Figures: re-check the source link for each stat in the intro.
- [ ] Remove any unused files in `src/` and `public/`.
- [ ] Add an accessibility pass (contrast, focus states, keyboard use).

## Entry format
```
### YYYY-MM-DD
- What changed, and which file or section it affects.
```