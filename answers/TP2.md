# TP 2: several screens

## Questions

**Question 1. What does the red underline on `STARTER_ITEMS` say, and why?**

`Property 'claimed' is missing in type '{ id: string; title: string; place: string; }' but required in type 'Item'.`

`claimed` was added to the `Item` type as a required field, but the items written in `index.tsx` do not have it. TypeScript compares each object with the type and reports the missing field before the app even runs.

**Question 2. What do the counter line and the footer show? Where does the word in the footer come from?**

The counter shows `3 items reported · 2 still waiting for their owner`, because the USB-C charger is already claimed. The footer shows `Running on android` on the emulator and `Running on web` in the browser. The word comes from `Platform.OS`, which React Native sets to the system the app is running on.

**Question 3. How does the home screen know about the new item?**

Both screens use the same context. `add.tsx` calls `addItem()`, which changes the `items` state kept in `ItemsProvider`. The provider sits above all the screens, so React redraws every component that calls `useItems()`, including the home screen, with the new list.

**Question 4. How does this screen know which item to show?**

The id is in the address: tapping a card opens `/item/<id>`. The hook `useLocalSearchParams()` reads that id, then `items.find(...)` looks for the item with the same id in the context.

**Question 5. What changed on the card and in the counter line? What would a classmate see on an iPhone?**

The card becomes paler and shows `✓ Claimed`, and the number of items still waiting goes down by one, while the total stays the same. On an iPhone, the same `<Switch>` appears as Apple's own switch: a wide rounded pill that turns green, with a white circle. React Native uses the real control of each system.

**Question 6. What does the browser show for `/item/999`? Does the confirmation dialog appear in the browser?**

It shows `This item does not exist (anymore).` with a link `Back to the list`, because `items.find(...)` finds nothing and the screen handles that case. The confirmation dialog does not appear in the browser: pressing Remove does nothing there, because `Alert.alert` only works on Android and iOS.

## Navigation map

```text
                    +--------------------------------+
                    |  Home  "/"  (index.tsx)        |
                    |  context: items                |
                    +--------------------------------+
                      |        ^          |        ^
        press         |        |   tap    |        |  back arrow,
   "+ Report an item" |        |  a card  |        |  confirm Remove (router.back()),
                      |        |          |        |  "Back to the list" (unknown id)
                      v        |          v        |
     +---------------------------+   +--------------------------------------+
     |  Report  "/add" (add.tsx) |   |  Item  "/item/[id]" (item/[id].tsx)  |
     |  context: addItem         |   |  context: items, toggleClaimed,      |
     +---------------------------+   |           removeItem                 |
                      |              +--------------------------------------+
                      |
                      +--> back to Home: Save (router.back()) or back arrow
```

## Final questions

**1. Why did the list have to move from `index.tsx` into a context?**

State written inside `index.tsx` belongs to that screen only. The report screen must add items and the item screen must read, change and remove them. The context keeps one list above all the screens, so they all share the same data.

**2. What do the square brackets in `item/[id].tsx` mean?**

They mark a dynamic part of the address. One file handles `/item/1`, `/item/2`, `/item/42` and so on, and the actual value is available under the name `id`.

**3. What does `router.back()` do to the stack?**

It removes the top screen from the stack, which reveals the screen just below it.

## Bonus

A search field above the list keeps its text in `useState`. The `FlatList` receives `items.filter(...)`, which compares titles in lower case with `.toLowerCase().includes(...)`. If nothing matches, the list says so.
