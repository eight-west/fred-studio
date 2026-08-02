# FRED Studio

The editing surface for the blog at [biofred.us/blog](https://biofred.us/blog).

This is a [Sanity](https://www.sanity.io) Studio: content schema and authoring
brief, no application code. The site that renders the content lives in
[`eight-west/fred`](https://github.com/eight-west/fred).

Deployed at **[biofred.sanity.studio](https://biofred.sanity.studio)**.

## Setup

```bash
git clone https://github.com/eight-west/fred-studio.git
cd fred-studio
npm install
cp .env.example .env          # fill in SANITY_STUDIO_PROJECT_ID
npm run dev                   # http://localhost:3333
```

The project ID comes from [sanity.io/manage](https://www.sanity.io/manage). It
is not a secret — it appears in the public dataset URL — but it stays out of the
repository so the Studio can point at a different project without a code change.

If the dev server starts but nothing loads, check it bound to IPv4. It has
defaulted to `[::1]` before; `npm run dev -- --host 0.0.0.0` fixes it.

## Deploy

```bash
npm run deploy                # publishes to biofred.sanity.studio
```

**Schema changes only reach editors after a deploy.** Adding a field and
forgetting this step is the usual reason a new field does not appear.

Invite editors at [sanity.io/manage](https://www.sanity.io/manage) → Members.
They sign in by email and need neither a GitHub account nor repository access —
which is the point of the Studio being separate.

## How content reaches the site

```
publish in Studio
      │
      ▼   GROQ webhook, filtered to _type == "post"
Netlify build hook
      │
      ▼   npm run prebuild
scripts/fetch-content.mjs        in eight-west/fred, queries this schema
      │
      ▼
public/content/blog/*.json       read by the site at runtime
```

Content is fetched at **build time**, not runtime. A post appears on the site
when the triggered build finishes, not the moment it is published.

The webhook is configured at sanity.io/manage → API → Webhooks and points at the
same Netlify build hook the site's CI uses. The site build needs
`SANITY_PROJECT_ID` and `SANITY_DATASET` set in Netlify; without them it falls
back to committed fixtures, which is what keeps CI green without credentials.

## The schema is a contract

`schemaTypes/post.ts` defines fields that `fetch-content.mjs` in the site repo
queries **by name**: `slug`, `excerpt`, `publishedAt`, `position`, `featured`,
`displayDate`, `updatedAt`, `author`, `tags`, `heroImage`, `body`, and the SEO
fields.

Now that the two live in separate repositories, nothing mechanically stops a
rename here from breaking the site. **Renaming or removing a field is a breaking
change** — land the corresponding change in `eight-west/fred` first.

Two behaviours worth knowing before you edit the schema:

- **Changing a field's type does not migrate existing documents.** Switching
  `body` from Portable Text to markdown once left published posts holding the
  old shape, and the editor crashed on load trying to read it. Repairing that
  needed the mutation API, because the document could no longer be opened in the
  UI.
- **The dataset is public.** Sanity's free plan offers nothing else, so drafts
  are readable by anyone with the project ID. The site's build query filters
  drafts out, but it cannot make them private. Do not draft anything sensitive.

## Schema

| Type | Purpose |
|---|---|
| `post` | A blog post. Content / Metadata / SEO field groups. |
| `author` | Referenced by posts; name and role. |

`body` is **markdown**, edited with `sanity-plugin-markdown` and parsed in Node
at build time. Callouts, code blocks, tables and figures come from markdown
syntax rather than from schema types — see [`CLAUDE.md`](CLAUDE.md) for what
renders.

Adding a new block type means changing the markdown converter and the renderer
in `eight-west/fred`, not this repository.

## Writing posts

[`CLAUDE.md`](CLAUDE.md) is the authoring brief: supported markdown, images and
captions, how ordering and the landing-page selection work, and the house style.
Read it before writing — only the syntax listed there renders, and anything else
is silently dropped.

## Licence

Source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE), the
same terms as [`eight-west/fred`](https://github.com/eight-west/fred).
Commercial use is a separate licence — contact@biofred.us.
