# Roam

Roam is a small travel catalog. Give the photography most of the space and keep navigation familiar on each platform.

## Color and type

| Role | Light | Dark |
| --- | --- | --- |
| Background | #FFFFFF | #151416 |
| Main text | #232225 | Near white |
| Secondary text | #68666B | Light gray |
| Accent | #D91F50 | #FF7897 |

The theme lives in [global.css](src/global.css). The navigation theme reads the same values through Uniwind. Use the accent for selected controls, filled hearts and the main action. Use platform fonts in system navigation and Quicksand for app content. Listing names use 16-point semibold type, supporting text uses 14 points and detail titles use 30 points.

## Layout

- Start each tab with a native stack. Let the first scroll view handle automatic content insets so UIKit can collapse the large title. Android uses its own toolbar.
- Give the catalog 18 points of horizontal padding. Leave 14 points between columns and 22 between rows. Use two columns on common phone widths and reduce to one for narrow screens or large text.
- Use square images with an 18-point radius. Place a white outlined heart on the photo with a 44-point touch target. Reserve the guest favorite badge for stays rated 4.97 or higher.
- Present the selected stay in a full-screen native modal. Keep the close and save buttons above the photo and the trip total above the bottom safe area. Keep the source list mounted throughout.
- Use the system appearance by default. Profile also offers light and dark modes.
