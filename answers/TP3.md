# TP 3: device features and saved data

## Questions

**Question 1. Which versions of the three libraries were installed?**

- `expo-image-picker`: `~58.0.10`
- `expo-location`: `~58.0.24`
- `@react-native-async-storage/async-storage`: `2.2.0`

**Question 2. What would happen without the `loaded` check?**

When the app starts, `items` is an empty array and reading the device takes a moment. Without the check, the second `useEffect` would run at once and write `[]` over the saved list before it is read. The reports could be lost at every start.

**Question 3. What does `result.canceled` contain if the gallery is closed without choosing anything?**

It contains `true` (and `result.assets` is `null`). The code tests `if (!result.canceled)`, so nothing changes and the form keeps its previous photo, if there was one.

**Question 4. Why does the camera ask for permission, while the gallery picker does not?**

With the camera, the app would get access to a sensor that can film the user, so the system asks first. The gallery picker is a screen of the system itself: the user picks a photo there, and the app receives only that photo. It never sees the rest of the gallery, so choosing the photo is already the permission.

**Question 5. Which two numbers are shown?**

TODO, from the emulator: `📍 ........, ........`

The first number is the latitude (north or south of the equator) and the second is the longitude (east or west of Greenwich). That is the order used in `add.tsx`: `coords.latitude`, then `coords.longitude`.

**Question 6. Which apps does the share sheet offer? Why does an item saved without a location show no map link?**

TODO, from the emulator, apps offered: ........

An item saved without a location has no `latitude`. The link is only drawn if `item.latitude !== undefined`, so nothing appears for that item.
