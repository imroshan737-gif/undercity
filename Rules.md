# Rules

1. **Accuracy first.** Every number, statistic or claim needs a source. Add the source link in the code or the README.
2. **Desktop is the reference.** Do not change desktop layout unless the change is discussed first. Phone fixes must use the `max-md:` prefix so they don't affect desktop.
3. **Keep data in `src/data/`.** Text, scenarios, planner weak points and network data do not go inside components.
4. **One change per pull request.** Keep the diff small and focused.
5. **Keep the copy clear.** Write short, plain sentences. No buzzwords. First person is used only in the intro and closing.
6. **Images:** WebP, under 250 KB, lowercase file names, stored in `public/`. File names must match the code exactly.
7. **No emojis as icons.** Use the existing icon set.
8. **Run `npm run build` before you commit.** A failing build is never merged.
9. **Update `changes.md` in the same pull request** as your change.