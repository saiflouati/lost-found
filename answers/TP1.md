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

**Question 5. What does the counter show before and after? What happens to the two fields, and which lines cause it?**

It goes from `3 items reported` to `4 items reported`. Both fields become empty again because of these two lines at the end of `addItem()`:

```tsx
setTitle('');
setPlace('');
```

The fields display the state (`value={title}` and `value={place}`), so emptying the state empties the fields.

**Question 6. Why `setItems([newItem, ...items])` and not `items.push(newItem)`?**

React redraws the screen when it receives a new value through `setItems`. `push` changes the existing array without telling React, and the array is still the same object, so React sees no change and the screen is not updated. `[newItem, ...items]` creates a new array with the new item first, followed by the old ones.

**Question 7. What does the screen show with an empty list? Why is it useful?**

It shows `0 items reported`, the form, and the text `Nothing reported yet.` where the list would be (`ListEmptyComponent`). Without that text, the user would see a blank area and could think that the app is broken or still loading.

**Question 8. One visual difference between the emulator and the browser.**

In the browser, a dark outline appears around the text field being typed in. It is added by the browser itself, and Android does not draw it.

## Final questions

**1. What is the difference between a prop and state?**

A prop is a value given to a component by its parent, and the component cannot change it: `ItemCard` receives `title` and `place`. State is a value the component keeps itself and can change with its setter: `items` in `Index`. Changing state redraws the screen.

**2. Why must every piece of text be inside `<Text>`?**

React Native has no HTML: each component becomes a native Android or iOS view. Only the native text view behind `<Text>` can draw characters and use text styles such as `fontSize`. A `<View>` only handles layout, so loose text inside it causes an error.

**3. What does `FlatList` do better than writing the cards one by one?**

It builds the cards from an array, so the screen follows the data whatever its length. It only draws the rows on or near the screen, which keeps long lists fast. It also handles scrolling, separators and the empty message.

## Bonus

A long press on a card removes the item. The card is wrapped in a `Pressable` with `onLongPress`, and `removeItem()` builds a new list with `items.filter(...)`. The code is in the commit "TP1-BONUS" (TP 2 later replaces it with a Remove button on the item page).
