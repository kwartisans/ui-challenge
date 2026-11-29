# Legal Topics Screen

A web implementation of the Artisans Labs Frontend Interview Challenge (Web track). The screen lets users browse a list of legal topics, narrow them by category, and search by title or summary.

The interface follows the challenge's Figma design: a dark header with the product profile and a search field, a horizontally scrollable category filter, and a responsive grid of topic cards. The application ships with the starter project's 12 sample topics and can be pointed at a REST endpoint through one environment variable.

Challenge: [Artisans Labs Frontend Interview Challenge](https://www.figma.com/design/RNgAixDoS42gVqMxfEG8qN/Artisans-Labs-Interview-Scorecard?node-id=0-1&t=LE3iu9Bi3ImvhaC9-1)
Track: Web

## Features

- **Topic cards** — each card shows the topic title, a two-line summary, the related law reference, and a "Popular" marker for topics flagged as popular.
- **Category filtering** — filter by `All`, `Labour`, `Land`, `Family`, or `Business`. The selected filter is highlighted.
- **Search** — case-insensitive substring matching across both the title and the summary. Input is debounced by 300 ms before filtering runs.
- **Topic count** — displays the number of topics loaded from the data source (for example, `12 topics`). This is the total, not the number of filtered matches.
- **Loading, error, and empty states** — a spinner while topics are loading, an error message with a "Try again" action when the request fails, and a "No topics found" message when filters return nothing.
- **Responsive layout** — single-column grid on mobile, two columns at `md`, three at `xl`, with a horizontally scrollable category row.
- **Type-safe data layer** — `Topic`, `Category`, and `TopicsResponse` are shared types used by the service, components, and tests.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Language | TypeScript 5.8 |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` |
| Icons | Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`) |
| Testing | Vitest 5, React Testing Library 16, `@testing-library/jest-dom`, `@testing-library/user-event`, jsdom |
| Linting | ESLint 10 with `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

Tailwind is configured entirely in CSS. `src/index.css` defines the palette (`--primary`, `--secondary`, `--main`, `--background`) and maps it to Tailwind theme tokens through `@theme inline`; there is no `tailwind.config.js`.

## Project structure

```
web/
├── public/
│   ├── favicon.svg          # Referenced by index.html
│   └── icons.svg            # Provided by the starter, not referenced by the app
├── src/
│   ├── assets/              # Starter images (hero.png, react.svg, vite.svg), not used
│   ├── components/
│   │   ├── Header.tsx           # Dark header: profile block and search
│   │   ├── Profile.tsx          # Product name/title block
│   │   ├── UserAvatar.tsx       # Initial-based avatar
│   │   ├── Search.tsx           # Controlled search input
│   │   ├── MainScreen.tsx       # Category state, debounced search, composes Filter + List
│   │   ├── Filter.tsx           # Category buttons
│   │   ├── List.tsx             # Fetches topics, filters, renders states and cards
│   │   ├── Card.tsx             # Single topic card
│   │   └── List.test.tsx        # Vitest + RTL tests for List
│   ├── data/
│   │   └── mockTopics.ts        # Topic types, TopicsResponse, 12 sample topics
│   ├── services/
│   │   └── topicService.ts      # getTopics(): REST fetch or local mock fallback
│   ├── test/
│   │   └── setup.ts             # Loads jest-dom matchers
│   ├── App.tsx                  # Owns search state, renders Header and MainScreen
│   ├── index.css                # Tailwind import, theme tokens, base styles
│   └── main.tsx                 # React root, StrictMode
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json                # Project references
├── tsconfig.app.json            # App compilation settings
├── tsconfig.node.json           # Settings for vite.config.ts
└── vite.config.ts               # React + Tailwind plugins, Vitest config
```

`tsconfig.app.json` sets `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`, so unused code and non-type-only imports of types fail the build.

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (the range required by Vite 8)
- npm

### Installation

```bash
npm install
```

### Environment variables

Only one variable is read, via `import.meta.env.VITE_API_URL`:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | No | URL returning a `TopicsResponse` JSON payload. When empty or unset, `getTopics()` returns the local mock data. |

The repository includes a `.env` with `VITE_API_URL` left empty, so the app runs on mock data out of the box. To use a backend, set the value in `.env`:

```bash
VITE_API_URL=https://your-api.example.com/topics
```

### Development server

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

## npm scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the development server |
| `npm run build` | `tsc -b && vite build` | Type-check the project and build for production |
| `npm run preview` | `vite preview` | Serve the production build locally |
| `npm run lint` | `eslint .` | Lint the project |
| `npm test` | `vitest` | Run tests in watch mode |
| `npm run test:run` | `vitest run` | Run the test suite once (CI-friendly) |

## Testing

Tests use Vitest with jsdom and React Testing Library. Configuration lives in the `test` block of `vite.config.ts`:

```ts
test: {
  environment: "jsdom",
  globals: true,
  setupFiles: "./src/test/setup.ts",
}
```

`globals: true` is required for React Testing Library's automatic cleanup between tests; without it, rendered components leak across test cases. `src/test/setup.ts` imports `@testing-library/jest-dom/vitest` for matchers such as `toBeInTheDocument`.

Run the suite:

```bash
npm run test:run
```

`src/components/List.test.tsx` contains 8 tests covering:

- The loading state while the request is pending
- Rendering the fetched topics and the topic count
- Filtering by category
- Filtering by title
- Filtering by summary
- Case-insensitive search
- The empty state when nothing matches
- The error state and the "Try again" reload action

`getTopics` is mocked with `vi.mock("../services/topicService")`, so tests never touch the network or the real mock data. Async assertions use `findByText`; the loading test uses a promise that never resolves to keep the state deterministic.

Coverage reporting is not configured. No coverage package is installed and no `test:coverage` script exists, so this README makes no coverage claims.

Tests currently target `List` only. `Filter`, `Search`, `MainScreen` (including the 300 ms debounce), and the `App` composition have no tests.

## Architecture

Search state lives in `App` and is passed down to both `Header` and `MainScreen`. Category state lives in `MainScreen`, alongside a 300 ms debounce of the search value. `List` receives `category` and `search` as props, fetches topics once on mount, and derives the visible topics during render.

```
App (search state)
├── Header
│   ├── Profile → UserAvatar
│   └── Search (controlled input)
└── MainScreen (category state, debounced search)
    ├── Filter (All | Labour | Land | Family | Business)
    └── List (fetch on mount, local filtering, loading/error/empty)
        └── Card (one per matching topic)
```

Component responsibilities:

- `App` — owns the search string; no data fetching.
- `Header` / `Profile` / `UserAvatar` — presentation only.
- `Search` — controlled text input; calls `onSearch` on every keystroke.
- `MainScreen` — holds `selectedCategory`, debounces `search`, and lays out `Filter` and `List`.
- `Filter` — renders the fixed category list and reports selection.
- `List` — calls `getTopics()`, manages `topics`, `loading`, and `error`, applies filtering, and renders the correct state.
- `Card` — renders a single topic and nothing else.

Filtering is client-side: category is an exact match (with `All` matching everything), and search is a lowercase substring check against `title` or `summary`.

### Replacing mock data with a REST API

`src/services/topicService.ts` already supports both paths:

```ts
const API_URL = import.meta.env.VITE_API_URL;

export const getTopics = async (): Promise<TopicsResponse> => {
  if (!API_URL) {
    return MOCK_TOPICS;
  }

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch topics: ${response.status}`);
  }

  const data: TopicsResponse = await response.json();

  return data;
};
```

Point `VITE_API_URL` at an endpoint that returns the `TopicsResponse` shape:

```json
{
  "count": 12,
  "topics": [
    {
      "id": 1,
      "category": "Labour",
      "title": "Dismissal without notice",
      "summary": "An employer must give notice before ending a work contract...",
      "lawReference": "Law No. 66/2018 regulating labour",
      "isPopular": true
    }
  ]
}
```

No component changes are needed. A failed response throws, and `List` shows its error state. The endpoint must allow requests from the dev server origin (CORS) if it is hosted on another domain. If the API response shape differs, update the types in `src/data/mockTopics.ts` and, if necessary, the mapping in the service rather than in components.

## Responsive design

The layout is mobile-first and relies on Tailwind breakpoints:

- Page padding is `px-6` on mobile, `sm:px-12`, and `lg:px-20`.
- The card grid is one column by default, `md:grid-cols-2`, and `xl:grid-cols-3`.
- The category row scrolls horizontally (`overflow-x-auto`) instead of wrapping, so all filters remain reachable on narrow screens.
- The app shell uses `h-screen` with internal scrolling on the card grid, keeping the header and filters in place.

At the 390px mobile requirement, the layout resolves to a single column with the horizontal filter row and full-width search input. No fixed widths force horizontal page overflow. Cards truncate summaries to two lines via `line-clamp-2`.