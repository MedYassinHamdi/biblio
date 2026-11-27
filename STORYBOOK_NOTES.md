# Storybook notes

Prop tables of the first components. The newer ones (Badge, Select, Spinner, LiveClock, SelectField, SearchBar, StatItem, EmptyState, PageHeader, DataTable, DynamicForm, StatsBar, ConfirmDialog) document their props directly in Storybook: open a component, then the **Docs** page.

## The 4 columns of the Docs table

| Column | What it shows | Where it comes from in my code |
|---|---|---|
| **Name** | The prop name (`label`, `variant`...) | The keys in `args` / `argTypes` of the `.stories.jsx` file |
| **Description** | One sentence explaining the prop | `description: '...'` in `argTypes` |
| **Default** | The default value | Shows `-` because my defaults live in `Name.defaults.js`, not in the function signature. Storybook can't read them there. |
| **Control** | A live input (text box, checkbox, dropdown) to change the prop | `control: 'text' / 'boolean' / 'select' / 'object'` in `argTypes` |

**Control types:**
- `text` → text box
- `boolean` → on/off switch
- `select` → dropdown, the choices come from `options: [...]`
- `object` → JSON editor (for lists or objects)
- No control (like `onClick`) → functions can't be typed in. `fn()` records the calls in the **Actions** tab instead.

**`args`** = the starting values of the story. **`argTypes`** = how each prop is shown in the table.

Every component has `customClassName`: an extra CSS class so a parent can restyle it without changing the component. Typing `my-class` in it adds that class to the HTML.

---

## Atoms

### Button
| Prop | Why | What happens when I change it |
|---|---|---|
| `label` | The button text | The text changes |
| `variant` | The style of the button | `primary` = blue, `secondary` = grey |
| `type` | HTML button type | `submit` sends a form, `button` does nothing on its own, `reset` empties the form |
| `disabled` | Blocks the button | It turns pale and can't be clicked |
| `title` | Tooltip | Text appears when the mouse stays on the button |
| `onClick` | Function called on click | Shows in Actions + `[Button] clicked:` in the console |

### Input
| Prop | Why | What happens when I change it |
|---|---|---|
| `id` | Links the Input to its Label | Clicking the Label puts the cursor in the Input |
| `name` | Name of the field | Shows in the console log: `[Input] "email" changed:` |
| `type` | Kind of input | `password` hides the text with dots, `email` opens the email keyboard on phones |
| `placeholder` | Grey hint when empty | The hint text changes |
| `hasError` | Marks the value as wrong | Red border |
| `disabled` | Blocks the field | Grey background, can't type |
| `onChange` | Called on every key | Console shows the value (`******` for passwords) |

### Label
| Prop | Why | What happens when I change it |
|---|---|---|
| `text` | The label text | The text changes |
| `htmlFor` | The `id` of the Input it belongs to | Click on the label goes to that input |
| `required` | Mandatory field | A red `*` appears |

### Link
| Prop | Why | What happens when I change it |
|---|---|---|
| `label` | The link text | The text changes |
| `href` | Where it goes | The address changes |
| `isActive` | Current page | Blue + underlined |
| `onClick` | Called on click | Console: `[Link] clicked: Accueil -> #accueil` |

### Logo
| Prop | Why | What happens when I change it |
|---|---|---|
| `text` | App name | The name changes |
| `href` | Where the logo goes (usually home) | The address changes |

### Avatar
| Prop | Why | What happens when I change it |
|---|---|---|
| `name` | User name | Initials change ("Yassin Islem" → "YI"), also used as alt text |
| `imageUrl` | Photo link | Shows the photo. Empty = shows initials |
| `size` | Size | `small`, `medium`, `large` |

---

## Molecules (small groups of atoms)

### FormField = Label + Input + error message
| Prop | Why | What happens when I change it |
|---|---|---|
| `id` | Links Label → Input → error message | Click on the label goes to the input |
| `label` | Text above the field | The text changes |
| `required` | Mandatory field | Red `*` on the label |
| `errorMessage` | Error for this field only | Red text under the input + red border |
| `hasError` | Red border without text (error shown somewhere else) | Red border only |
| `labelAction` | Any element on the right of the label | Used for "Mot de passe oublié ?" |
| `type`, `name`, `placeholder`, `value`, `onChange`, `disabled` | Sent straight to the Input atom (with `...inputProps`) | Same as in Input |

### NavLinks = list of Link atoms
| Prop | Why | What happens when I change it |
|---|---|---|
| `links` | List of `{ label, href }` | More / fewer links. `[]` = shows nothing |
| `activeLink` | `href` of the current page | That link is blue + underlined |
| `onNavigate` | Change page with React Router | Called with the `href`. Empty = normal browser link |

### UserMenu = Avatar + name + Button
| Prop | Why | What happens when I change it |
|---|---|---|
| `user` | `{ name, imageUrl }` | Initials or photo + the name |
| `logoutLabel` | Button text | The text changes |
| `onLogout` | Button clicked | Shows in Actions + `[UserMenu] logout clicked by:` |

---

## Organisms

The ladder: **atoms → molecules → organisms → pages**

### LoginForm = Logo + 2 FormField + Link + Button
| Prop | Why | What happens when I change it |
|---|---|---|
| `logoText` | App name at the top | The logo text changes |
| `title` / `subtitle` | Heading text | The texts change |
| `submitLabel` | Button text | The button text changes |
| `isLoading` | Waiting for the server | Fields and button blocked, button says "Connexion…" |
| `errorMessage` | Error from the parent (wrong password) | Red box + red inputs |
| `onSubmit` | Called when both fields are filled | Actions shows `{ email, password }` |
| `onForgotPassword` | "Mot de passe oublié ?" clicked | Shows in Actions + console |
| `onSignUp` | "Créer un compte" clicked | Shows in Actions + console |

Submit with an empty field → the form shows "Veuillez remplir tous les champs." by itself and does **not** call `onSubmit`.

### NavBar = Logo + NavLinks + (UserMenu or Button)
| Prop | Why | What happens when I change it |
|---|---|---|
| `logoText` | App name on the left | The name changes |
| `links` | List of `{ label, href }` | Add/remove an item = add/remove a link. `[]` = no links |
| `activeLink` | `href` of the current page | That link turns blue + underlined |
| `onNavigate` | Change page with React Router (no reload) | Called with the `href`. Empty = the browser follows the link normally |
| `user` | Logged-in user or `null` | `null` → "Connexion" button. `{ "name": "...", "imageUrl": "" }` → Avatar + name + "Déconnexion" |
| `onLogin` | "Connexion" clicked | Shows in Actions + console |
| `onLogout` | "Déconnexion" clicked | Shows in Actions + console |

---

See **GUIDE.md** for the full app (pages, Redux, lifecycle, demo script).

---

## Where to look while testing
- **Controls** tab → change props live
- **Actions** tab → see `onClick`, `onSubmit`... calls
- **F12 → Console** → see my `[ComponentName] ...` logs
