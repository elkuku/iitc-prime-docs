# Map and portals

## Select a portal

Tap a portal. Its level, charge, name and resonators appear in the status bar at the bottom.

![A selected portal, with its data in the status bar](/images/portal-selected.webp){width=270}

The coloured bar on the left shows the faction. Each of the eight small bars is a resonator: its colour shows the
level, its length the charge.

## Open the portal details

Tap the status bar, or touch and hold the portal on the map.

![The Portal info screen](/images/portal-info.webp){width=270}

| Entry | Meaning |
|---|---|
| Boxes below the picture | Installed mods. An empty box is a free slot. |
| owner | Agent who captured the portal |
| range | How far links from this portal can reach. Tap the number to see the range on the map. |
| links, fields | Links out and in, and connected fields |
| energy | Current and full energy |
| AP Gain | Estimated AP for destroying and recapturing the portal |
| hacks | Number of hacks and the time between them |
| History | Whether you have visited, captured or scout controlled the portal |

The buttons at the bottom belong to IITC and your plugins. **About IITC** shows the IITC version and your plugins.

Tap the arrow at the bottom left to return to the map.

## What the map status means

The right side of the status bar has two lines.

**Upper line:** what the server sends at this zoom level.

| Text | Meaning |
|---|---|
| portals | All portals are shown |
| all links | Links and fields only. Zoom in to see portals. |
| >200km, for example | Only links longer than this. Zoom in to see more. |

**Lower line:** loading progress. The map is complete when it says **done**. Numbers in brackets are open requests, and
a red number counts failed ones.

## Why are portals missing?

1. **Zoom in.** The server only sends portals when you are close enough.
2. **Wait for "done"** in the status bar.
3. **Check the layers.** The level or faction may be [switched off](./layers).
4. **Move the map a little** if a red number is shown. This starts new requests.
