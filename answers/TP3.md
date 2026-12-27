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

The emulator does not run on my laptop, so this was tested in the browser with a simulated position: `📍 6.52440, 3.37920`

The first number is the latitude (north or south of the equator) and the second is the longitude (east or west of Greenwich). That is the order used in `add.tsx`: `coords.latitude`, then `coords.longitude`.

**Question 6. Which apps does the share sheet offer? Why does an item saved without a location show no map link?**

Not observed: the emulator does not run on my laptop. The list is not written in the app. `Share.share()` opens the system's own share sheet, which offers the apps installed on the phone that accept text, such as messages or email, so it changes from one phone to another.

An item saved without a location has no `latitude`. The link is only drawn if `item.latitude !== undefined`, so nothing appears for that item.

**Question 7. What does the app show instead of crashing when Location is denied? Which lines of `add.tsx` handle it?**

It shows an alert, `Location access was refused.`, and the form stays usable: the item can still be saved without a position. These lines, at the start of `useMyLocation()`, handle it:

```tsx
const { status } = await Location.requestForegroundPermissionsAsync();
if (status !== 'granted') {
  Alert.alert('Location access was refused.');
  return;
}
```

The `return` stops the function before it asks for the position.

## Final questions

**1. What is the difference between `npx expo install` and `npm install`?**

`npm install` takes the latest version of a library. `npx expo install` takes the version that matches the project's Expo SDK, which avoids incompatible native code. It uses npm for the download itself.

**2. Why does the app ask for a permission before using the camera or the location?**

They reveal private things: what is around the user and where the user is. Android and iOS block them until the user agrees, and the user can refuse or change their mind later in the settings. The app must therefore also work when the answer is no.

**3. Name two things this app can do that a website on the same phone could not do as easily.**

- Open from its own icon and show the saved reports without a connection.
- Keep photos in its own folder on the device, for as long as the app is installed.

## Bonus

`src/photos.ts` uses `expo-file-system` to copy the chosen photo from its temporary address into the app's document folder. `save()` in `add.tsx` calls it and stores the address of the copy. In the browser there is no such folder, so the address is kept as it is.
