# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A librarian (library staff) who logs in to manage the catalog, the members and the loans during the day, at a desk on a laptop, sometimes on a phone.

Secondary audience: the professor and classmates, who read the code during an academic presentation and ask the student to explain or extend it.

## Product Purpose

Biblio is a small library management app: manage books (add, edit, delete, search), see members, lend a book to a member and mark it returned, and see a dashboard summary. Success means the librarian finds and updates a book or a loan in a few clicks, and the student can explain every file.

## Operating Context

- Academic React project presented in class; the professor opens files live and asks for changes.
- Strict atomic design: atoms → molecules → organisms → pages, each component with `Name.jsx`, `Name.defaults.js`, `Name.css`, `Name.stories.jsx`.
- Every component is shown in Storybook with French story names and `argTypes` descriptions.
- App state lives in Redux Toolkit (persisted with redux-persist), not hand-written localStorage.
- Members come from a local WireMock API (`npm run start:mock`, port 8080).

## Capabilities and Constraints

- Pages: Login, Tableau de bord, Livres (list + search), Fiche livre, Ajouter / Modifier livre, Emprunts (lend + return), Membres (API), 404.
- No real backend auth: demo password `1234`.
- Code must stay simple, readable, commented where it explains "why", with `console.log` traces for live testing.
- Must demonstrate React lifecycle (mount, update, unmount) with `useEffect` and `useState`.
- Config-driven components where it helps (nav links, table columns, form fields).
- UI copy in French.

## Brand Commitments

- App name: **Biblio**.
- Existing atoms/molecules/organisms (Button, Input, Label, Link, Logo, Avatar, FormField, NavLinks, UserMenu, LoginForm, NavBar) must be reused, not rewritten.

## Evidence on Hand

- No real book data: sample books are written by hand in the Redux slice and must look plausible, labelled as sample data.
- Member list: `wiremock/__files/` JSON.

## Product Principles

1. Explainable over clever: every line can be explained out loud in class.
2. One pattern everywhere: the same 4-file component structure and the same props style.
3. Data flows one way: Redux store → pages → organisms → molecules → atoms; events go back up through `on...` props.
4. Configure, don't rewrite: change a config array to change the UI.

## Accessibility & Inclusion

Labels linked to inputs, visible focus, keyboard-usable controls, WCAG AA contrast, responsive down to phone width.
