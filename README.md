# Fieldnote Goods — E-commerce Frontend (Minor Project 06)

A multi-page e-commerce frontend built with React, React Router, and Redux Toolkit,
built to satisfy the brief in "E-commerce Frontend with Redux/Context."

## Features

- **Home** — hero section + featured products
- **Shop (`/products`)** — full catalog with category filter chips
- **Product detail (`/products/:id`)** — dynamic route, quantity stepper, add to cart
- **Cart (`/cart`)** — quantity adjustment, remove items, order summary, persists to localStorage
- Responsive layout (mobile breakpoint included)
- Centralized cart state via Redux Toolkit (`src/features/cart/cartSlice.js`)

## Tech stack

- React 19 + Vite
- React Router v7 (BrowserRouter, dynamic routes)
- Redux Toolkit + react-redux for global cart state
- Plain CSS with design tokens (no UI framework)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
  app/store.js                 Redux store setup
  features/cart/cartSlice.js   Cart reducer, actions, selectors
  components/                  Navbar, Footer, ProductCard
  pages/                       Home, Products, ProductDetail, Cart, NotFound
  data/products.js             Mock product catalog
  App.jsx                      Route definitions
  main.jsx                     Providers (Redux + Router) + render root
```

## Notes

- Product images are loaded from Unsplash for demo purposes; swap `src/data/products.js`
  for a real API or CMS source in production.
- Cart state is persisted to `localStorage` so it survives a page refresh.
- "Checkout" is a placeholder action (no payment integration), since this is a
  frontend-only project per the assignment brief.

## Suggested next steps

- A Context API version of the cart can be added alongside Redux if your rubric wants
  both state-management approaches demonstrated (fork `cartSlice` logic into a
  `CartContext.jsx` using `useReducer`).
- Add unit tests (Vitest + React Testing Library) for the cart reducer.
- Push this folder to a GitHub repo and submit the link per the submission procedure
  in the project brief (deadline: 24/06/2026).
