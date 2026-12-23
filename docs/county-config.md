# County config (multi-county app model)

Permanent maintainer reference. Ephemeral phase checklists stay in gitignored `docs/_working/` and are deleted when the initiative ships; **this file stays**.

Companion: **[county-service-gap-callouts.md](./county-service-gap-callouts.md)** (COUNTY DATA GAP UI chrome). Build inputs: **[county-build-inputs.md](./county-build-inputs.md)**. Ingest ship path: **[county-ingest.md](./county-ingest.md)**.

**Code map (start here in the repo):** [`src/lib/countyConfig/README.md`](../src/lib/countyConfig/README.md) — one data file per county, shared types/validate/helpers, registry.

## Goal

One frontend. Each wired county is **one data module** under `src/lib/countyConfig/` (for example `arapahoe.ts`, `douglas.ts`), registered in `registry.ts` as `COUNTY_CONFIG_BY_ID`, plus `{countyId}-*` JSON under `public/data/`. Lookup resolves the county; the UI loads that county’s files and **only that county’s honest holes**.

Do **not** treat Arapahoe’s gaps, fields, or methodology text as the default for every county. A third county may share nothing with Arapahoe or Douglas except the shared app shell.

Do **not** put county-specific URLs or flags into `types.ts` / `helpers.ts` / `validate.ts`. Those files stay county-agnostic; county values live only in `{countyId}.ts`.

## Three layers (do not collapse them)

| Layer | What it answers | Where it lives | Example |
| --- | --- | --- | --- |
| **1. County sources (product)** | Does this county have this *kind* of source at all? | `CountyConfig.features` (and URL templates) | `compsPdf: false` → omit Comparable properties unless `compsPdfInProgress` (sky Coming soon). `situs: false` → address search stays on screen but id-only path (`situsSearchOffMessage`). |
| **2. County data failures (gap chrome)** | We have (or tried) a source and the county export/hosting failed the taxpayer in a way we must name. | Opt-in gap flags on `features` + `knownFailures` for hosting failures on an existing source | `priorYearValuesGap: true` → always-visible prior-year COUNTY DATA GAP in Appraised / Assessed cards. `dataMartRefreshGap: true` → Assessor Data Mart incomplete refresh. `compsPdf` + `knownFailures.compsPdfHostedFiles` → comps COUNTY DATA GAP under Comparable properties. |
| **3. Runtime field presence** | Does *this loaded parcel* have a value for a row? | Bundled JSON / parcel-record shards | No owner string → omit that meta row. No assessed total → omit Assessed value chip. |

**Layer 3 is not Layer 2.** Missing a field on one account is ordinary sparse data. COUNTY DATA GAP is a **county-level incident** we intentionally opt into, with dashboard + `/sources` copy that states what we tried and what is still missing.

**Layer 2 is not Layer 1.** “Never had comps PDFs” → omit (`features.compsPdf` false, `compsPdfInProgress` false). “County has comps PDFs; this site has not wired the URL yet” → sky Coming soon (`compsPdfInProgress`). “Had comps PDFs; county FileDownload is broken” → show gap (`features.compsPdf` true + `knownFailures.compsPdfHostedFiles`).

## County search gate (locked 2026-08-29; UX refined 2026-08-29)

Multi-county situs / account indexes are large. Do **not** prefetch every wired county on first address focus once two or more counties ship.

**Three tiers** (bandwidth preference — **not** proof of residence):

1. **County selected** — default **Arapahoe** (campaign home). Address search is usable immediately. Prefetch + search that county only on engage (**lazy** — do not eager-fetch on first paint; protect FCP).
2. **Adjacent auto-try** — on address miss in the selected county, try only `adjacentCountyIds` that are wired and situs-enabled (shared border / metro adjacency; curated on each `CountyConfig`). Never alphabetical / registry key order.
3. **I don’t know my county** — explicit third option; probe all situs-enabled wired counties; resident accepts the wait.

**Always** show load/search progress for **every** scoped load (including Arapahoe alone) — file-level when the set of JSON files is known. Silent multi-second waits are not acceptable.

**UI (two wired counties today):** Label **Select your Colorado county** above a compact light-gray segment **Arapahoe | Douglas | ?** (custom radiogroup; not native radio dots; not Own | Rent black/white weight). Segment labels use at least `text-base` (16px). Visible “?” has accessible name **I don't know my county**. Default Arapahoe. When many counties ship, reconsider a select.

**Layout (2026-08-30; Search + Try demo always side by side 2026-10-09):**

| Viewport | County toggle + address row + Try demo |
| --- | --- |
| **&lt; xl** | Stack vertically. County segment spans **full width** of the lookup column; three options share the bar evenly. Street field alone on narrow; from `md` up, street beside the actions row. **Search** and **Try demo property** always share one actions row (`flex-row`; equal `flex-1` below `md`, content-width from `md`). |
| **xl+** | Same row (`xl:flex-row xl:items-end`): county segment **content-width**, address form (street + Search + Try demo). County options sized to label text (`xl:flex-none`), not equal columns. Option horizontal padding **doubles** on this row (`xl:px-8` vs `px-4` when stacked). |

County segment, street input, Search, and Try demo share **48px** height (`box-border h-12`). Labels share `HOME_ADDRESS_LOOKUP_LABEL_CLASS` (`text-sm font-medium text-slate-800 mb-1`).

**CSS (maintainer):** `src/app/globals.css` `@layer components`:

| Class | Role |
| --- | --- |
| `.home-address-lookup-input` | Street / advanced address fields |
| `.home-address-lookup-search` | Search button (primary; `flex-1` with Try demo on narrow; content-width from `md`) |
| `.home-address-lookup-demo` | Try demo property (outline; always beside Search; same flex rules) |
| `.home-address-lookup-county-segment` | Radiogroup shell (`w-full` stacked; `xl:w-auto` on row) |
| `.home-address-lookup-county-option` | Segment option buttons |

TSX uses string tokens from `src/lib/toolFlowStyles.ts` (`HOME_ADDRESS_LOOKUP_*`). Tailwind v4 `@apply` in these rules must reference **utilities only** — nesting `@apply` of another component class fails PostCSS in dev and build.

Coverage of wired counties is the county segment (and the footer). Do not restore a "Supported Colorado counties … More coming." box on the lookup screen.

**Dev compile (local `next dev`):** `Ready` in ~2s is normal. First compile of `/` after start is often **20–30s** (large client graph: `HomeParcelAddressLookup` + imports). **`globals.css` hot reload** should stay fast after the content-scan limit below.

Causes of slow first compile (unchanged):

1. `layout.tsx` imports `globals.css` → Turbopack invalidates from the app root.
2. Tailwind v4 runs the full PostCSS pipeline on every `globals.css` change (`@apply` expansion, utility generation).
3. Runtime index prefetch on address focus is a separate cost from CSS compile.

**Tailwind content scan (applied 2026-08-30):** `src/app/globals.css` imports Tailwind with `source("../")` so class detection walks **`src/` only**, not committed `public/data/` JSON shards (~8,800+ files). Without that limit, every `globals.css` save walked those data files and hot reload took ~10–15s.

```css
@import "tailwindcss" source("../");
```

From `src/app/globals.css`, `../` is `src/` — where all `className` usage lives. Production CSS output is unchanged; this is a dev scan scope fix.

**Do not "fix" the editor "semi-colon expected" warning on `source(...)`.** That diagnostic is the built-in CSS language service (standard `@import` has no `source()`). Tailwind's PostCSS plugin understands it. Removing `source("../")` to silence the squiggle re-opens the slow `public/data/` walk.

**Editor setup (committed):** `.vscode/settings.json` associates `*.css` with the `tailwindcss` language mode; `.vscode/extensions.json` recommends [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) (`bradlc.vscode-tailwindcss`). Both match Tailwind Labs' documented recommendations ([extension README](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/vscode-tailwindcss/README.md): `files.associations` + Tailwind CSS language mode). Cursor uses the same settings model. Content-scan `source()` itself: [Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files).

**Do not replace `source("../")` with `@tailwindcss/postcss` `{ base: "src" }` under Next.js Turbopack.** When PostCSS runs without a reliable `from` path, that `base` can become the resolve root for `@import "tailwindcss"`. Resolving from `src/` (no `node_modules`) fails and utility CSS disappears — unstyled UI. Regression confirmed 2026-10-12; keep scan scope on the CSS `source()` form.

Residents can pick the wrong county. Selected county is search order / prefetch scope, not sole ground truth. Account-id path uses the same preferred order (selected → adjacent among format matches; or all format matches when “I don’t know”).

When adding county N: set `adjacentCountyIds` to real neighbors among wired counties only; leave empty until neighbors ship.

## Opt-in rule (locked)

Gap callouts and Arapahoe-specific (or Douglas-specific) methodology claims are **opt-in per `CountyConfig`**. Sparse is OK. Wrong gap copy is not.

When wiring county N:

1. Start with gap flags **false** and product flags only for sources you actually ship.
2. Turn on a gap flag only when you have **county-true** incident copy (what we tried, what failed, dated extract if any).
3. Never leave always-on Arapahoe chrome in shared dashboard JSX. Gate with `countyFeatureAvailable` / `countyFeaturePresentation` and the active county config after resolve.
4. Do not invent tax/assessment years or valuation trends from statute alone. Do not scrape county SPAs for bulk history.

Production JSON for a live county **must be committed** under `public/data/` (gitignore is for local prove-out only).

## Hosted property page (URL + label)

Do **not** hard-code Arapahoe `PPINum.aspx?…` or Douglas `#/details/…` in components. Use `CountyConfig`:

| Field | Purpose |
| --- | --- |
| `hostedPropertyPageName` | Resident phrase for the county page (`parcel record`, `property details`). Button: `countyHostedPropertyPageOpenLabel` → “Open county …”. |
| `urls.parcelRecord` | Deep-link template. **`query`** (default): `https://{host}{path}?{queryParam}={id}`. **`hashPath`**: `https://{host}{path}#{hashPathTemplate}` with `{id}` and optional `{year}` (year on the template is a maintainer stamp for that SPA path / data drop — update when the county URL year changes; do not invent from statute). |

Builder: `safeCountyParcelRecordUrl(id, config, { year? })` in `src/lib/safeExternalHref.ts`. Lookup id: `countyParcelRecordLookupValue` (public parcel id when `publicParcelId` is set; otherwise account id). Douglas summary **Assessment year** / **Tax year** tiles and default `{year}` for hashPath links come from `resolveParcelSummaryYears` (`src/lib/parcelSummaryYears.ts`): maintainer stamp (`urls.parcelRecord.year`), Realware face tax year when valuation history is loaded (preferred over mill-PDF stack year), and levy-stack snapshot tax year as fallback — not invented from statute.

**`propertyTaxEstimateMode`** (on `CountyConfig`, not a feature flag): where the locked-report Property tax tile gets its dollar. `levyStackDollars` (default — same dual-base / single-base math as the mill-levy stack via `annualTaxDollarsForLevyStack`; Arapahoe), `realwareTaxDollars` (Douglas — Realware `taxDollars` + `alternateTaxDollars` for the face year; stack reconciles to face), or `omit`. Missing fields for the chosen mode → omit the dollar (fail closed). Never silently use a competing local × total mills face product. Never silently use mills math when the mode is `realwareTaxDollars`. Helper: `src/lib/propertyTaxEstimate.ts`. Agent contract: `.cursor/rules/property-tax-estimate-honesty.mdc`.

**Arapahoe Assessor UI (2026-09-15; face=stack 2026-09-17):** Parcel page shows **Assessed Value** and **Assessed School Value** plus a mill-levy total. **Tax District Levies** (`Levy.aspx`) lists Code / Taxing Authority / Levy (**mills only** — no per-line or footer dollar column). Classification **C3** (no county-published estimate dollars): face mode is `levyStackDollars` (app-derived; same as stack). Do not claim the face $ is a county-published total.

**Levy-line dollars (county-agnostic):** Mill levy tiles, stack total, and the Est. property tax face tile (under `levyStackDollars`) use `src/lib/levyLineAssessedBase.ts`. When school assessed is known and differs from local assessed, **school** authorities (authority-chain `family === "school"`, or a name match for `SCHOOL DIST` / `School District` / `School`/`Schools`) use school assessed; all other lines use local assessed. Stack **total** rounds each assessed side once (school mills sum × school assessed + local mills sum × local assessed) so it reconciles with Realware-style tax buckets; individual tiles still round per line and may differ from that total by a dollar or two. When school assessed is missing or equal to local, every line uses local (same as single-base). Face and stack must match under `levyStackDollars`.

Compare card heading uses `displayName`: “See how {displayName} displays your data.” Button open label: `countyHostedPropertyPageOpenLabel(config)`.

## `CountyFeatures` today

Defined in `src/lib/countyConfig/types.ts` (`CountyFeatures`). Extend the type when a new product source or gap incident is real; do not overload an unrelated flag. Set each county’s values only in that county’s data file (`arapahoe.ts`, `douglas.ts`, …).

| Flag | Role |
| --- | --- |
| `situs` | Address index / situs search source |
| `parcelRecordShards` | Lazy `{countyId}-parcel-record-by-pin` Property details shards |
| `valuationHistoryShards` | Lazy `{countyId}-valuation-history-by-account` prior-year actual/assessed series (Douglas Realware extract) |
| `compsPdf` | County comps PDF product |
| `compsPdfInProgress` | IN PROGRESS (sky chrome, not red): county has comps PDFs but this site has not wired `urls.compsPdf` yet. Arapahoe false; Douglas false after files-API lookup. Dashboard **Coming soon** badge + `/sources` soft callout. Module: `countyCompsPdfInProgressNote.tsx`. Mutually exclusive with `compsPdf` and `compsPdfFilesApiLookup`. |
| `compsPdfFilesApiLookup` | Live county documents-list check for a comps-grid PDF, then outbound link to the county `downloadUrl` when present (Douglas: `api/public/v1/files/property-accounts/{account}` → teal found tile, or violet none-found tile to `safeCountyParcelRecordUrl`). List unreachable / non-OK → on-site error tile. Does not use `urls.compsPdf`. Mutually exclusive with `compsPdf` and `compsPdfInProgress`. |
| `propertyDataAccuracyWarning` | Amber **KNOWN ISSUE**: locked-report banner under Jump to… (scrolls away; not sticky) + `/sources` callout when shipped figures can disagree with the Assessor site. **Douglas off** after 5.15.0 Realware face tax + dual-rate levy dollars (incident copy modules retained for reuse). Arapahoe false. Reusable chrome: `KnownIssueBanner` / `KnownIssueCallout`; Douglas copy in `douglasPropertyDataAccuracyWarning.ts`. Not COUNTY DATA GAP and not sky Coming soon. |
| `millRateChangedBadge` | Amber **Changed** badge on levy tiles when AUTH mills moved YoY. **Arapahoe true** after Nov 2026 (was off only while live ballot badges were the tile cue). **Douglas true**. |
| `ballotProposalNotice` | Live TABOR Notice urgency: white **On the ballot** badge, home / locked-report red jumps, unlocked-home measure list. **Arapahoe false** after Nov 3, 2026; **Douglas false**. Data kept in `public/data/arapahoe-ballot-proposal-notice.json`. Lookup: `src/lib/ballotProposalNotice.ts`. |
| `ballotProposalNoticeArchive` | Past-tense Notice archive: unlocked-home quiet list + matching levy-detail panels (what voters were asked; Notice PDF `#page=` cites; Arapahoe published Yes/No when curated; Solomon/Daugherity vs Clerk both-sides on home). No red urgency jumps, no badge, no "you'll pay $X more" parcel line. **Arapahoe true** after Nov 2026; **Douglas false**. Published summary votes are not labeled certified until an Official Summary Report is wired. |
| `bpp` | Business personal property URLs / UI |
| `millsHistory` | Authority mills-over-time product **and** authority-chain mill rate-table cites for that county's bundled AUTH series. **Off** = no rate-table cites in authority-chain What changed?; registry-linked shared entities may still show **Changed / tile YoY numbers** when resident stack mills reconcile to the entity reference series (see **`docs/cross-county-authorities.md`**). Arapahoe and Douglas ship bundles today. Loaders: `src/lib/authorityMillsHistory.ts` `BUNDLES` map keyed by county id (no silent Arapahoe default when county is missing). |
| `metroPurposes` | Metro purpose-row product (ops/debt/other breakdown from a county extract: Arapahoe Mill Levy Public Information → `metro-levies-*.json`; Douglas Abstract Tax Rates → `douglas-metro-levies-*.json`). Loaded by resolved county via `metroPurposesFileForCounty` (never another county's file). **Off** omits the home metro purpose section even when a levy-stack LG ID would match another county's JSON. When **on**, `residentLinks.millLevyPublicInfoForm`, `millLevyPublicInfoFormLabel`, `millLeviesHub`, and `millLeviesHubLabel` are required (validated). Gate helper: `shouldShowMetroPurposesSection` in `metroDistrictFromLevyLines.ts`; UI passes resolved `countyConfig` into `MetroTaxShareFlow`. |
| `priorYearValuesGap` | COUNTY DATA GAP: no free bulk prior-year assessed story for this county. **Dashboard:** always-visible callouts in Appraised / Assessed kind cards (Arapahoe copy: assessor guidance that the public site has no history). Mill-chart footer keeps **Prior $ missing** badge+popover. **`/sources`** adds methodology detail when the flag is on. Module: `countyPriorYearValuesGapNote.tsx`. Mutually exclusive with `priorYearValuesInProgress`. |
| `priorYearValuesInProgress` | IN PROGRESS (sky chrome, not red): still working to obtain bulk prior-year assessed. Douglas off after Phase 15; Arapahoe false. Dashboard **Coming soon** badge + `/sources` soft callout. Module: `countyPriorYearValuesInProgressNote.tsx`. Mutually exclusive with `priorYearValuesGap`. |
| `dataMartRefreshGap` | COUNTY DATA GAP: Assessor Data Mart incomplete-refresh note (Arapahoe-shaped export only). **Arapahoe false** after the 2026-10-10 mart ship; turn **true** only if a new download fails before replace. |
| `millPdfTaxDistrictGap` | COUNTY DATA GAP: mill PDF missing some tax-district numbers |

`countyFeaturePresentation(feature, config)` → `omit` | `show` | `gap` (comps uses `knownFailures.compsPdfHostedFiles` for `gap`).

Hub bullets for `/sources` are built by `listCountyServiceGapHubItems(config)` in `src/content/countyServiceGapGuidance.ts` from these flags. Adding a gap: new flag (if needed) → incident copy module → dashboard surface → contextual `/sources` box → hub registration. Checklist: **[county-service-gap-callouts.md](./county-service-gap-callouts.md)**.

## Dashboard

After lookup resolves a county, use `countyConfigById(resolvedCountyId)` (not a global Arapahoe default) for feature and gap gates. Helpers (`countyFeatureAvailable`, `countyFeaturePresentation`, `safeCounty*Url`, path builders, fetch loaders) take a **required** config or `countyId` — omitting them is a TypeScript error. Pre-resolve / campaign-home paths that truly mean Arapahoe must pass `CAMPAIGN_DEFAULT_COUNTY_CONFIG` or `CAMPAIGN_DEFAULT_COUNTY_ID` explicitly (search scope default and `/sources` selector default stay Arapahoe by product design). Home search may still default UI copy to Arapahoe until resolve; post-resolve chrome must follow the loaded county. Home metro purpose breakdown: `shouldShowMetroPurposesSection(activeCountyConfig, metroFromLevyLines(…, resolvedCountyId))` — `features.metroPurposes` plus stack LG ID match into **that county's** purpose JSON; never LG ID alone and never another county's file.

When **two or more** counties are wired, search surfaces show which county matched: `CountyScopeTopLine` on typeahead / did-you-mean / multi-match chooser rows; the dashboard Address tile appends `· {displayName}` after the locked address headline. Single-county deploys omit that chrome (`showCountyScopeTopLine()`).

## `/sources`

- **County selector** at the top (`SourcesCountyGate`): wired counties from `wiredCountyConfigs()`. Default Arapahoe. Dashboard and mid-flow **Sources** links use `sourcesPageHref({ countyId })` → `/sources?county={id}` so the selector preselects that county (`initialCountyId` from page `searchParams`). Footer / glossary may keep plain `/sources`.
- **Gap hub** (`#county-service-gaps`) lists only the selected county’s opt-in gaps.
- **Methodology** for the selected county must not read as universal. Arapahoe `#metro-tool` / `#reference-pdfs` (Levy Percentage, Mill Levy Public Information Form) render only for Arapahoe via `afterGapByCountyId`. Douglas mill PDFs stay in the Douglas methodology section (`#douglas-mill-history`). Shared **Code** may stay after the gate when it is actually shared.

### Growth (do not copy-paste a county page)

Do **not** grow by duplicating the entire Arapahoe “Your property tax bill” article for each new county and hoping gaps match.

**Target shape (shipped Phase 14 / 5.7.0):**

1. **Config** — identifiers, URLs, `features`, `knownFailures` (Layer 1–2).
2. **Content modules** — per-incident gap notes and per-county methodology under `src/content/sourcesMethodology/`. **One** registry entry per county in `registry.tsx` (`countyId`, nav, `Methodology`, `AfterGap` function or explicit `null`). Client-safe types in `types.ts`. Page intro county list from `formatWiredCountyNamesForSourcesIntro(wiredCountyConfigs())`.
3. **Shared shell** — `SourcesCountyGate` (selector, On this page from `navByCountyId`, hub builder), COUNTY DATA GAP chrome, shared Code section on the page.
4. **Data** — `{countyId}-*` JSON; Layer 3 omit/show from actual values.

### `/sources` county N ritual (Phase 14+)

1. Add `{countyId}SourcesMethodology.tsx` (honest methodology + contextual gap boxes for that county only).
2. Optional: `{countyId}SourcesAfterGap.tsx` if the county needs a section **after** the gap hub (Arapahoe metro / Related PDFs pattern).
3. Register **one** object in `SOURCES_COUNTY_CONTENT_MODULES` (`registry.tsx`): `methodologyNav`, optional `extraNav` (zero or more On this page links), `Methodology`, and `AfterGap` (`null` if none).
4. Confirm `registry.test.ts` still passes (every wired county has a module; AfterGap explicit).
5. Do **not** edit `page.tsx` for methodology prose (intro names update automatically from `wiredCountyConfigs()`).

Unit gate: `src/content/sourcesMethodology/registry.test.ts`.

**Cross-county authorities:** shared districts use different per-county AUTH codes. Wired county list: `tools/wired-counties.json` (must match `CountyConfig`). Runtime map: `public/data/cross-county-authority-registry.json`. Maintainer discovery: `docs/cross-county-authorities.md`. **Resident-county gating:** registry joins identity; levy tile current mills, rate-table links, and tax-list labels use the **resident** county. Douglas mill history is `{countyId}-authority-mills-by-tax-year.json` from Tax Districts and Mill Levies PDFs (`millsHistory: true`). `/sources` (Douglas mill history; Arapahoe Related county PDFs) lists those first-party year PDFs. Counties without a mills bundle still use registry-linked **Changed / YoY numbers** from resident stack mills plus entity reference prior year when they reconcile (no blind AUTH-code lookup in another county's mills file).

## Adding a county (checklist)

Full step list with file names: **`src/lib/countyConfig/README.md`**. Summary:

1. **Inventory** — `docs/county-build-inputs.md` + ingest Go/No-go; what bulk tables and mill sources exist.
2. **Config data file** — add `src/lib/countyConfig/{countyId}.ts` exporting `{NAME}_COUNTY_CONFIG`; register in `registry.ts` → `COUNTY_CONFIG_BY_ID`. Product flags only for sources you ship. Gap flags default **false**. Set `adjacentCountyIds` for wired neighbors (county search gate). Align `tools/wired-counties.json`.
3. **JSON** — `{countyId}-*` under `public/data/` (committed for live counties).
4. **UI** — confirm dashboard gates use active county config; no Arapahoe-only callouts with flags off. Search gate / prefetch respects selected county → adjacent → “I don’t know.”
5. **Gaps** — only after a county-true story: copy module + both surfaces + hub item + flag on for that county only.
6. **`/sources`** — one registry entry in `src/content/sourcesMethodology/registry.tsx` + methodology module; hub follows flags. Do not paste another county’s Data Mart / prior-year / comps story. See **`/sources` county N ritual** above.
7. **Ship** — commit production JSON; drop local-only gitignore lines for that county’s app files.

## Anti-patterns to avoid

- Always-on COUNTY DATA GAP JSX that assumes Arapahoe (or Douglas) for every resolve.
- Optional `config = COUNTY_CONFIG` / `countyId = COUNTY_CONFIG.id` defaults on helpers used after resolve (omit → silent Arapahoe).
- `if (countyId === "douglas")` sprawl for ordinary feature gates (use config flags).
- Reusing another county’s gap copy because “we need something red.”
- Treating Layer 3 empty fields (or “we do not ship this field yet”) as COUNTY DATA GAP. Omit the row; do not invent a red incident.
- Shipping a county without committed `public/data/` JSON.
- Copy-pasting methodology pages as the plan for county N.
- Prefetching every wired county’s situs / pin / levy on focus once multi-county ships (use the county search gate).
- Probing counties in alphabetical or registry-key order instead of selected → `adjacentCountyIds`.
- Treating the county picker as sole ground truth with no adjacent / “I don’t know” escape.

## App JSON loaders (Phase 10)

Shipping filenames stay **`{countyId}-*`** under `public/data/` (for example `arapahoe-pin-to-tag.json`, `douglas-pin-to-tag.json`). URL builders: `src/lib/countyDataPaths.ts`.

| Module | Role |
| --- | --- |
| `countyParcelLevyData.ts` | Levy stacks, account map, parcel-record shard types + `fetchCounty*` loaders |
| `situsIndexLookup.ts` | Situs index types + address normalization + `fetchCountySitusToPinsJson`; typeahead place split + Search `narrowSitusHitsToUniqueTypedPlace` |
| `countySitusLookup.ts` | Multi-county situs/account probe (search gate, adjacent try) |
| `arapahoeParcelLevyData.ts` | **Deprecated** re-export barrel → `countyParcelLevyData.ts` |
| `arapahoeSitusLookup.ts` | **Deprecated** re-export barrel → `situsIndexLookup.ts` |

**Ship gate:** `src/lib/countyLoaderContract.test.ts` — every wired county keeps `{countyId}-*` paths; fetch loaders hit the same URLs as `countyDataPaths`; deprecated shims alias the same functions.

## Related code

| Piece | Path |
| --- | --- |
| Config package (types, per-county data, registry) | `src/lib/countyConfig/` — see **`README.md`** in that folder |
| Package disk↔registry contract | `src/lib/countyConfig/packageContract.test.ts` |
| Search scope helpers | `src/lib/countySearchScope.ts` |
| Home lookup row control CSS | `src/app/globals.css` (`.home-address-lookup-*`) |
| Choose-your-county UI | `src/components/CountySearchScopeSwitch.tsx` |
| Config tests / hub list tests | `src/lib/countyConfig.test.ts` |
| Gap hub builder + anchors | `src/content/countyServiceGapGuidance.ts` |
| `/sources` selector | `src/components/SourcesCountyGate.tsx` (`initialCountyId`); `src/lib/sourcesPageHref.ts` |
| `/sources` page shell | `src/app/sources/page.tsx` (intro, gate wiring, Code) |
| `/sources` methodology modules | `src/content/sourcesMethodology/` (`registry.tsx`, `types.ts`, per-county `*SourcesMethodology.tsx`) |
| Dashboard gates | `src/components/HomeParcelAddressLookup.tsx` |
| Data paths | `src/lib/countyDataPaths.ts` |
| App JSON loaders | `src/lib/countyParcelLevyData.ts`, `src/lib/situsIndexLookup.ts` |
| Loader ship gate (tests) | `src/lib/countyLoaderContract.test.ts` |
| Deprecated loader barrels | `src/lib/arapahoeParcelLevyData.ts`, `src/lib/arapahoeSitusLookup.ts` |
