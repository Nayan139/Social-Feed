# Logicwind — Social Feed (Next.js + TypeScript)

This repository contains a small social-feed demo built with Next.js (App Router) and TypeScript. The UI is a posts list where each post can load comments, add comments optimistically on the client, and (in moderator mode) approve/reject comments.

## Quick start

Run the dev server and open http://localhost:3000:

```powershell
npm install
npm run dev
```

## Architecture (high level)

- Framework: Next.js App Router (React 19 + Next 16). The app uses client components extensively (many `use client` components) to implement interactive features.
- State: A single React Context (`PostsProvider`) holds application state for posts, pagination, search/sort, open post id, comments cache, and moderator flags.
- Data fetching: `PostsProvider` uses an `axios` instance (`src/service/axiosInterceptor.ts`) to call the JSONPlaceholder API (`https://jsonplaceholder.typicode.com/`) for posts and comments.
- UI: `PostsList` composes `PostItem` and `CommentsList`. Comments are lazy-loaded and rendered with Suspense fallbacks.

Contract (what the provider exposes):
- posts, loading, error, hasMore, page
- search & setSearch, sort & setSort
- moderatorMode & setModeratorMode
- fetchNext() for infinite scroll
- toggleOpen(postId) to load and open comments
- commentsMap: cached comments per post
- addComment / retryComment / approveComment / rejectComment / deleteComment / deletePost

## How caching is designed

- Comments cache: When a post is opened for the first time, `PostsProvider` fetches `/posts/{id}/comments` and stores them in an in-memory map `commentsMap: Record<number, CommentLocal[]>`. This avoids refetching comments again during the same session while the page is loaded.
- Approved counts persistence: Approvals are tracked in `approvedCounts` (a number map by post id) and persisted to `localStorage` under the key `approvedCommentsCounts_v1`. This allows approved comment counts to survive page reloads.
- Optimistic UI: Adding a comment is optimistic — a temporary item with `state: 'pending'` is added locally to `commentsMap` immediately.

Notes on caching tradeoffs:
- In-memory comment cache is simple and fast, but it is ephemeral. It doesn't survive navigation away from the page or multi-tab concurrent updates.
- Persisting only approved counts (instead of full comments) keeps localStorage small and avoids storing PII, but it means comment content is not persisted locally.

## Key trade-offs made

- Centralized client state (single provider) vs. multiple smaller providers: using one `PostsProvider` simplifies cross-cutting features like sorting that rely on both posts and comments, but it makes the provider large and slightly harder to test in isolation.
- Client-only interactivity: The project favors client-side fetches and in-memory state rather than server components or server-side rendering. That speeds iteration and simplifies optimistic updates, but means initial page-load SEO/first-byte behavior is less optimized.


## Improvements if I had more time

1. Use server components for initial posts
	- Render first page of posts on the server for faster first paint and SEO, then hydrate client components for interactivity.
2. Add tests
	- Unit tests for provider logic (fetching, pagination, approve/reject flows), and basic UI snapshot/integration tests for critical flows.
3. Rate limiting & caching headers
	- Implement client-side stale-while-revalidate behavior and conditional requests if the API supports it.

