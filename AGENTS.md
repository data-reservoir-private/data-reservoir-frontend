# Working in this project

## Project shape

- This is a Next.js App Router application. Route files are under `src/app/`.
- Most data pages are inside `src/app/(auth)/`. The `(auth)` folder is a route
  group, so it does not become part of the URL; its layout supplies the shared
  authenticated shell.
- Use the `@/` alias for imports from `src/`.
- Keep domain API types in `src/model/response/` and use the existing domain
  response type rather than inventing an untyped shape.

## Adding a data route

For a typical collection with detail pages, add:

```text
src/app/(auth)/<section>/<resource>/page.tsx
src/app/(auth)/<section>/<resource>/[id]/page.tsx
```

The URL follows the folder path, without `(auth)`. Use the existing route
segments and naming style when extending a domain. A collection-only route
does not need a `[id]` page.

Use the existing collection/detail pages in the same domain as the primary
reference. Set a page `metadata.title`, render content inside the shared
`Section`, and prefer the existing common UI:

- `SimpleGrid` for image-oriented collections; it links each item to its
  detail route and has an empty state.
- `SimpleTable` or `BasicTable` for tabular data and column filtering/sorting.
- `Paper`, `DetailGrid`, or `TableDetail` for grouped/detail presentation.
- Components in `src/components/form/` for form controls.

Add a matching breadcrumb entry in `src/constant/breadcrumb.ts`. Breadcrumb
arrays begin with linked parent levels and end with the current page (no link).
For details, use the detail breadcrumb base and append the current record's
label. Pass the array to `Section`'s `breadcrumbs` prop; `Section` renders the
back button and breadcrumb trail. Use `Route`-typed links as in the existing
constants.

If adding a new top-level section, update `src/constant/menu-route.ts` as well.
Update `src/constant/data.tsx` only when the section or dataset needs to appear
in the dashboard/quick links. Keep API endpoint paths in `src/constant/api-route.ts`
instead of scattering endpoint strings through page components.

## Data fetching and caching

- Fetch backend data in an async Server Component using
  `grabData<TData>(API_ROUTE..., params?)` from `src/utilities/http.ts`.
  This helper adds the configured API key, serializes query parameters, and
  throws on an unsuccessful response; do not make browser requests with
  credentials or silently replace failed responses with empty data.
- Use the matching response type from `src/model/response/`. For a full
  collection, existing pages commonly request `{ pageSize: 0 }`; follow the
  API's pagination contract for other queries.
- Follow nearby pages for Next.js caching. Current examples use the
  `'use cache'` directive with `cacheLife('days')` or another suitable lifetime;
  use `cacheTag(...)` when the data has a tag-based invalidation flow.
- Detail route `params` are asynchronous (`Promise<{ id: string }>` in current
  pages). Use `notFound()` when the requested record does not exist. Where
  metadata needs the same detail request as the page, follow nearby routes'
  `cache()` pattern to deduplicate it.
- Keep server-only fetching in Server Components. If the UI needs client
  interaction, pass the typed data to a small client component rather than
  converting the whole route to a Client Component.

## Filtering and interactive UI

For filters over an already-fetched collection, use a client component (often
`client.tsx`) that receives typed data from the server page. Existing form
patterns use `useAppForm` from `src/utilities/form.ts` with a Zod schema,
repository form controls, and a submit handler that applies the form values.
Filter the source data from the submitted state; keep the server-fetched input
unchanged. Reuse shared choices from `src/constant/categories.ts` where
applicable.

For table-level search, define typed TanStack column definitions and set
`meta.filterVariant: 'search'` on searchable columns; `SimpleTable` and
`BasicTable` render that filter. Prefer these existing components to a separate
table/filter implementation. If filtering should be reflected in the URL or
must query a large dataset, follow an existing server/query-parameter pattern
instead of loading everything into the browser.

## Verification

- Run the narrowest relevant check for the change. The project scripts include
  `pnpm lint`, `pnpm build`, and Playwright tests; use the relevant existing
  test(s) when changing route behavior.
- For a new route, verify its collection and detail URLs, breadcrumbs, loading
  and empty behavior as applicable, and that data-fetch errors remain visible
  rather than appearing as successful empty results.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
