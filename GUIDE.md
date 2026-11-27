# Biblio: project guide

A small library app for a librarian: books, loans, members. React 19, Redux Toolkit, React Router, Storybook.

## Run it

| Command | What it does |
|---|---|
| `npm install` | Install the packages (once) |
| `npm run dev` | The app → http://localhost:5173 |
| `npm run start:mock` | Fake API for the Membres page → http://localhost:8080 (needs Java) |
| `npm run storybook` | Every component alone → http://localhost:6006 |

Login: any email + password **`1234`**.

---

## 1. Folder structure

```
src/
  components/
    atoms/        Avatar Badge Button Input Label Link LiveClock Logo Select Spinner
    molecules/    EmptyState FormField NavLinks SearchBar SelectField StatItem UserMenu
    organisms/    ConfirmDialog DataTable DynamicForm LoginForm NavBar PageHeader StatsBar
    pages/        LoginPage DashboardPage BooksPage BookDetailsPage BookFormPage LoansPage MembersPage NotFoundPage
  config/         appConfig, navConfig, bookConfig, loanConfig   <- change the UI here
  store/          store.js + authSlice, booksSlice, loansSlice  <- Redux
  hooks/          useDocumentTitle (custom hook)
  utils/          date.js (today, addDays, formatDate)
  styles/         tokens.css (all colors, radius, shadows)
  Routes/         AppRoutes (all URLs), PrivateRoute (login guard)
  App.jsx         NavBar + routes
```

Every component has the same 4 files: `Name.jsx` (the component), `Name.defaults.js` (default props), `Name.css` (styles), `Name.stories.jsx` (Storybook). Pages have no stories because they need Redux and the router.

## 2. Pages → organisms → molecules → atoms

| Page (URL) | Organisms | Molecules | Atoms used directly |
|---|---|---|---|
| Every page | NavBar | NavLinks, UserMenu | Logo, Button |
| LoginPage `/login` | LoginForm | FormField | Logo, Link, Button |
| DashboardPage `/` | PageHeader, StatsBar, DataTable | StatItem, EmptyState | LiveClock, Badge |
| BooksPage `/livres` | PageHeader, DataTable, ConfirmDialog | SearchBar | Badge |
| BookDetailsPage `/livres/:id` | PageHeader, DataTable, ConfirmDialog | EmptyState | Badge |
| BookFormPage `/livres/nouveau`, `/livres/:id/modifier` | PageHeader, DynamicForm | FormField, SelectField | |
| LoansPage `/emprunts` | PageHeader, DynamicForm, DataTable | SelectField | Badge |
| MembersPage `/membres` | PageHeader, DataTable | EmptyState | Spinner, Avatar |
| NotFoundPage `*` | | EmptyState | |

Molecules → atoms: FormField = Label + Input · SelectField = Label + Select · SearchBar = Label + Input + Button · NavLinks = Link · UserMenu = Avatar + Button · StatItem = Badge · EmptyState = Button.

## 3. How data moves

```
Redux store (state.auth, state.books, state.loans)
   │  useSelector  (read)
   ▼
 Page  ──props──▶ Organism ──props──▶ Molecule ──props──▶ Atom
   ▲                                                       │
   └──────────── on... callbacks (onClick, onSubmit) ◀─────┘
   │  dispatch(action)  (write)
   ▼
Redux store updates → every page that reads it re-renders
```

- **Data goes down** through props. **Events go up** through `on...` functions.
- Components never touch Redux. Only **pages** use `useSelector` and `dispatch`. That keeps components reusable and easy to show in Storybook.

## 4. Redux

| File | State | Actions |
|---|---|---|
| `authSlice.js` | `{ user }` | `login(user)`, `logout()` |
| `booksSlice.js` | `{ items: [books] }` | `addBook`, `updateBook`, `deleteBook` |
| `loansSlice.js` | `{ items: [loans] }` | `addLoan`, `returnLoan` |

- **Slice:** a state + the functions that change it (reducers). `createSlice` writes the actions for us.
- **Selector:** a small function that reads the store, e.g. `selectBooks = (state) => state.books.items`.
- **redux-persist** (`store.js`) saves the store in the browser automatically, so a refresh keeps the user, the books and the loans. We never write `localStorage` by hand.
- **Why `state.items.push()` works:** Redux Toolkit uses Immer, so we write simple "mutating" code and it makes a new copy for us.

Computed values are not stored. The number of available copies, the loan status (late or not) and the stats are calculated from the store at each render (`countAvailableCopies`, `getLoanStatus`, `buildLoanRows` in `loansSlice.js`).

## 5. React lifecycle: where to show it

A component **mounts** (appears), **updates** (re-renders when its state or props change), then **unmounts** (disappears).

| Moment | Code | File |
|---|---|---|
| **Mount + unmount** | `setInterval` started on mount, `clearInterval` in the cleanup | [LiveClock.jsx:15-25](src/components/atoms/LiveClock/LiveClock.jsx#L15-L25) |
| **Mount + update + cleanup** | `fetch` on mount, again when `reloadCount` changes; `AbortController` cancels it on unmount | [MembersPage.jsx:39-69](src/components/pages/MembersPage/MembersPage.jsx#L39-L69) |
| **Unmount only** | Cancel the fake-login timer if we leave the page | [LoginPage.jsx:22-27](src/components/pages/LoginPage/LoginPage.jsx#L22-L27) |
| **Update** | Runs each time `search` changes | [BooksPage.jsx:26-28](src/components/pages/BooksPage/BooksPage.jsx#L26-L28) |
| **Update** | Opens or closes the native `<dialog>` when `isOpen` changes | [ConfirmDialog.jsx:17-28](src/components/organisms/ConfirmDialog/ConfirmDialog.jsx#L17-L28) |
| **Custom hook** | `useEffect` with `[title]` in a reusable function | [useDocumentTitle.js](src/hooks/useDocumentTitle.js) |
| **Force a remount with `key`** | New key = React unmounts the old form and mounts a fresh one | [BookFormPage.jsx:57](src/components/pages/BookFormPage/BookFormPage.jsx#L57), [LoansPage.jsx:69](src/components/pages/LoansPage/LoansPage.jsx#L69) |

**The dependency array decides when `useEffect` runs:**

| Code | Runs |
|---|---|
| `useEffect(fn)` | after **every** render |
| `useEffect(fn, [])` | once, after the **first** render (mount) |
| `useEffect(fn, [search])` | on mount **and** every time `search` changes |
| `return () => {...}` inside | **cleanup**: before the next run, and on unmount |

**Live demo:** open the console (F12), go to Tableau de bord, then to Livres:
```
[LiveClock] mounted: start the timer
[LiveClock] unmounted: stop the timer
```

**Why do I see "mounted, unmounted, mounted" at the start?** `<StrictMode>` in `main.jsx` mounts every component twice in development, on purpose, to check that each cleanup works. It does not happen in production (`npm run build`).

## 6. The hooks used

| Hook | What it does | Example |
|---|---|---|
| `useState` | A value that, when changed, re-renders the component | `search` in BooksPage |
| `useEffect` | Code that runs **after** render (timers, fetch, DOM) | LiveClock, MembersPage |
| `useRef` | Keeps a value between renders **without** re-rendering, or points to a DOM element | timer id in LoginPage, `<dialog>` in ConfirmDialog |
| `useId` | Unique id to link a Label to its Input | DynamicForm, LoginForm |
| `useSelector` / `useDispatch` | Read / write Redux | every page |
| `useNavigate` / `useParams` / `useSearchParams` / `useLocation` | React Router: change page, read `:id`, read `?livre=3`, read the URL | BookDetailsPage, LoansPage, App |

**`useState` vs Redux:** a value only one page needs (search text, dialog open) → `useState`. A value several pages need (user, books, loans) → Redux.

## 7. Config-driven components

Components receive **arrays of objects** and draw one element per item. You change the config, not the component.

| Config | Used by | Example change |
|---|---|---|
| `navConfig.js` → `navLinks` | NavBar | add a link |
| `bookConfig.jsx` → `bookFormFields` | DynamicForm (book form) | add a field |
| `bookConfig.jsx` → `bookColumns` | DataTable (books) | add a column |
| `bookConfig.jsx` → `bookCategories` | form's Catégorie list | add a category |
| `loanConfig.jsx` → `loanColumns`, `getLoanFormFields`, `loanFilterOptions`, `loanStatusLabels` | loans tables, loan form, filter | rename a status |
| `appConfig.js` | everywhere | app name, demo password, loan duration, API URL |
| `styles/tokens.css` | every CSS file | change the main color once |

`PageHeader` (`actions`), `StatsBar` (`items`), `DataTable` (`columns`, `rows`, `actions`) and `DynamicForm` (`fields`) all work this way.

## 8. "Add X" recipes (the professor's likely questions)

**Add a field to the book form** (e.g. ISBN): one line in `bookFormFields`:
```js
{ name: 'isbn', label: 'ISBN', type: 'text', placeholder: 'Ex : 978-2070360024' },
```
DynamicForm draws it, validates it and sends it. To show it in the table, add `{ key: 'isbn', label: 'ISBN' }` to `bookColumns`.

**Add a column with a custom display:** give it a `render` function:
```js
{ key: 'copies', label: 'Stock', render: (row) => <Badge label={`${row.copies} ex.`} /> },
```

**Add a link to the NavBar:** one object in `navLinks`, plus its route in `AppRoutes.jsx`.

**Add a page:**
1. Create `pages/AboutPage/AboutPage.jsx` (and `.css` if needed). Reuse `PageHeader`.
2. Add `<Route path="/a-propos" element={<AboutPage />} />` inside the private group of `AppRoutes.jsx`.
3. Add `{ label: 'À propos', href: '/a-propos' }` to `navLinks`.

**Add a row action button** (e.g. "Prolonger" on loans): one object in the `actions` array of the DataTable:
```js
{ label: 'Prolonger', onClick: (row) => dispatch(extendLoan(row.id)), isVisible: (row) => row.status === 'active' },
```
and the reducer in `loansSlice.js`:
```js
extendLoan: (state, action) => {
    const loan = state.items.find((item) => item.id === action.payload);
    loan.dueDate = addDays(loan.dueDate, 7);
},
```
(export it in `loansSlice.actions` and import `addDays` from `../utils/date`).

**Add a Button variant** (e.g. `outline`): add `.atomic-button--outline { ... }` in `Button.css`, then add `'outline'` to the `variant` options in `Button.stories.jsx`. The JSX doesn't change, because the class is built from the prop: `atomic-button--${variant}`.

**Add a stat to the dashboard:** one object in the `stats` array of `DashboardPage.jsx`.

## 9. Demo script (about 3 minutes)

1. Open `/livres` while logged out → sent to `/login` (PrivateRoute).
2. Wrong password → loading then red error. Password `1234` → dashboard with the live clock.
3. **Livres:** type "camus" in the search (console: `[BooksPage] search is now:`). "Supprimer" only appears on books with every copy on the shelf (`isVisible`).
4. **Ajouter un livre:** submit empty → an error under each field. Fill it in → its details page opens.
5. **Prêter** → the Emprunts page opens with the book already chosen (`?livre=`). Save → the list updates, and the dashboard numbers too (same Redux store).
6. **Marquer rendu** → the status badge becomes "Rendu".
7. Refresh the page (F5) → everything is still there (redux-persist).
8. **Membres** with the mock stopped → error + "Réessayer". Start `npm run start:mock`, click Réessayer → the list loads.
9. Show Storybook: Atomes → Molécules → Organismes, change props in Controls.
