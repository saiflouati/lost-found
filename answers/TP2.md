# TP 2: several screens

## Questions

**Question 1. What does the red underline on `STARTER_ITEMS` say, and why?**

`Property 'claimed' is missing in type '{ id: string; title: string; place: string; }' but required in type 'Item'.`

`claimed` was added to the `Item` type as a required field, but the items written in `index.tsx` do not have it. TypeScript compares each object with the type and reports the missing field before the app even runs.
