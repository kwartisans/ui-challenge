# Legal Topics: web track

The "Legal Topics" screen for Mbaza Ubutabera, built with React 19, Vite and TypeScript.

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run test    # Vitest + React Testing Library
npm run lint
npm run build
```

Preview the other states with a query parameter:

| URL                          | State shown                             |
| ---------------------------- | --------------------------------------- |
| `/`                          | Loading skeleton, then the topics       |
| `/?simulate=error`           | Error message with a working "Try again" |
| `/?simulate=empty`           | "No topics yet"                         |
| Search for "zzz"             | "No topics found" + "Clear filters"     |

## Folder structure

```
src/
├── api/topicsApi.ts         # fetchTopics(): the only place that knows where data comes from
├── data/mockTopics.ts       # Types + mock data (provided)
├── hooks/
│   ├── useTopics.ts         # loading / error / success state + retry
│   └── useDebouncedValue.ts # waits until the user stops typing
├── utils/
│   ├── filterTopics.ts      # pure filter by category + search (unit tested)
│   └── format.ts            # pluralize(), formatDate()
├── components/              # small, reusable, presentational
│   ├── AppHeader/  SearchField/  FilterChip/  CategoryFilters/
│   ├── TopicCard/  TopicCardSkeleton/  TopicList/  StatusMessage/
│   └── Icons/
└── pages/TopicsPage.tsx     # puts it all together and owns the screen state
```

## How data flows

1. `TopicsPage` calls `useTopics()`, which calls `fetchTopics()` once on mount.
2. `useTopics` returns **one** state at a time: `loading`, `error` or `success`
   (a TypeScript union, so it can never be "loading" and "error" together).
3. The page keeps two pieces of UI state: the selected `category` and the
   `searchText`. Typing is debounced by 300 ms; clearing the search applies
   instantly.
4. `filterTopics(topics, category, activeSearch)` runs inside `useMemo`, so
   it only re-runs when one of those three inputs changes. `TopicList` is
   wrapped in `memo`, so the cards are not redrawn on every keystroke.

## Switching to the real API

Create `.env.local` (see `.env.example`):

```
VITE_TOPICS_API_URL=https://your-api/topics
```

`fetchTopics()` will then call `fetch()` on that URL instead of returning the
mock data. No component changes. The response is checked by
`parseTopicsResponse()`: it accepts `{ count, topics }` or a plain array, and
throws a clear error for anything else (shown in the error state). Requests are cancelled with an
`AbortController` when the component unmounts or the user retries.

## Decisions and assumptions

- **Question count and updated date.** The task asks to show them, but the
  provided `Topic` type does not have them. I added them as **optional**
  fields (`questionCount?`, `updatedAt?`) with mock values. The card hides
  them if the API does not send them.
- **Category tag colours.** Each category has its own soft colour so the list
  is easy to scan.
- **Topic count** shows the number of topics after filtering.
- **Desktop layout.** Figma only shows mobile, so on wider screens the search
  moves next to the title and the cards become a responsive grid
  (1 column → 2 → 3).
- **TypeScript strict mode** is on, so an implicit `any` fails the build.
- **Font.** Inter is bundled with `@fontsource-variable/inter`, so the app
  looks the same without internet.
- **Styling.** CSS Modules + CSS variables (design tokens in `index.css`), no
  UI library, so the styles stay simple and close to the Figma values.
- **Accessibility.** Labelled search field, chips use `aria-pressed`, the
  count is announced with `role="status"`, errors use `role="alert"`, visible
  focus rings, and reduced-motion support.
