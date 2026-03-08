# 📱 NewsApp — Social News Feed

A React Native social news feed app built with Expo. Built as a portfolio project to demonstrate real-world mobile development skills.

## Screenshots

> Run the app and take screenshots — add them here before submitting to internships.

## Tech Stack

| Skill | Implementation |
|-------|---------------|
| **React Native** | FlatList feed, navigation, cross-platform components |
| **TypeScript** | Fully typed — interfaces for all API responses, props, Redux state |
| **Redux Toolkit** | Feed state, async thunks for API calls, like/bookmark actions |
| **Context API** | `AuthContext` — logged-in user state shared across all screens |
| **REST API** | `axios` calls to JSONPlaceholder — posts, users, comments |
| **UI/UX Design** | Dark theme, skeleton loaders, pull-to-refresh, animated interactions |

## Features

- 📰 Infinite scroll news feed with pagination
- 🔍 Search posts by title or content (Redux selector)
- ❤️ Like and 🔖 bookmark posts (persisted in Redux)
- 👤 Tap any author to view their profile + posts
- 💬 Post detail with comments loaded from API
- 🔄 Pull-to-refresh
- ⚡ Skeleton loaders while fetching

## Project Structure

```
src/
├── api/            → All REST API calls (axios)
├── components/     → Reusable UI (PostCard, Avatar, SkeletonLoader)
├── context/        → AuthContext (login state)
├── hooks/          → Typed Redux hooks
├── navigation/     → Stack + Tab navigator
├── screens/        → Feed, Search, Bookmarks, Profile, PostDetail
├── store/          → Redux store + slices
├── types/          → TypeScript interfaces
└── utils/          → Theme constants
```

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npx expo start
```

Then press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) — free, no API key needed.

| Endpoint | Used for |
|----------|---------|
| `GET /posts` | Feed (paginated) |
| `GET /posts/:id/comments` | Post comments |
| `GET /users/:id` | User profile |
| `GET /users/:id/posts` | User's posts |

## Notes

- This project intentionally uses JSONPlaceholder as the backend. In a production app, the `src/api/feedApi.ts` file would be the only thing that changes when swapping to a real API.
- Like/bookmark state is not persisted between app restarts (no AsyncStorage wired up yet — that would be a natural next step).
