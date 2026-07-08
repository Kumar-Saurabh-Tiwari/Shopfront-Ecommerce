# Decisions

## Why Context API instead of Redux/Zustand

The cart is really the only piece of global state in this app — items, quantities, a computed subtotal. There's no complex derived state graph, no need for middleware, no time-travel debugging requirement, and no other slice of state that needs to talk to it. Context + a couple of hooks (`useCart`, `useLocalStorage`) covers that completely without pulling in a dependency.

Redux would mean actions, a reducer, a store setup file, and probably a `cartSlice.ts` if using Redux Toolkit — all of that for what's functionally four operations: add, remove, update quantity, clear. Zustand is lighter than Redux, but it's still an extra dependency for a problem Context already solves at this scale.

The one thing Context is genuinely bad at — causing consumers to re-render on every state change even if they only care about part of it — isn't a real issue here. The consumer tree is shallow (Navbar badge, cart drawer, product page's add-to-cart button) and the state itself is small. If this app grew to include, say, a wishlist, a user session, filters that need to persist across routes, and the cart, I'd revisit this and probably reach for Zustand at that point — it gives you selector-based subscriptions without the Redux boilerplate. But for one cart, Context is the honest choice, not a compromise.

## Other choices worth noting

**SCSS Modules over Tailwind/styled-components** — the assignment asked for SCSS Modules specifically, but even without that constraint, module-scoped SCSS keeps styles colocated with components without inline-style overhead or a utility class soup that's hard to read in review.

**Variant generation is seeded, not random-per-render** — early on I had `generateVariants` called with `Math.random()` directly, and it produced a different sold-out size every time a component re-rendered, which made the UI feel broken (a size would be selectable, then disabled a second later). Switched to a seed derived from the product id so it's stable but still looks different across products.

**Query params for color/size instead of local state** — this was a requirement, but it also happens to be the right call independently: it means product URLs are shareable/bookmarkable with the exact variant selected, and back/forward navigation works as expected.

## If I had another day

- Add a small "recently viewed" strip using the same localStorage pattern as the cart.
- Debounce the quantity input so rapid clicking on +/- doesn't feel laggy on slower devices (right now it's fine because state updates are cheap, but it's the kind of thing that bites you later).
- Extract the add-to-cart button + loading/error state logic (duplicated between `ProductCard` and `ProductPage`) into a shared `useAddToCart` hook — I left it duplicated because the two call sites have slightly different needs, and I'd want to see a real second use case before abstracting.
- Real image optimization — the Fake Store API images are inconsistently sized and not compressed, which is outside my control here but is the first thing I'd flag in a PR review.
