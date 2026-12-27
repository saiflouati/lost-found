# TP 1: a first screen

## Questions

**Question 1. `node_modules/` is not on GitHub. How does someone who clones the project get it back?**

They run `npm install` in the project folder. `node_modules/` is listed in `.gitignore`, but `package.json` and `package-lock.json` are in the repository and say exactly which libraries and versions to download.

**Question 2. Which files remain in `src/app` after the reset, and what does each do?**

- `index.tsx`: the home screen, shown at the address `/`.
- `_layout.tsx`: the frame around the screens. It places them in a `Stack`, which gives the header and the navigation between screens.
