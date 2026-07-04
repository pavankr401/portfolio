# Portfolio

Static single-page portfolio, published via GitHub Pages at
`https://pavankr401.github.io/portfolio/`.

## Structure

- `index.html` — page shell (hero, about, projects container, footer).
- `assets/style.css` — all styling (light/dark aware via `prefers-color-scheme`).
- `assets/projects.js` — the list of projects. **This is the only file you need to
  edit to add a new project.**
- `assets/script.js` — renders `PROJECTS` into cards on the page. No edits needed
  when adding projects.

## Adding a new project

Open `assets/projects.js` and append an object to the `PROJECTS` array:

```js
{
  name: "Project Name",
  status: "live", // "live" | "in-progress" | "archived"
  description: "One or two sentences about what it does.",
  tags: ["Tech", "Stack", "Here"],
  repoUrl: "https://github.com/pavankr401/project-repo",
  liveUrl: "https://example.com" // or null if there isn't one
}
```

The grid re-renders automatically — no HTML changes required.

## Local preview

Just open `index.html` in a browser, or serve the folder with any static file
server (e.g. `npx serve .`).
