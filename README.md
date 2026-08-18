# E-Radio

A responsive live-radio app UI, built with **Next.js 16 (App Router)**,
**TypeScript** and **Tailwind CSS v4**.

Everything runs on local mock data — there is no backend and no real audio.
The player *simulates* streaming (buffering state, a ticking clock, live
visualisers) so every screen can be demoed offline.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Layout

One codebase, two shapes, switching at the `lg` breakpoint (1024px):

| | Below `lg` | `lg` and up |
| --- | --- | --- |
| Navigation | Bottom tab bar (Discover / Schedule / Library / Saved) | Fixed 264px sidebar + search, notifications, settings and a recents list |
| Page title | Back chevron + centred title | Sticky top bar with history controls, title, search and account |
| Player | Gradient mini bar above the tab bar | Full transport bar docked across the content column |
| Sheets | Bottom sheets | Centred dialogs |
| Grids | 1 column | 2 columns from `md`, 3 from `2xl`; genre/tile grids up to 6 |
| Detail pages | Stacked | Two columns, artwork beside the controls |
| Onboarding & auth | Sheet over the brand gradient | Split screen: brand panel left, content right |

Content sits in a shared `Container` (`max-w-[1400px]`, responsive gutters).
Horizontal rails break out of it with negative margins so they still bleed to
the edge of the viewport.

## Screens

| Route | What it shows |
| --- | --- |
| `/` | Splash → 4-slide onboarding → auth (returning users go straight through) |
| `/welcome` `/signin` `/login` | The three sign-in screens: social, email, email + password |
| `/discover` | On Air hero, For You, Trending, New releases, Jump back in, Recommended |
| `/discover/*` | The five "See All" pages, each in the layout its rail implies |
| `/schedule` | Week strip + timeline with an Upcoming divider, and a month calendar with a month picker |
| `/library` | Search entry, Daily Choice, All Hits, Special by E-Radio, Ambient Music, Song |
| `/library/*` | See-all pages, ambient mood filter, per-mood hero, artist list |
| `/search` | Recent searches, type-ahead suggestions, results, no-results state |
| `/saved` | Empty state, category chips, Create a playlist, playlists, per-type lists |
| `/saved/[id]` | Playlist detail: collage cover, counts, download/play, grouped lists |
| `/program/[id]` `/artist/[id]` | Play Latest, Follow, Latest Updated, Recommended, Upcoming |
| `/play/[id]` | Full player with the action rail, scrubber, ±10s, and the program / share / comments sheets |
| `/notifications` | Important + More sections, per-item menu, empty state |
| `/profile` | Identity, mascot, stats, Settings and Appearance groups |
| `/settings/*` | Notifications (with per-source mutes), Downloads (incl. failed items), Privacy Policy, Language |
| `404` | Branded "off air" page |

## Structure

```
app/
  layout.tsx              root: fonts, metadata, providers, pre-paint theme script
  page.tsx                splash + onboarding gate
  welcome|signin|login/   auth screens (own full-screen chrome)
  (app)/
    layout.tsx            responsive shell: Sidebar + TopBar + PlayerBar / MiniPlayer + TabBar
    discover|schedule|library|saved|search|notifications|profile|settings/
    program/[id] artist/[id] play/[id]
components/
  auth/ detail/ discover/ layout/ library/ media/ onboarding/ player/
  providers/ schedule/ splash/ ui/
config/app.ts             brand, nav, onboarding, storage keys, i18n dictionaries
data/                     programs, episodes, music, notifications, schedule, collections, user
hooks/                    usePersistentState, useMounted
lib/                      utils (formatting, dates), media (adapters), search
types/                    shared domain types
```

## Mock data

- `data/programs.ts` — 10 radio shows (host, category, broadcast window, listeners, followers)
- `data/episodes.ts` — 34 broadcasts, the rows that fill every list
- `data/music.ts` — 7 artists, 8 songs, 5 ambient moods, 12 ambient tracks
- `data/schedule.ts` — a Monday-start week in June 2027 (7 June is a real Monday, so the week strip and month grid line up with the design)
- `data/notifications.ts`, `data/collections.ts`, `data/user.ts`

Everything the player accepts is normalised to a `Playable` by `lib/media.ts`,
so one row/card/queue implementation serves programs, episodes, songs and
ambient tracks alike.

**Artwork uses local assets.** Content cards resolve deterministic cover images
from `public/images/covers` through `lib/artwork.ts`. The gradient and pattern
renderer remains available as a fallback for future items without an image.

## State

- `AppProvider` — theme, locale, auth/onboarding flags, saved, playlists,
  downloads, follows, reminders, notification mutes, search history, toasts
- `PlayerProvider` — current item, status, elapsed clock, queue, volume, recents

Both persist through `usePersistentState`, which returns the initial value on
the first render so server and client markup match. The theme is additionally
stamped onto `<html>` by a tiny inline script before hydration, so dark mode
never flashes white.

## Dark mode & language

Neutral colours are CSS variables swapped by `:root[data-theme="dark"]`; brand
colours stay fixed. The Language screen switches between English and ភាសាខ្មែរ —
navigation, screen titles and recurring actions are translated; programme
titles and categories stay in the language they were authored in.

## Notes

- A base class inside a component always beats one passed through `className`
  when both set the same property — class order in the attribute is irrelevant,
  stylesheet order wins. `Artwork` therefore takes an explicit `position` prop,
  and `Equalizer`/`Waveform` take their height from the caller.
- Rows that live in a grid carry `min-w-0`; without it a long title makes the
  grid item exceed its track (`min-width: auto`) and the trailing controls fall
  off screen.
- Sticky in-page headers offset themselves with `lg:top-20` to clear the
  desktop top bar.
- `_archive/` holds the earlier station-based build, kept out of the compile and
  out of git. Delete it once you are happy with the rewrite.
