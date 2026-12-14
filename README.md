# leboncoin — Messaging interface

A messaging interface to browse conversations and exchange messages, built with
Next.js, TypeScript and React Query. It works on both desktop and mobile, and is
designed to stay fast and reliable at scale.

This README explains the architecture and the reasoning behind the main
technical choices.

---

## Getting started

Requires Node 22 (the version is pinned in `.nvmrc`).

```bash
# 1. Install dependencies
npm ci

# 2. Start the mock API (json-server) — keep it running
npm run start-server      # http://localhost:3005

# 3. In another terminal, start the app
npm run dev               # http://localhost:3000
```

Other scripts:

```bash
npm test          # run the test suite (Jest + React Testing Library)
npm run lint      # lint the codebase
npm run build     # production build
```

### A note on the mock API

The provided `json-server` middleware loaded `db.json` once at startup, so
conversations created at runtime weren't returned until the server restarted. The
middleware now reads the file per request, so newly created conversations appear
immediately. This matters only for the local mock backend, not for the app.

---

## Tech stack

- **Next.js 15** (Pages Router) + **React 19** + **TypeScript**
- **TanStack React Query** — server state (fetching, caching, mutations)
- **axios** — HTTP client (shared instance)
- **Tailwind CSS** — styling / design tokens
- **TanStack React Virtual** — list virtualization
- **Jest + React Testing Library** — testing

---

## Project structure

The code is organized **by feature**, not by technical type. Each feature owns
its three layers — `api` (network), `hooks` (data + logic), `components` (UI) —
so a feature is self-contained and easy to navigate.

```
src/
├── features/
│   ├── conversations/      # list, select and create conversations
│   │   ├── api/            # conversationsApi, usersApi
│   │   ├── hooks/          # useConversations, useConversation, useUsers, useCreateConversation
│   │   └── components/     # ConversationList, VirtualizedConversations, ConversationItem, NewConversationModal
│   └── messages/           # view and send messages
│       ├── api/            # messagesApi
│       ├── hooks/          # useMessages, useSendMessage (+ test)
│       └── components/     # ConversationView, MessageList, VirtualizedMessages, MessageBubble, MessageComposer
├── shared/                 # cross-feature building blocks
│   ├── components/         # Avatar, ErrorBoundary
│   ├── context/            # PendingMessagesContext (client state for in-flight messages)
│   ├── hooks/              # useLoggedUser, useModalA11y
│   ├── lib/                # apiClient (axios), queryClient (React Query)
│   └── utils/              # getOtherParticipant, getAvatarColor, formatLastMessageTime (+ tests)
├── pages/                  # _app (providers), index (layout)
├── types/                  # Conversation, Message, User
└── styles/                 # global styles
```

---

## Architecture & key decisions

### Server state vs client state

The single most important design decision is the strict separation between
**server state** and **client state**:

- **React Query** owns everything that lives on the server — conversations,
  messages, users. It handles fetching, caching, deduplication and
  invalidation.
- **React state / a dedicated Context** owns pure UI state — the selected
  conversation id, the message being typed, and the messages that are still
  in-flight.

This separation keeps data flow predictable and, as detailed below, it is what
makes the optimistic-send logic robust.

### Three-layer features

Every feature flows the same way: `api` → `hooks` → `components`. API functions
return plain data and hide axios, so the HTTP client could be swapped without
touching the rest. Hooks wrap React Query and expose a small, intention-revealing
surface to the components, which stay focused on rendering.

### Single source of truth for identity

`useLoggedUser` is the only place that knows who the current user is. Swapping
the hardcoded user for real authentication later is a one-file change.

---

## Features

### Conversations

- A list of all conversations, with the other participant's name, a deterministic
  colored avatar and the last-message date.
- Selecting a conversation opens it; the layout is a two-pane view on desktop and
  a single pane with a back button on mobile.
- The avatar color is derived from the person's id (`palette[id % palette.length]`)
  rather than from their position in the list. The list is sorted by last-message
  time, so a position-based color would change constantly; an identity-based color
  stays stable and helps recognition — like most real messengers. It is applied as
  an inline style from a palette we own (a runtime-computed value is data, not a
  utility class).

### Messages

- Opening a conversation fetches its messages and displays them, with the
  partner's name shown above incoming messages.
- The conversation header shows the partner and the last-message time, following
  the provided sketches.

### Sending a message (optimistic updates)

Sending uses a React Query **mutation** with an optimistic update, so the UI feels
instant:

- The message appears immediately with a **"Sending…"** status.
- On success, the server's response (with its real id) replaces the optimistic
  entry directly in the cache — no extra refetch, no flicker.
- On failure, the message is **not** discarded: it is kept and marked
  **"Failed to send"** with a **Retry** action, so the user never loses their text.
  Retrying removes the failed entry and resends, avoiding duplicates.

In-flight and failed messages are stored in a dedicated **Context**, not in the
React Query cache. This is deliberate: because they are client state, a background
refetch of the server messages can never overwrite or drop them.

### Creating a new conversation

- A **"New message"** button opens a picker: a searchable, filterable list of
  users (excluding the current one). On mobile it is full-screen; on desktop it is
  a centered modal — the pattern used by real messaging apps.
- If a conversation already exists with the selected person, it is **opened**
  rather than duplicated; otherwise a new one is created and opened.

---

## Performance

Designed to stay fast for very large volumes:

- **List virtualization** (TanStack React Virtual) on both the messages and the
  conversations lists: only the visible rows exist in the DOM, inside a spacer
  sized to the full list height. A conversation with thousands of messages renders
  only a handful of nodes and scrolls smoothly.
- **React Query caching** avoids redundant network requests and deduplicates
  identical queries across components.

React Query optimizes the **data** layer (fewer, cached requests); virtualization
optimizes the **render** layer (fewer DOM nodes). Both are needed to scale.

---

## Resilience & error handling

The backend can be unreliable, so the UI degrades gracefully:

- Every data view handles its **loading, error and empty** states explicitly.
- A **connection banner** appears while a refetch is failing and disappears once
  the server is back. A failed background refetch never wipes content that is
  already on screen.
- Message freshness uses **polling** scoped to the open conversation, paused when
  the tab is inactive. The ideal solution is a WebSocket pushing updates into the
  cache; polling is the pragmatic choice given the provided backend, kept
  lightweight so it stays reasonable at scale.
- An **Error Boundary** wraps the app: if a rendering error occurs, a friendly
  fallback screen is shown instead of a blank page.

---

## Accessibility

Accessibility was treated as a first-class concern (Lighthouse score: 100):

- **Full keyboard navigation**, with visible focus indicators.
- The new-conversation modal **traps focus**, closes on **Escape**, restores
  focus to the trigger on close and locks background scroll.
- **ARIA live regions** announce status changes (sending, failure, connection
  loss) to screen readers.
- Semantic structure (`main` landmark, roles) and WCAG-compliant color contrast.

---

## Security

The main risk for a chat is **XSS**, since the app renders user-typed content.
Message content is rendered as escaped text via JSX (`{message.body}`) — React
escapes it, and `dangerouslySetInnerHTML` is never used. In production, an auth
token would be stored in an **HttpOnly cookie** (not localStorage, which is
readable by JavaScript) and served over HTTPS.

---

## Testing & CI

- Tests focus on **business logic with real risk** rather than trivial display
  components:
  - the send mutation — optimistic add, failure marking and removal on success;
  - `getOtherParticipant` — resolving the other person whether the user is the
    sender or the recipient;
  - `getAvatarColor` — deterministic color mapping;
  - `formatLastMessageTime` — relative date formatting.
- **GitHub Actions** runs **lint, tests and build** on every push and pull
  request, so the project is always verified before any deployment.

---

## Possible next steps

- Real-time updates over WebSockets, feeding the React Query cache.
- Internationalization (react-i18next) for a multi-country audience.