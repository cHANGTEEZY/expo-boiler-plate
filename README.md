# Roam

A guest-friendly travel demo built with Expo SDK 59, Expo Router, React Native 0.89, HeroUI Native and Uniwind. It runs with [bundled photos](assets/stays/README.md) and fictional stays. No backend is required to explore.

## Run locally

Install dependencies with `bun install`. Use `bun run ios` or `bun run android` to build and launch a native app. Use `bun start` for Metro if a compatible build is already installed. Use `bun run web` for the browser.

To enable the optional Better Auth screens, copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to your server. The existing bundle identifiers and URL scheme are unchanged. Access sign-in from Profile.

## Try the demo

- Search by destination, category or stay name. Filter by category and sort by price or rating.
- Tap a photo to see its details. Close it to return to the same results and scroll position. Android Back also dismisses the modal.
- Tap a heart to add or remove a favorite in Saved. Choose a weekend and add it to Trips. Open a planned stay to remove it.
- Switch the theme in Profile → Appearance.

Saved stays and trips live in memory for the current app session. Prices are sample USD estimates for two nights. No reservations, payments or account synchronization are performed.

## Haptics and toasts

Call the helpers in [haptics.ts](src/lib/haptics.ts) from an event handler or an async callback. The title and description are optional. Success, error and info each show a HeroUI toast, including on web and devices without haptic feedback.

```ts
import { haptics } from "@/lib/haptics";

haptics.success("Added to Trips", "Sunset Ridge");
haptics.error("Couldn’t sign in", "Check your email and password.");
haptics.info("Trip removed");
haptics.selection(); // Haptic only
```

## Implementation

- [Tab routes](src/app/(app)) use native tabs and a [native stack](https://docs.expo.dev/versions/v59.0.0/sdk/router/stack/) per tab.
- [Explore](src/features/home/index.tsx) uses a virtualized grid, Expo Router search and an Expo UI sort menu on mobile. Web uses an inline search field and sort control.
- [Stay details](src/features/home/stay-details.tsx) use a [React Native Modal](https://reactnative.dev/docs/0.89/modal) controlled by selection state in the grid. No detail route is pushed.
- [Theme and layout](DESIGN.md) cover the shared design tokens and platform conventions.

Run `bun run lint` and `npx tsc --noEmit` for static checks.
