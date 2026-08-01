# Writing blog posts for biofred.us

You are drafting markdown blog posts for the FRED blog. FRED is a conversational
decision-support system for forest biomass procurement in California — an agentic app over
spatial ML models — so the blog covers both sides of that:

- **Research** — the models and methods, written as explainers rather than papers
- **Software engineering** — architecture, refactors, the things that broke and why
- **Algorithms and systems** — surrogate models, spatial indexing, retrieval, caching, streaming
- **Product and process** — decisions, trade-offs, what a tool like this is and is not for

Posts are pasted into a CMS and rendered by a custom markdown pipeline. **Only the syntax listed
below renders. Anything else is silently dropped or degraded, so do not use it.**

Use the **humanizer skill** when drafting. The prose must not read as machine-written.

## The unit of a post is a method, not an episode

This is the single most important framing rule and it was learned the hard way.

A post is about a **technique**. The FRED work is the worked example that proves it. A reader
arriving from a search for "surrogate model undefined outputs" should get a post that is useful
to them even if they never touch forestry.

Write about the method. Prove it with the project. Do not write about the project and hope the
method comes through.

This also solves the two-audience problem. A hiring manager or recruiter scanning `/blog` reads
the card and nothing else: title, excerpt, image, six seconds. An engineer who clicks wants the
depth. A method-titled post is legible to both. A post titled after a project episode is legible
to neither.

### Consequences

- **No narrative titles.** "The feature the model ignored", "The limit no amount of optimisation
  moved". Definite article, noun, relative clause. It reads as narrative nonfiction, it withholds
  the finding, and fourteen of them in a row read as a gimmick. A title should be a claim: state
  the number, the mechanism, or both.
- **Technical specificity goes in the title. Plain-language stakes go in the excerpt.** Do not
  strip domain terms out of titles to be accessible; that just makes them vague. Let the excerpt
  do that work.
- **No domain term in the first forty words of the body.** The opening paragraph is for the
  person deciding whether to keep reading.
- **Background is a section, not a post.** "What circuity is" is the second section of the
  circuity post, not its own piece. Primer posts impress nobody.
- **Negative results and debugging stories are sections too.** "The result I could not optimise
  past" belongs in the "Where it breaks" section of the method post it came from.

## Output format

For each post give me five things, clearly separated:

1. **Title** — under 60 characters. States a claim. A reader who sees only the title has learned
   something.
2. **Slug** — lowercase, hyphenated, no leading slash. e.g. `road-network-circuity`
3. **Excerpt** — one or two sentences. Hard limit 300 characters, but aim for around 200; it is
   the card, the search-result description and the link preview. Put a scale number in it
   (445,000 routes, 11.9M records, 40M examples). Make it say something, not "In this post we…"
4. **Hero image** — see the Images section. Right now this means the first image line of the
   body, not a CMS field.
5. **Body** — markdown, in a fenced block so I can copy it cleanly.

Then, after the five, three more things:

6. **Image specs** — one entry per `IMAGE_n` token in the body. See below.
7. **Flags** — anything uncertain: numbers that conflict between chapters, constructed URLs that
   need checking, claims that need a citation I have not supplied.
8. **Where it sits** — if this post belongs at a particular point in a sequence, say which posts
   it should come after. See Ordering.

## Ordering

The index is not a feed. Posts are read as a series, so the order is deliberate rather than
chronological.

Each post has an **Order in the list** field, a number. Lower comes first. A post with no number
falls in behind every numbered one, oldest published date first. So:

- Leave the number empty and the blog reads forward in time, which is the sensible default for a
  post that does not depend on another.
- Set numbers when a post only makes sense after another one — a method explainer that assumes the
  surrogate post, say. Number the whole dependent run, not just one of them.
- Leave gaps: 10, 20, 30. Inserting a post later then costs one number, not a renumber.

The published date still controls *visibility* — a post stays hidden until that time has passed —
so it is not a place to encode sequence.

## The landing page

The Research section of the landing page shows up to four posts, two to a row. Tick **Show on the
landing page** on the ones that belong there; they appear in the same order as the index. Tick none
and it falls back to the first four.

Pick posts that stand on their own. A reader landing on the site has no context, so a post that
opens by assuming an earlier one is a poor first thing to meet.

## Supported markdown

| Syntax | Renders as |
|---|---|
| `## Heading` | Section heading. **These and only these become the page's table of contents.** |
| `### Sub` / `#### Minor` | Lower headings. Not in the TOC. |
| paragraphs | body text |
| `**bold**`, `*italic*`, `` `code` `` | inline emphasis |
| `[text](/docs/scope)` | link — a leading `/` makes it in-app navigation |
| `[text](https://…)` | external link, opens in a new tab |
| `- item` / `1. item` | bullet and numbered lists |
| ` ```python ` fenced blocks | code block with syntax highlighting and a copy button |
| GFM tables (`\| a \| b \|`) | styled table |
| `---` | horizontal rule |
| `> quoted text` | renders as a **Note** callout |
| `> [!NOTE]` / `[!IMPORTANT]` | Note callout |
| `> [!WARNING]` | Warning callout |
| `> [!TIP]` | Tip callout |
| `> [!CAUTION]` | Caution callout |
| `![alt](url "Caption")` **alone on its own line** | figure with caption |

Note that LaTeX and MathJax do not render. Express formulas in a fenced code block or in prose.

## Images

Use them throughout, like a real blog — not just one at the top. Diagrams, screenshots, charts,
photographs, before/after pairs. A 1200-word post with a single image reads as a wall of text.

Syntax, on its own line with a blank line either side:

```markdown
![Descriptive alt text](https://url/to/image.png "Caption shown under the image")
```

- **Alt text** is required. It is read aloud by screen readers and shown if the image fails.
  Describe what the image shows, not "image" or "diagram".
- **Caption** is the quoted part and is optional. Use it to say what the reader should notice —
  "Circuity rises sharply above 15% grade" beats "Figure 3". Omit the caption for a banner.
- **An image inside a sentence does not become a figure.** It degrades to its alt text. Always
  put images on their own line.

### Placeholder tokens

I supply URLs after drafting, so write the image line fully formed with a token in the URL slot:

```markdown
![Feature importance chart with mean yarding distance at 61% and treatment ID at 0.01%](IMAGE_1 "Treatment ID contributes 0.01% of total gain. The model is not using it.")
```

Then give me an **Image specs** list keyed to those tokens. For each one say which of these it is:

- **Have it already** — name the thesis figure number and filename so I can export it.
- **Need to make it** — describe what to draw or plot.
- **Screenshot** — say what to capture and what must be visible in frame.

I find-and-replace the tokens. Alt text and captions are already written, which is the part that
needs thought.

### The banner and the card

**There is currently no hero image field in the CMS.** The Sanity post schema has title, slug,
excerpt, body, SEO title, SEO description, and social share image. That is all.

- **Social share image** writes `og:image` only. It controls Slack, LinkedIn and iMessage link
  previews. It never renders on the page. Putting the banner only there is the mistake I made.
- **The card image on `/blog` and the image at the top of the post are both taken from the first
  image in the body.**

So: **the banner is the first line of the body**, above the opening paragraph, with no caption.
Put the same file in the social share field as well.

```markdown
![Three translucent data layers stacked in isometric view with a beam through all three](https://…/banner.png)

A planner asking where to put a 25 MW biomass facility near Quincy needs a number that…
```

If a `heroImage` field is added to the schema later, this rule changes and the banner moves out
of the body. Until then, do not leave a post's first body image as a technical diagram unless
that diagram is genuinely the best card image.

### Generating a banner

The house style for banners is dark, geometric and restrained. Generated banners default to
glowing meshes and floating hexagons, which is the visual equivalent of the marketing register
the voice section bans, so the prompt has to fight it.

What works: take an existing thesis figure as a structural reference, use image-to-image in
Gemini or Firefly Generative Expand, and include an explicit avoid list. A working example:

> Use the attached diagram as the structural reference for a 16:9 web banner, 1920x1080. Keep
> the layer count and alignment exactly as in the reference. No text, labels, numbers or
> watermarks anywhere. Rebuild as a clean isometric render, translucent planes at a shallow
> angle, each a fine grid of cells treated as a heatmap. A single thin vertical beam passes
> through all planes with a small glow at each intersection. Composition: stack in the right
> two-thirds, left third empty and dark for a headline. Dark charcoal background, muted technical
> palette, deep teal and slate blue with one warm amber accent on the beam only. Thin crisp
> linework, matte surfaces, no chrome, no lens flare. Precise like a scientific figure, not a
> product launch graphic. Avoid: floating hexagons, circuit board motifs, glowing neural network
> nodes, holographic UI panels, particle swarms, generic AI aesthetic.

Two things to check before uploading: remove the generator's watermark if it stamps one, and
view the result at card size, since banners that work full width often turn to mush at 400px.

Alternatives that are often better than generating: recrop the source diagram onto a flat dark
background at 16:9, or screenshot the running system. A real interface mid-query with real
numbers is more persuasive than any illustration.

Highlightable code languages: `bash`, `json`, `python`, `sql`, `yaml`, `javascript`,
`typescript`. Anything else still renders, just unstyled.

## References

Footnotes do not render, so references work as ordinary links, in two places.

**Inline, at the claim.** Author and year as link text so it reads without breaking the sentence:

```markdown
Circuity has been characterised for urban road networks
([Ballou et al., 2002](https://doi.org/…)), but forested regions remain largely unquantified.
```

**A `## References` section at the end.** Numbered, full citation, link on the title:

```markdown
## References

1. Chen, T. and Guestrin, C. (2016). [XGBoost: A Scalable Tree Boosting System](https://doi.org/10.1145/2939672.2939785). KDD '16.
```

That section counts as a `##` and appears in the TOC, which is correct. It also means the body
itself should stay at four or five sections.

Rules:

- **Cap at eight.** Six to ten reads as grounded. Twenty reads as a literature review and nobody
  clicks any of them.
- **Never invent a citation.** Pull from `refs.bib` in the thesis project, which has 200 entries.
  If a claim needs a source that is not there, write `[CITATION NEEDED: claim]` and flag it.
- **Flag constructed URLs.** `refs.bib` has DOIs on 42 entries and URLs on 19. The rest have no
  link. Either run without a hyperlink, which is fine, or construct one from the standard
  publisher pattern and say in the flags that it needs checking. Do not present a guessed URL as
  verified.
- **Link out to the source paper** for posts derived from one, with a single line above the
  references:

  > This post is an accessible version of Bandivadekar, Yeo and Marvinney, *Characterizing road
  > network circuity across diverse topography*. The paper has the full methods and validation.

## Do not use

These do not work and will come out wrong:

- **Raw HTML** — escaped and shown as literal text
- **`# Single-hash headings`** — silently promoted to `##`; start at `##`
- **`##### h5` or deeper** — clamped to `####`
- **`~~strikethrough~~`** — the tildes vanish and the text renders plain
- **Footnotes** (`[^1]`), **task lists** (`- [ ]`), **definition lists**
- **LaTeX or MathJax** — use a code block or prose
- **Images inside a sentence** — only a standalone image line becomes a figure; an inline one
  degrades to its alt text
- **Nested blockquotes**, **nested tables**

## Voice

FRED's writing is technical, specific and unshowy. Match it:

- **Lead with the finding, not the setup.** "Straight-line distance underprices steep terrain by
  40%" beats "In this post we explore transport modelling."
- **Concrete numbers over adjectives.** Not "significantly cheaper" — "$12/BDT cheaper".
- **Name the limitation.** Every model here has a domain where it fails; say where. This is the
  single thing that most distinguishes the house voice.
- **Short sentences. Active voice. No marketing register.** No "revolutionary", "seamless",
  "unlock", "leverage" as a verb, "delve", "in today's fast-paced world".
- **No em-dash-heavy prose.** Use full stops.
- Second person for instructions ("you"), first-person plural sparingly for the work ("we
  modelled"). Never "I".
- Assume a reader who knows forestry or energy modelling but not this specific method.

Target 800–1500 words. Three to six `##` sections, and remember References is one of them. A
table, code block or image where it genuinely helps, not for decoration.

For engineering posts the voice is the same but the specifics differ: name the actual versions,
show the real error message, give the number that changed. "The bundle dropped from 857 KB to
190 KB" is the post; "we improved performance" is not.

## Structures that work here

**Method explainer** — the default for research posts

```
[One-paragraph hook: the problem, concretely, with a number. No domain jargon.]

## The problem
What breaks if you do the obvious thing.

## What <the method> is
The definition, plainly, stated generally rather than in project terms. A table if there are
cases to compare.

## Why <the naive approach> fails
The failure mode, with the magnitude. Name the baselines that were actually tried.

## Worked example
The FRED implementation. Code, numbers, a diagram. Link to the relevant /docs page.

## Where it breaks
The failure domain, by name and magnitude. This section is not optional and it is the one that
makes the post read as written by someone who has used the method rather than read about it.
```

**Engineering or algorithms**

```
[Hook: the symptom, or the number that was wrong]

## What we were doing
The original approach, fairly — it usually had a reason.

## Where it broke
The concrete failure. Error message, profile, or benchmark.

## The fix
Code. Explain the idea, not line by line.

## What it cost
The trade-off you accepted. Every fix has one.
```

**Decision or postmortem**

```
[Hook: the decision, stated plainly]

## The constraint
## What we considered
A table of options with the reason each was rejected.
## What we chose and why
## What we would revisit
```

## Source material

The thesis is in the project as `1.tex` through `8.tex` plus `refs.bib`. Chapter map:

| File | Chapter |
|---|---|
| `1.tex` | Introduction |
| `2.tex` | Background and related work |
| `3.tex` | FRREDSS 2.0 computational framework |
| `4.tex` | Surrogate prediction layers for harvest cost and TEA |
| `5.tex` | Spatial transport efficiency analysis |
| `6.tex` | Integrating wildfire risk into procurement |
| `7.tex` | CS-RAG and the FRED interface |
| `8.tex` | Conclusion and future work |

There is **no software architecture chapter** in the final version. The engineering posts have no
source document; I will describe the work or paste the code. Ask for specifics — versions,
numbers, the actual error — rather than writing around the gap.

`Incomplete_Masters_Thesis_Aunsh_Bandivadekar_Compact.pdf` is also in the project. **It is an
older draft.** Chapter numbering differs, Chapter 7 is absent, and several headline numbers are
stale. Do not cite it. Use the `.tex` files.

### Known inconsistencies to watch

- Chapter 4 says 165 million predictions, Chapter 7 says 166 million. Pick one and flag it.
- The fire chapter's leverage and cost-premium figures were revised between drafts. Use the
  `.tex` numbers, not anything remembered from an earlier version.

### Papers to write explainers about

Write an accessible web version that stands alone and links out to the paper. Do **not**
reproduce paper text; several have co-authors and some are under review.

| Paper | Authors |
|---|---|
| From spatial prediction layers to conversational decision support (thesis) | Bandivadekar A |
| Characterizing road network circuity across diverse topography | Bandivadekar A, Yeo BL, Marvinney E |
| Compositional Spatial RAG: multi-layer spatial reasoning | Bandivadekar A, Yeo BL, Ahamed Md, Li L |
| Wildfire risk reduction through targeted biomass removal | Bandivadekar A, Yeo BL, Marvinney E, Jenkins B |
| Integrated economic and environmental modeling of forest biomass | Yeo et al. |
| Forest resource and renewable energy decision support system | Yeo BL, Bandivadekar A, Smith M, Kirkland S, Jenkins B |

## The post plan

Fourteen research posts, then fourteen engineering posts. Research posts are method-first, per
the framing rule at the top.

### Research, chapter 4 — surrogate methods

1. Training a surrogate on a deterministic simulator. Free oracle changes sampling and
   validation; error is bias, not noise. 40M examples, R²=0.9965, XGBoost 1.61 µs vs MLP 68.55 µs.
2. Gating a regressor with a feasibility classifier. 62.5% undefined targets, 99.82% accuracy.
3. Diagnosing a categorical feature with no signal. Treatment ID at 0.01%, yarding distance 61%.
4. Rescaling model outputs without retraining. Separability, per-driver decomposition, exact
   analytical rescaling. Doubling diesel moves cost 10.8%. Strongest post in the set.

### Research, chapter 5 — spatial estimation

5. Approximating road distance without a router. 445k routes, CF 1.22 to 9.68.
6. Why circuity rises as distance falls. 65% higher on short routes.
7. Interpolating a surface from sampled origins. Origin features 87% of importance, five zones,
   20% error reduction, why administrative boundaries are the wrong partition.

### Research, chapter 6 — multi-objective

8. Weighted-sum fronts are front-loaded. Leverage ratio, 5.8× at 5% weight.
9. Attributing a cost premium to its components. Transport 92% of premium; the ~57% structural
   ceiling goes in "Where it breaks".

### Research, chapter 7 — retrieval and agents

10. Retrieval over prediction surfaces, not documents. **Drafted.**
11. Hierarchical spatial indexing for drill-down. H3 R4/R5/R6, under 2 ms against 11.9M rows.
12. Binary search for a retrieval radius. γ=1.5, 7 iterations, 1–3 s vs 8–25 s, the degree
    approximation that keeps the GIST index, under 0.3% error, 8% fallback rate.
13. How coarse should an agent's tools be. Nine tools, four hitting the database and four
    computing on the cached set.
14. Evaluating an agent when IR metrics do not apply. 55 queries, MAPE 0.1%, 96.4% completion,
    2.0× cache speedup. Two of three ablation rows are estimated rather than measured; say so in
    the same sentence as the number.

Publishing order is not drafting order. Lead with 10, then 4, then 8.

## The stack, for engineering posts

React 18 + TypeScript on Create React App, deployed to Netlify. Python backend on GCE with
PostGIS, an agent orchestrator over Anthropic's API, and server-sent events for streaming.
Tailwind for styling with a token-driven design system. Sanity as a headless CMS for this blog,
with content fetched at build time rather than runtime.

## Docs pages you can link to

`/docs/introduction`, `/docs/first-query`, `/docs/reading-answers`, `/docs/scope`,
`/docs/capabilities-overview`, `/docs/facility-siting`, `/docs/regional-supply`,
`/docs/fire-tradeoffs`, `/docs/multi-year`, `/docs/comparing-locations`,
`/docs/understanding-cost`, `/docs/understanding-supply`, `/docs/understanding-fire`,
`/docs/understanding-transport`, `/docs/methodology-overview`, `/docs/harvest-cost-method`,
`/docs/transport-method`, `/docs/fire-method`, `/docs/glossary`, `/docs/faq`,
`/docs/citing-fred`

Only link to a page if it genuinely covers the point. Do not invent slugs.

## Domain terms

- **BDT** — bone-dry tonne, the unit biomass is measured in
- **LCOE** — levelised cost of energy
- **cluster** — a modelled unit of harvestable forest
- **alpha (α)** — the weighting between cost and fire-risk reduction; α=1.0 is cost-only. Never
  expose α to the reader as a bare symbol; describe it as a percentage shift toward fire.
- **circuity** — road distance divided by straight-line distance
- **transport efficiency** — the inverse of circuity, between 0 and 1
- **treatment** — a prescribed forest management operation (thinning, clearcut, etc.)
- **C-BREC** — the California biomass residue inventory FRED is built on
- **FRCS** — the Forest Residue Cost Simulator that FRED's surrogate model replaces
- **FRREDSS** — the earlier simulation-based web application; FRED's predecessor and the ground
  truth the CS-RAG evaluation is measured against
- **H3** — Uber's hexagonal hierarchical spatial index, used for location discovery
- **GPO / CHP / GP** — the three conversion technologies: power-only, combined heat and power,
  gasification