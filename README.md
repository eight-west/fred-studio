# FRED Studio

The editing surface for the blog at `biofred.us/blog`. Deployed separately from the
site — it triggers neither the Netlify build (`base = "frontend"`) nor the frontend CI
(`paths: frontend/**`).

## Setup

```bash
cd studio
cp .env.example .env          # fill in SANITY_STUDIO_PROJECT_ID
npm install
npm run dev                   # http://localhost:3333
```

## Deploy

```bash
npm run deploy                # publishes to <project>.sanity.studio
```

Invite editors from [sanity.io/manage](https://sanity.io/manage) → Members. They sign in
by email and never need a GitHub account or repo access.

## Publishing pipeline

```
publish in Studio
  → Sanity webhook (GROQ filter: _type == "post")
  → POST to the Netlify build hook
  → frontend prebuild runs scripts/fetch-content.mjs
  → post JSON written to public/content/blog/
```

Add the webhook at **sanity.io/manage → API → Webhooks**, pointing at the same build hook
URL used by `.github/workflows/frontend-ci.yml` (`NETLIFY_BUILD_HOOK_URL`).

Set `SANITY_PROJECT_ID` and `SANITY_DATASET` in Netlify's environment variables so the
build fetches real content. Without them the build falls back to the fixtures in
`frontend/scripts/fixtures/blog/`, which is what keeps CI green.

## Drafts

The free plan allows public datasets only. Drafts live in the same dataset as
`drafts.<id>` documents and are readable by anyone who knows the project ID. The build
query filters them out, so they never reach the site — but do not put anything sensitive
in an unpublished draft.

## Schema

| Type | Purpose |
|------|---------|
| `post` | The blog post. Content / Metadata / SEO field groups. |
| `author` | Referenced by posts; name and role. |
| `callout` | Note / Warning / Tip / Caution box, inserted from the body editor's menu. |
| `code` | Code block with optional language and filename. |

Body content maps onto the site's existing Prose primitives at build time. Adding a new
block type means adding it here **and** in `frontend/src/Platform/Content/` — the `Block`
union in `types.ts` and the switch in `Blocks.tsx`.
