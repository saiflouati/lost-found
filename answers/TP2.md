# TP 2: several screens

## Questions

**Question 1. What does the red underline on `STARTER_ITEMS` say, and why?**

`Property 'claimed' is missing in type '{ id: string; title: string; place: string; }' but required in type 'Item'.`

`claimed` was added to the `Item` type as a required field, but the items written in `index.tsx` do not have it. TypeScript compares each object with the type and reports the missing field before the app even runs.

**Question 2. What do the counter line and the footer show? Where does the word in the footer come from?**

The counter shows `3 items reported · 2 still waiting for their owner`, because the USB-C charger is already claimed. The footer shows `Running on android` on the emulator and `Running on web` in the browser. The word comes from `Platform.OS`, which React Native sets to the system the app is running on.
