# TP 1: a first screen

## Questions

**Question 1. `node_modules/` is not on GitHub. How does someone who clones the project get it back?**

They run `npm install` in the project folder. `node_modules/` is listed in `.gitignore`, but `package.json` and `package-lock.json` are in the repository and say exactly which libraries and versions to download.

**Question 2. Which files remain in `src/app` after the reset, and what does each do?**

- `index.tsx`: the home screen, shown at the address `/`.
- `_layout.tsx`: the frame around the screens. It places them in a `Stack`, which gives the header and the navigation between screens.

**Question 3. What error appears when words are placed directly inside `<View>`? What rule does it give?**

On Android: `Text strings must be rendered within a <Text> component.`
In the browser the text still shows, but the console says: `Unexpected text node: Hello from campus. A text node cannot be a child of a <View>.`

The rule: every piece of text must be inside a `<Text>` component. A `<View>` is only a container.

For the second change (`<div>` instead of `<View>`), the browser accepts it because `div` is an HTML tag, but Android has no component with that name, so the app crashes there.

**Question 4. What is `keyExtractor` for? What if two items have the same id?**

It gives React a unique key for each row, so that it knows which row is which when the list changes and only redraws what is needed. If two items have the same id, React warns `Encountered two children with the same key`, and rows may be duplicated, left out or updated wrongly.
