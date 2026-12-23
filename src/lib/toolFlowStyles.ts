// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/** Shared layout classes for multi-step tool flows (metro tax, levy breakdown, etc.). */

/** Radius scale: keep to two surface levels + tiny inline chips (DRY/KISS). */
export const RADIUS_INLINE_CLASS = "rounded";
export const RADIUS_CONTROL_CLASS = "rounded-md";
export const RADIUS_SURFACE_CLASS = "rounded-lg";

/** Main column cap (header, hero, footer, tools). Value: `--site-content-max-width` in `src/app/globals.css`. */
export const SITE_CONTENT_MAX_WIDTH_CLASS = "site-content-max-width";

/**
 * Full-width slate title bar (PageHero): viewport breakout.
 * Uses margin centering (not translate) so {@link PAGE_HERO_STICKY_OUTER_CLASS}
 * can stick without a transform creating a broken sticky containing block.
 */
export const PAGE_HERO_OUTER_CLASS =
  "relative w-screen max-w-[100vw] ml-[calc(50%-50vw)]";

/**
 * Sticky unlocked-home title bar (landing section nav). Same full-bleed shell as
 * {@link PAGE_HERO_OUTER_CLASS}; do not add translate — sticky + transform clips
 * the bar and hides the brand.
 */
export const PAGE_HERO_STICKY_OUTER_CLASS = `${PAGE_HERO_OUTER_CLASS} sticky top-0 z-50`;

/** Slate strip: flex so the constrained inner column stays vertically centered in the bar at any width. */
export const PAGE_HERO_SLATE_BAR_CLASS =
  "flex w-full items-center bg-slate-700";

/** Constrained inner column; fixed min-height matches one-line title bar, content vertically centered. */
export const PAGE_HERO_INNER_CLASS = `mx-auto flex w-full ${SITE_CONTENT_MAX_WIDTH_CLASS} items-center px-4 sm:px-5 min-h-[calc(2.5rem+1.875rem)] sm:min-h-[calc(2.5rem+2.34375rem)]`;

export const PAGE_HERO_TITLE_CLASS =
  "text-2xl font-bold leading-none tracking-tight text-white sm:text-3xl";

/** Brand name + tagline stack inside PageHero h1 (see {@link PAGE_HERO_TITLE_CLASS}). */
export const PAGE_HERO_BRAND_STACK_CLASS = "flex flex-col gap-0.5 sm:gap-1";

export const PAGE_HERO_BRAND_LINE_CLASS = "leading-none";

export const PAGE_HERO_BRAND_TM_CLASS =
  "ms-0.5 align-super text-[0.55em] font-semibold tracking-normal";

export const PAGE_HERO_BRAND_TAGLINE_CLASS =
  "text-[0.62em] font-extralight leading-none tracking-[0.15em] sm:text-[0.58em]";

/** Slate hero secondary control (e.g. Start over). Smaller on mobile; larger from md up (same chrome). */
export const PAGE_HERO_ACTION_BUTTON_CLASS =
  `inline-flex shrink-0 cursor-pointer items-center justify-center ${RADIUS_CONTROL_CLASS} border border-white/45 bg-transparent px-3 py-2 text-xs font-semibold leading-snug text-indigo-100 shadow-none transition-colors hover:border-white/70 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-700 md:px-4 md:py-2.5 md:text-sm`;

/**
 * Locked-report section nav (`HomeDashboardSectionNav`): sticky strip below `lg`
 * (TOC + one-line address) and left-rail column on `lg+` (address + Switch + jumps).
 *
 * Must be a **direct** child of the tall locked-report flex/grid parent. A short
 * wrapper around this node kills sticky (the stick range equals the parent height).
 *
 * Mobile: this node is sticky; full-bleed slate under PageHero (`-mt` cancels
 * {@link TOOL_PAGE_INNER_BASE_CLASS} `gap-4`; upward box-shadow covers the 1–2px
 * stuck seam). Desktop: this node **stretches** the grid row with footer-matched
 * `bg-slate-200` (true sidenav column, not a card); stickiness moves to
 * {@link HOME_DASHBOARD_SECTION_NAV_STICKY_INNER_CLASS}. No side border — color
 * does the separation.
 */
export const HOME_DASHBOARD_SECTION_NAV_ASIDE_CLASS =
  "sticky top-0 z-40 -mt-[calc(1rem+2px)] flex w-screen max-w-[100vw] min-w-0 flex-col bg-slate-600 text-white shadow-[0_-2px_0_0_#475569] ml-[calc(50%-50vw)] lg:static lg:z-auto lg:mt-0 lg:ml-0 lg:w-full lg:max-w-none lg:self-stretch lg:shadow-none lg:bg-slate-200 lg:text-slate-900";

/**
 * Desktop: sticky scrollport inside the full-height rail. Mobile: plain flow
 * (the aside itself is sticky). `top-0` so the stuck rail meets the viewport
 * under a scrolled-away hero (no floating inset gap).
 */
export const HOME_DASHBOARD_SECTION_NAV_STICKY_INNER_CLASS =
  "flex min-h-0 min-w-0 flex-1 flex-col lg:sticky lg:top-0 lg:max-h-screen lg:overflow-y-auto";

/**
 * Locked-report main column: clip + horizontal pad so outside arrive rings
 * (`ring-offset-4`) are not cropped. Pad must be ≥ ring offset. Section nav stays
 * outside this wrapper so mobile full-bleed sticky is not clipped.
 * Column children use explicit stacks ({@link HOME_AUDIENCE_STACK_GAP_CLASS} for
 * Own|Rent chrome, {@link DASHBOARD_SECTION_STACK_CLASS} for TOC sections) —
 * do not put a second `space-y-*` here or gaps compound.
 */
export const HOME_DASHBOARD_MAIN_COLUMN_ARRIVE_CLIP_CLASS =
  "min-w-0 overflow-x-clip px-4 -mx-4 sm:px-5 sm:-mx-5";

/** Desktop-only address atop the sidenav. */
/** Desktop-only permanent address atop the sidenav (postage envelope). Extra top pad so stuck rail is not flush to the viewport edge. */
export const HOME_DASHBOARD_SECTION_NAV_DESKTOP_ADDRESS_CLASS =
  "hidden min-w-0 border-b-2 border-slate-300 px-3 pb-3 pt-5 lg:block";

/** Desktop-only Switch account type slot under address. */
export const HOME_DASHBOARD_SECTION_NAV_SWITCH_CLASS =
  "hidden min-w-0 border-b-2 border-slate-300 px-3 py-3 lg:block";

/**
 * Address chrome type: one-line truncate on the mobile Jump summary when closed.
 * Open Jump menu and desktop rail use envelope stacks (see envelope classes).
 */
export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_CLASS =
  "truncate text-sm font-semibold leading-snug text-white sm:text-base";

/** Desktop sidenav: postage-style street / city-state-ZIP / county stack. */
export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_ENVELOPE_CLASS =
  "min-w-0 space-y-0.5 text-sm font-semibold leading-snug text-slate-900 sm:text-base";

/**
 * Mobile Jump summary when open: same postage stack as the desktop rail, on the
 * dark slate strip (white type).
 */
export const HOME_DASHBOARD_JUMP_SUMMARY_ADDRESS_ENVELOPE_CLASS =
  "min-w-0 space-y-0.5 text-sm font-semibold leading-snug text-white sm:text-base";

export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_ENVELOPE_LINE_CLASS =
  "min-w-0 break-words";

/** County scope separator / label after the situs line (mobile one-liner only). */
export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_SEP_CLASS =
  "px-1.5 text-white/50";

export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_COUNTY_CLASS =
  "font-semibold text-amber-100";

/** County on its own envelope line (desktop slate-200 rail). */
export const HOME_DASHBOARD_SECTION_NAV_ADDRESS_COUNTY_ENVELOPE_CLASS =
  "font-semibold text-amber-800";

/** County on its own envelope line (mobile Jump summary, dark strip). */
export const HOME_DASHBOARD_JUMP_SUMMARY_ADDRESS_COUNTY_ENVELOPE_CLASS =
  "font-semibold text-amber-100";
/**
 * Amber KNOWN ISSUE locked-report banner (under hero when the report is locked).
 * Not sticky: scrolls with the report so mobile keeps section nav as the only
 * stuck chrome. Reusable shell; pass incident copy as {@link KnownIssueBanner} children.
 * `-mt-4` cancels parent {@link TOOL_PAGE_INNER_BASE_CLASS} `gap-4`.
 */
export const KNOWN_ISSUE_BANNER_CLASS =
  "-mt-4 w-screen max-w-[100vw] ml-[calc(50%-50vw)] bg-amber-300 text-amber-950";
export const KNOWN_ISSUE_BANNER_INNER_CLASS = `mx-auto w-full ${SITE_CONTENT_MAX_WIDTH_CLASS} px-4 py-2.5 sm:px-5 sm:py-3`;

export const KNOWN_ISSUE_BANNER_BODY_CLASS =
  "mt-1 text-sm font-medium leading-snug text-amber-950 sm:text-[0.9375rem]";

export const KNOWN_ISSUE_LINK_CLASS =
  "font-semibold text-amber-950 underline decoration-amber-800/70 underline-offset-2 hover:decoration-amber-950";

/** /sources (and other article) amber KNOWN ISSUE callout surface. */
export const KNOWN_ISSUE_CALLOUT_SURFACE_CLASS =
  "rounded-md border border-amber-600/50 bg-amber-50";

export const KNOWN_ISSUE_HEADER_TO_BODY_GAP_CLASS = "mt-2.5";

/** Header + body column for KNOWN ISSUE callouts. */
export const KNOWN_ISSUE_STACK_CLASS = `flex flex-col ${KNOWN_ISSUE_HEADER_TO_BODY_GAP_CLASS}`;

export const KNOWN_ISSUE_CALLOUT_BODY_CLASS =
  "text-base font-normal leading-relaxed text-amber-950 sm:text-lg sm:leading-relaxed";

/** Native `<details className="group">` so the chevron can use `group-open:rotate-180`. */
export const HOME_DASHBOARD_JUMP_DETAILS_CLASS = "group w-full min-w-0";

/**
 * Jump to… summary: header chrome, not a form field. Includes the one-line address
 * so the whole sticky strip toggles the menu on mobile. Hides the UA marker;
 * DisclosureChevron provides the caret. Hidden on `lg+` where the list stays open.
 */
export const HOME_DASHBOARD_JUMP_SUMMARY_CLASS =
  "flex w-full cursor-pointer list-none flex-col gap-0 px-3 py-2.5 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-600 lg:hidden [&::-webkit-details-marker]:hidden";

/** Equal pad above/below so the hairline sits between Jump and address. */
export const HOME_DASHBOARD_JUMP_SUMMARY_LABEL_ROW_CLASS =
  "flex w-full items-center justify-between gap-3 border-b border-white/25 pb-2 text-lg font-semibold leading-snug";

export const HOME_DASHBOARD_JUMP_SUMMARY_ADDRESS_CLASS = "pt-2";

export const HOME_DASHBOARD_JUMP_CHEVRON_CLASS =
  "h-5 w-5 shrink-0 text-white transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none";

/**
 * Jump list. On `<lg`, {@link HomeDashboardSectionNav} sets an inline max-height to
 * the remaining space under the list (viewport bottom minus list top; no minimum
 * floor) so a full curated list (Try demo property) can scroll inside the sticky
 * strip; without that, sticky pins the top and lower taps never land (common on
 * iOS Safari). `overscroll-contain` limits scroll chaining.
 */
export const HOME_DASHBOARD_JUMP_MENU_CLASS =
  "m-0 list-none overflow-y-auto overscroll-contain border-t border-white/25 p-0 lg:max-h-none lg:overflow-visible lg:border-t-0";

/**
 * Section jump buttons. Same readable `text-base` on mobile slate and desktop
 * slate-200 rail; desktop stays medium weight so the main column stays primary.
 * Desktop hover / scroll-spy use inverted slate (dark fill, light text).
 */
export const HOME_DASHBOARD_JUMP_ITEM_CLASS =
  "flex min-h-11 w-full cursor-pointer items-center gap-2.5 border-0 bg-transparent px-3 py-2.5 text-left text-base font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80 aria-[current=location]:bg-white/15 lg:py-2.5 lg:font-medium lg:text-slate-800 lg:hover:bg-slate-800 lg:hover:text-white lg:focus-visible:ring-indigo-700/40 lg:aria-[current=location]:bg-slate-800 lg:aria-[current=location]:font-semibold lg:aria-[current=location]:text-white";

/** Start over: stronger type than section jumps (bold vs medium); extra vertical pad. */
export const HOME_DASHBOARD_JUMP_START_OVER_ITEM_CLASS =
  "flex min-h-11 w-full cursor-pointer items-center gap-2.5 border-0 bg-transparent px-3 py-3.5 text-left text-base font-bold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80 lg:py-3 lg:text-slate-900 lg:hover:bg-slate-800 lg:hover:text-white lg:focus-visible:ring-indigo-700/40";

/** Hairline above Start over (on the list item, not the button). */
export const HOME_DASHBOARD_JUMP_START_OVER_LI_CLASS =
  "border-t border-white/25 lg:border-t-2 lg:border-slate-300";

/**
 * Max-width column + flex gap between major blocks (hero block, steps, footer actions).
 * Not `flex-1`: root layout uses `flex-1` on the page shell so the site footer stays at the
 * bottom; growing this column would add empty scroll space on short pages.
 * Pair with {@link TOOL_PAGE_INNER_PB_TOOL} or {@link TOOL_PAGE_INNER_PB_ROOMY}.
 */
export const TOOL_PAGE_INNER_BASE_CLASS = `mx-auto flex w-full ${SITE_CONTENT_MAX_WIDTH_CLASS} flex-col gap-4 px-4 pt-0`;

export const TOOL_PAGE_INNER_PB_TOOL = "pb-4 sm:pb-6";
export const TOOL_PAGE_INNER_PB_ROOMY = "pb-6 sm:pb-10";

/** Metro + levy tool pages (standard bottom padding). */
export const TOOL_PAGE_INNER_CLASS_TOOL = `${TOOL_PAGE_INNER_BASE_CLASS} ${TOOL_PAGE_INNER_PB_TOOL}`;

/** Home hub + static articles (roomier bottom padding). */
export const TOOL_PAGE_INNER_CLASS_HUB = `${TOOL_PAGE_INNER_BASE_CLASS} ${TOOL_PAGE_INNER_PB_ROOMY}`;

/**
 * Home hub shell when a locked report is showing: on `lg+`, no column gap under
 * the hero and no bottom pad so the slate-50 rail meets hero and footer. Mobile
 * keeps the usual gap (TOC pull still cancels it).
 */
export const TOOL_PAGE_INNER_CLASS_HUB_LOCKED_REPORT =
  `${TOOL_PAGE_INNER_BASE_CLASS} gap-4 lg:gap-0 pb-6 sm:pb-10 lg:pb-0 lg:px-0`;

/**
 * Locked-report main column on `lg+`: top pad replaces the hub `gap-4` we drop
 * so the rail can meet the hero (Own|Rent needs that air); drop arrive-clip
 * negative margins when the hub is `lg:px-0`; bottom pad so content still clears
 * the footer after the hub drops outer `pb`.
 */
export const HOME_DASHBOARD_MAIN_COLUMN_LOCKED_PB_CLASS =
  "lg:mx-0 lg:px-5 lg:pt-4 lg:pb-10";

/** Sources / methodology: same main column as hub + tools (see {@link SITE_CONTENT_MAX_WIDTH_CLASS}). */
export const SOURCES_PAGE_INNER_CLASS = TOOL_PAGE_INNER_CLASS_HUB;

/** PageHero + lead paragraph: spacing under the slate title bar matches all tools. */
export const TOOL_PAGE_HERO_INTRO_GROUP_CLASS = "flex flex-col gap-3";

/** Home landing intro wrapper: width and tight leading; line uses {@link HOME_LANDING_INTRO_LINE_CLASS}. */
export const HOME_LANDING_INTRO_CLASS =
  "max-w-2xl leading-snug tracking-tight";

/** Single landing hook (Own and Rent): bold + indigo. */
export const HOME_LANDING_INTRO_LINE_CLASS =
  "block text-xl font-bold leading-tight text-indigo-950 sm:text-2xl";

/** Lead paragraph directly under PageHero (uses main column width; see {@link SITE_CONTENT_MAX_WIDTH_CLASS}). */
export const TOOL_PAGE_INTRO_PARAGRAPH_CLASS =
  "text-base leading-relaxed text-slate-700 sm:text-lg";

/**
 * Thick indigo underline affordance (no font-weight, size, or color).
 * Includes {@code leading-snug} so wrapped triggers keep clearance under the
 * decoration (same recipe as parcel-record glossary labels). Compose onto
 * local typography for in-flow definition / hint triggers and term links.
 */
export const TOOL_LINK_UNDERLINE_CLASS =
  "leading-snug underline decoration-indigo-700 decoration-2 underline-offset-2";

/**
 * Indigo text + {@link TOOL_LINK_UNDERLINE_CLASS} (no font-weight or size).
 * For real navigation links ({@link TERM_LINK_CLASS}, {@link COUNTY_EXTERNAL_LINK_CLASS}).
 * Do not use on in-flow popover triggers — those should inherit sibling label color.
 */
export const TOOL_LINK_TRIGGER_AFFORDANCE_CLASS =
  `text-indigo-950 ${TOOL_LINK_UNDERLINE_CLASS} hover:text-indigo-800`;

/**
 * Emphasized in-app links (nav, glossary cross-links, "More in Glossary"):
 * {@link TOOL_LINK_TRIGGER_AFFORDANCE_CLASS} + medium weight + focus ring.
 */
export const TERM_LINK_CLASS =
  `cursor-pointer font-medium ${TOOL_LINK_TRIGGER_AFFORDANCE_CLASS} focus:outline-none focus:ring-2 focus:ring-indigo-700/30 focus:ring-offset-2`;

/** External links to county / assessor pages (same emphasis as {@link TERM_LINK_CLASS}). */
export const COUNTY_EXTERNAL_LINK_CLASS =
  `cursor-pointer font-medium ${TOOL_LINK_TRIGGER_AFFORDANCE_CLASS} focus:outline-none focus:ring-2 focus:ring-indigo-700/30 focus:ring-offset-1`;

/**
 * Thin sky border + light sky fill for IN PROGRESS surfaces (in-flow callouts
 * and {@link InfoHintPopover} `variant="in-progress"`). Not a COUNTY DATA GAP
 * (red) and not an app error ({@link InlineErrorCallout}).
 */
export const IN_PROGRESS_SURFACE_TONE_CLASS =
  "border border-sky-300 bg-sky-50 text-sky-950";

/**
 * In-flow callout when we are still working to ship data (not a confirmed
 * county failure). Same radius/shadow recipe as county-gap callouts.
 */
export const IN_PROGRESS_CALLOUT_SURFACE_CLASS = `${RADIUS_SURFACE_CLASS} ${IN_PROGRESS_SURFACE_TONE_CLASS} shadow-sm`;

/** In-flow links inside {@link IN_PROGRESS_CALLOUT_SURFACE_CLASS}. */
export const IN_PROGRESS_LINK_CLASS =
  "cursor-pointer font-medium text-sky-900 underline decoration-sky-700 decoration-2 underline-offset-2 leading-snug hover:text-sky-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 focus-visible:ring-offset-2";

/** Space from the IN PROGRESS header to the body copy below it. */
export const IN_PROGRESS_HEADER_TO_BODY_GAP_CLASS = "gap-1.5";

/** Header + body column for IN PROGRESS callouts and popovers. */
export const IN_PROGRESS_STACK_CLASS = `flex flex-col ${IN_PROGRESS_HEADER_TO_BODY_GAP_CLASS}`;

/** Sky IN PROGRESS badge (e.g. Assessed value). Light fill + dark text, same recipe as Changed. */
export const IN_PROGRESS_BADGE_TONE_CLASS =
  "border-sky-950 bg-sky-200 text-sky-950";

/**
 * Thin red border + light red fill for COUNTY DATA GAP surfaces (in-flow callouts
 * and {@link InfoHintPopover} `variant="county-data-gap"`). Not for app or user
 * input errors ({@link InlineErrorCallout}).
 */
export const COUNTY_SERVICE_GAP_SURFACE_TONE_CLASS =
  "border border-red-300 bg-red-50 text-red-950";

/**
 * In-flow county systems gap callout (missing exports, broken downloads,
 * unavailable official artifacts).
 */
export const COUNTY_SERVICE_GAP_CALLOUT_SURFACE_CLASS = `${RADIUS_SURFACE_CLASS} ${COUNTY_SERVICE_GAP_SURFACE_TONE_CLASS} shadow-sm`;

/** In-flow links inside {@link COUNTY_SERVICE_GAP_CALLOUT_SURFACE_CLASS}. */
export const COUNTY_SERVICE_GAP_LINK_CLASS =
  "cursor-pointer font-medium text-red-900 underline decoration-red-700 decoration-2 underline-offset-2 leading-snug hover:text-red-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/40 focus-visible:ring-offset-2";

/** Glossary asides on `/glossary`. */
export const TERM_ASIDE_BASE =
  `mt-5 w-full scroll-mt-24 ${RADIUS_SURFACE_CLASS} border border-slate-200 bg-slate-50 p-4 sm:p-5`;

/** Dashboard / tool tiles (parcel summary, metro, levy stack cards): shared corner radius. */
export const DASHBOARD_TILE_RADIUS_CLASS = RADIUS_SURFACE_CLASS;

/** Inset dashboard card (property sidebar, comps panel, etc.). */
export const DASHBOARD_PANEL_SHELL_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} border border-slate-200 bg-slate-50/80`;

/**
 * Parcel record tables region: no outer card — tables sit in the page flow.
 * Keep overflow on the caller when horizontal scroll is needed.
 */
export const PARCEL_RECORD_EXTENDED_SHELL_CLASS = "w-full min-w-0";

/**
 * Vertical gap under the Own|Rent toggle and between the rent pierce heading and
 * tiles. Same step as {@link PARCEL_SUMMARY_ROW_CLASS} (`gap-3 sm:gap-4`). Must
 * stay identical in both Own|Rent and rent-pierce call sites or those gaps drift.
 */
export const HOME_AUDIENCE_STACK_GAP_CLASS = "space-y-3 sm:space-y-4";

/**
 * Levy stack tiles: `auto-fill` + `minmax(min(100%, …), 1fr)` so columns wrap naturally at any viewport.
 */
export const LEVY_STACK_TILE_GRID_CLASS =
  "grid w-full min-w-0 gap-2 sm:gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,14rem),1fr))]";

/**
 * Appraised / Assessed peer cards: at most two columns so charts keep width.
 * High min track (~28rem) stacks cards sooner so in-card Tax Year columns are
 * not squeezed (avoids label wrap misaligning dollar rows). School assessed uses
 * {@link VALUES_KIND_CARD_FULL_ROW_CLASS}.
 */
export const VALUES_KIND_GRID_CLASS =
  "grid w-full min-w-0 items-stretch gap-3 sm:gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,max(28rem,calc(50%-0.5rem))),1fr))]";

/**
 * Kind-card grid plus section disclosures (See data in table form, Building and
 * land). Same gutter as {@link VALUES_KIND_GRID_CLASS} so school card → toggles
 * match card-to-card spacing.
 */
export const VALUES_KIND_STACK_CLASS =
  "flex w-full min-w-0 flex-col gap-3 sm:gap-4";

/**
 * Values section disclosures: mobile stacks toggle → panel → next toggle.
 * From `sm`, both toggles share row 1; open panels span full width below
 * (`sm:row-start-1` keeps toggles side-by-side even when a panel is open).
 */
export const VALUES_KIND_DISCLOSURE_GRID_CLASS =
  "grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4";

/** Pin disclosure toggle to desktop row 1 (left / right via col-start). */
export const VALUES_KIND_DISCLOSURE_TOGGLE_HISTORY_CLASS =
  "min-w-0 sm:col-start-1 sm:row-start-1";

export const VALUES_KIND_DISCLOSURE_TOGGLE_BUILDING_CLASS =
  "min-w-0 sm:col-start-2 sm:row-start-1";

/** Full-width panel under the toggle row from `sm`. */
export const VALUES_KIND_DISCLOSURE_PANEL_CLASS =
  "min-w-0 sm:col-span-2";

/**
 * One value-kind box (Appraised, Assessed, or School assessed). Holds the field
 * label plus Total $ (no history) or always-visible YoY year-compare + chart.
 */
export const VALUES_KIND_CARD_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} flex h-full min-w-0 flex-col gap-3 border border-slate-200 bg-white p-4 shadow-sm sm:gap-3.5 sm:p-5`;

/** School assessed (and any non-peer card): full grid width under Appraised | Assessed. */
export const VALUES_KIND_CARD_FULL_ROW_CLASS = "col-span-full";

/** Hero dollar inside a values kind card. */
export const VALUES_FACE_FIGURE_CLASS =
  "text-2xl font-semibold tabular-nums leading-none tracking-tight text-slate-900 sm:text-3xl";

/** @deprecated Prefer {@link VALUES_KIND_GRID_CLASS}. */
export const VALUES_FACE_GRID_CLASS = VALUES_KIND_GRID_CLASS;

/** @deprecated Prefer {@link VALUES_KIND_CARD_CLASS}. */
export const VALUES_FACE_BOARD_CLASS = VALUES_KIND_CARD_CLASS;
/**
 * Summary tiles wrap into content-sized chips. `items-stretch` makes every chip
 * on a wrap line as tall as the tallest chip on that line (top and bottom edges
 * line up). Same wrap behavior in the lg dashboard column: chips stay max-content
 * wide and wrap within the column when they no longer fit side by side.
 * `gap-3 sm:gap-4` matches {@link HOME_AUDIENCE_STACK_GAP_CLASS}.
 */
export const PARCEL_SUMMARY_ROW_CLASS =
  "flex w-full min-w-0 flex-row flex-wrap items-stretch justify-start gap-3 sm:gap-4";


/** Value tiles join the parent summary row at all breakpoints (no full-width wrapper). */
export const PARCEL_SUMMARY_VALUE_PAIR_ROW_CLASS = "contents";

/**
 * Parcel tiles: border + radius on the outer frame, padding + scroll on an inner body.
 * Putting `overflow-x-auto` on the same element as `rounded-*` + `border` draws a double edge in some engines.
 */
const PARCEL_SUMMARY_TILE_FRAME_BASE = `${DASHBOARD_TILE_RADIUS_CLASS} flex min-h-0 min-w-0 flex-col border border-slate-200/90 bg-white`;

const PARCEL_SUMMARY_TILE_FRAME_CLIPPED = `${PARCEL_SUMMARY_TILE_FRAME_BASE} overflow-hidden`;

/** Same frame as parcel tiles but overflow visible so label popovers are not clipped. */
const PARCEL_SUMMARY_TILE_FRAME_POPOVER_SAFE = `${PARCEL_SUMMARY_TILE_FRAME_BASE} overflow-visible`;

export const PARCEL_SUMMARY_TILE_BODY_CLASS =
  "flex min-h-0 min-w-0 flex-col justify-start gap-1.5 px-3.5 py-2.5 sm:px-4 sm:py-3";

/** Parcel summary tile: shrink-wraps to content (capped by max-w-full) so tiles share rows until they wrap. */
export const PARCEL_SUMMARY_TILE_CLASS = `${PARCEL_SUMMARY_TILE_FRAME_CLIPPED} w-max max-w-full min-w-0`;

/**
 * Parcel summary tile when the label uses a floating definition popover ({@link PARCEL_SUMMARY_TILE_CLASS} clips).
 */
export const PARCEL_SUMMARY_TILE_CLASS_POPOVER = `${PARCEL_SUMMARY_TILE_FRAME_POPOVER_SAFE} w-max max-w-full min-w-0`;

/** Value tiles: same content-sized width as {@link PARCEL_SUMMARY_TILE_CLASS}. */
export const PARCEL_SUMMARY_VALUE_TILE_CLASS = `${PARCEL_SUMMARY_TILE_FRAME_CLIPPED} w-max max-w-full min-w-0`;

/**
 * Douglas comps-grid lookup CTA (found): colorful full-tile link, same family as
 * rent / levy tiles. Entire surface is the hit target (no underline-only cue).
 */
export const DOUGLAS_COMPS_GRID_FOUND_TILE_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} group flex w-full min-w-0 cursor-pointer flex-col gap-2 border border-white/25 bg-gradient-to-br from-teal-600 via-emerald-700 to-slate-900 p-4 text-left text-white shadow-md transition-[filter,transform] hover:brightness-105 active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 sm:gap-2.5 sm:p-5`;

/**
 * None-found comps-grid tile: same full-tile shape as found, violet gradient
 * (not Changed/amber, not COUNTY DATA GAP red). Links to Assessor property details.
 */
export const DOUGLAS_COMPS_GRID_MISSING_TILE_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} group flex w-full min-w-0 cursor-pointer flex-col gap-2 border border-white/25 bg-gradient-to-br from-violet-600 via-purple-700 to-slate-900 p-4 text-left text-white shadow-md transition-[filter,transform] hover:brightness-105 active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 sm:gap-2.5 sm:p-5`;

export const DOUGLAS_COMPS_GRID_FOUND_TILE_TITLE_CLASS =
  "w-full min-w-0 text-lg font-semibold leading-snug text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] sm:text-xl";

export const DOUGLAS_COMPS_GRID_FOUND_TILE_META_CLASS =
  "text-sm leading-relaxed text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]";

/** Missing / error / loading shells (not a CTA). */
export const DOUGLAS_COMPS_GRID_STATUS_TILE_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} w-full min-w-0 border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-5`;

/** Value tile variant for label popovers (see {@link PARCEL_SUMMARY_TILE_CLASS_POPOVER}). */
export const PARCEL_SUMMARY_VALUE_TILE_CLASS_POPOVER = `${PARCEL_SUMMARY_TILE_FRAME_POPOVER_SAFE} w-max max-w-full min-w-0`;

/** Space from the COUNTY DATA GAP header to the incident copy below it. */
export const COUNTY_SERVICE_GAP_HEADER_TO_BODY_GAP_CLASS = "gap-1.5";

/** Header + body column: same header-to-copy gap on tiles and CountyServiceGapCallout. */
export const COUNTY_SERVICE_GAP_STACK_CLASS = `flex flex-col ${COUNTY_SERVICE_GAP_HEADER_TO_BODY_GAP_CLASS}`;

/** Same inner layout as {@link PARCEL_SUMMARY_TILE_BODY_CLASS} (label-to-content gap). */
export const COUNTY_SERVICE_GAP_SUMMARY_TILE_BODY_CLASS =
  PARCEL_SUMMARY_TILE_BODY_CLASS;

/** Status row inside a county-gap summary tile (below the tile label). */
export const COUNTY_SERVICE_GAP_SUMMARY_TILE_STATUS_ROW_CLASS =
  "pointer-events-none relative z-[1] flex min-w-0 items-start gap-2";

/** County service gap summary tile (e.g. unavailable comps PDF). Same surface as {@link COUNTY_SERVICE_GAP_CALLOUT_SURFACE_CLASS}. Full width of the summary row. */
export const COUNTY_SERVICE_GAP_SUMMARY_TILE_CLASS = `${COUNTY_SERVICE_GAP_CALLOUT_SURFACE_CLASS} flex min-h-0 min-w-0 w-full flex-col overflow-visible shadow-sm`;

/** Incident-specific status under {@link CountyServiceGapHeader} inside a gap summary tile. */
export const COUNTY_SERVICE_GAP_TILE_STATUS_CLASS =
  "min-w-0 flex-1 text-sm font-normal leading-snug text-red-950 sm:text-[0.9375rem] sm:leading-snug";

/**
 * Compact status badge on summary tiles (Changed, county-gap). Pair with a tone
 * class. Same shape as levy-tile Changed: thick border, uppercase, extrabold.
 */
export const SUMMARY_TILE_STATUS_BADGE_BASE_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border-2 px-2 py-1 text-xs font-extrabold uppercase leading-none tracking-wide shadow-[0_1px_0_rgba(0,0,0,0.25)]";

/** Amber Changed badge (levy tiles, Mill levy chip). */
export const LEVY_CHANGED_BADGE_TONE_CLASS =
  "border-amber-950 bg-amber-300 text-amber-950";

/**
 * White On the ballot badge (levy tiles during a TABOR Notice period).
 * Phone-first large type; desktop stays smaller. Border reads white–black–white:
 * outer white rim, inset black line, white fill.
 */
export const BALLOT_PROPOSAL_NOTICE_BADGE_BASE_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-md border-2 border-white bg-white px-3.5 py-3.5 text-lg font-extrabold uppercase leading-none tracking-wide text-black shadow-[inset_0_0_0_2px_#000] sm:gap-2 sm:px-3 sm:py-2.5 sm:text-base";

/**
 * Locked ballot-proposal panel chrome (levy detail dialog).
 *
 * Pair with the mill YoY **Historical change** box (`levyYoYSurfaceClasses`):
 * same light fill (`bg-red-50`) + dark text so both stay readable, but do **not**
 * share a solid frame — ballot uses a thick dashed brighter alarm border so the
 * two panels do not look related.
 *
 * Do not swap back to solid-red filled headers / white-on-red body (hard to read)
 * or dark brick borders. Source of truth for the urgent surface class below.
 *
 * Closed-face layout (see `BallotProposalNoticeSection`):
 * 1. Eyebrow {@link BALLOT_PROPOSAL_NOTICE_EYEBROW_CLASS} + warning triangle
 * 2. Election heading (date line unchanged)
 * 3. Punchy closed summary
 * 4. Optional parcel impact line (levy modal; Notice mills + assessed only)
 * 5. Collapsed disclosure (default closed)
 */
export const BALLOT_PROPOSAL_NOTICE_PANEL_URGENT_CLASS =
  "border-4 border-dashed border-red-600 bg-red-50 text-red-950";

/**
 * Proposed tax increase / revenue-limit eyebrow on the ballot panel.
 * One step larger than body/base so it leads the closed face.
 */
export const BALLOT_PROPOSAL_NOTICE_EYEBROW_CLASS =
  "flex items-center gap-2 text-lg font-extrabold uppercase leading-none tracking-wide text-red-800 sm:gap-2.5 sm:text-xl";

/** Archive measure cards: ask line without warning chrome (triangle lives on section head). */
export const BALLOT_PROPOSAL_NOTICE_EYEBROW_NEUTRAL_CLASS =
  "flex items-center gap-2 text-sm font-bold uppercase leading-none tracking-wide text-slate-700 sm:text-base";

/** Warning triangle slot beside the ballot eyebrow. */
export const BALLOT_PROPOSAL_NOTICE_EYEBROW_ICON_CLASS =
  "inline-flex size-7 shrink-0 items-center justify-center text-red-600 sm:size-8";

/** Non-urgent fallback when a Notice entry is not an increase tone. */
export const BALLOT_PROPOSAL_NOTICE_PANEL_NEUTRAL_CLASS =
  "border-2 border-slate-300 bg-slate-50 text-slate-900";

/** Home address-search jump to the county Notice list (solid red; full width). */
export const HOME_BALLOT_PROPOSAL_NOTICE_JUMP_BUTTON_CLASS =
  "w-full cursor-pointer rounded-md border border-red-900/30 bg-red-700 px-5 py-3 text-lg font-bold uppercase leading-snug tracking-wide text-white shadow-md shadow-red-950/15 transition-colors hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/45 focus-visible:ring-offset-2";

/**
 * Post-election home jump to the 2026 election results list (slate,
 * not red urgency). Full width under the search form.
 */
export const HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_BUTTON_CLASS =
  "w-full cursor-pointer rounded-md border-2 border-slate-700 bg-slate-100 px-5 py-3 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-600/40 focus-visible:ring-offset-2";

/**
 * Sticky unlocked-home title-bar jump for the archive ballot list: solid white
 * button on the slate-700 bar so it reads as a control, not another quiet link.
 * Not live-election red.
 */
export const HOME_LANDING_JUMP_EMPHASIZED_CLASS = `cursor-pointer ${RADIUS_CONTROL_CLASS} border-2 border-white bg-white px-3 py-2 text-left text-base font-bold leading-snug text-slate-900 shadow-sm transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-700`;

/** Red county-gap badge (e.g. Prior $ missing on mill chart). Light fill + dark text, same recipe as Changed. */
export const COUNTY_SERVICE_GAP_BADGE_TONE_CLASS =
  "border-red-950 bg-red-200 text-red-950";

/**
 * Glossary control inside {@link PARCEL_SUMMARY_TILE_LABEL_CLASS}: match label caps + scale;
 * inherit the parent label's color/weight/size. Flex row keeps the hint icon on the same
 * line as the label. Underline the words only ({@link PARCEL_SUMMARY_TILE_GLOSSARY_TEXT_CLASS}).
 */
export const PARCEL_SUMMARY_TILE_GLOSSARY_LINK_CLASS =
  "inline-flex items-center gap-1 whitespace-nowrap uppercase text-inherit focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700/35 focus-visible:ring-offset-2";

/** Indigo underline on the label words, not the trailing hint icon. */
export const PARCEL_SUMMARY_TILE_GLOSSARY_TEXT_CLASS = TOOL_LINK_UNDERLINE_CLASS;

/**
 * Glossary popover trigger on property details rows (sentence case, not tile uppercase).
 * Inline so labels flow like plain dt copy; wrapping is owned by the parent label column
 * (spaces only — field labels do not mid-break words). Color/weight match sibling labels.
 */
export const PARCEL_RECORD_GLOSSARY_LINK_CLASS =
  `inline text-sm font-medium text-inherit ${TOOL_LINK_UNDERLINE_CLASS}`;

/** In-table section titles (e.g. Land Line): match {@link ParcelRecordCountyTables} section row typography. */
export const PARCEL_RECORD_SECTION_TITLE_GLOSSARY_LINK_CLASS =
  `inline text-base font-semibold text-inherit ${TOOL_LINK_UNDERLINE_CLASS} sm:text-lg`;

/** In-table column headers: inherit table header size/weight/color from parent {@code th}. */
export const PARCEL_RECORD_TABLE_HEADER_GLOSSARY_LINK_CLASS =
  `inline font-medium text-inherit ${TOOL_LINK_UNDERLINE_CLASS}`;

export const PARCEL_SUMMARY_TILE_LABEL_CLASS =
  "text-xs font-semibold uppercase tracking-[0.14em] text-slate-500";

export const PARCEL_SUMMARY_TILE_VALUE_CLASS =
  "text-xl font-semibold tabular-nums leading-tight tracking-tight text-slate-900 sm:text-2xl";

export const PARCEL_SUMMARY_TILE_ADDRESS_CLASS =
  "text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg";

/**
 * Rent-mode summary tiles: levy/metro-scale presence (not tiny dashboard chips).
 * Different hue set/order than levy tiles so the rows do not compete.
 *
 * Do **not** reuse {@link LEVY_STACK_TILE_GRID_CLASS} as-is: its `auto-fill` keeps
 * empty columns, so 2–3 rent tiles sit as partial-width chips. Mobile is an
 * explicit single column (`grid-cols-1`) so each tile is 100% of the parent;
 * `sm+` uses `auto-fit` (empty tracks collapse) with the same 14rem min as levy.
 */
export const RENT_SUMMARY_ROW_CLASS =
  "grid w-full min-w-0 grid-cols-1 justify-items-stretch gap-2 sm:gap-3 sm:[grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))]";

export const RENT_SUMMARY_TILE_FRAME_CLASS = `${DASHBOARD_TILE_RADIUS_CLASS} flex h-full min-h-[5.5rem] w-full min-w-0 flex-col justify-center overflow-hidden border border-white/25 shadow-md sm:min-h-[6.25rem]`;

export const RENT_SUMMARY_TILE_BODY_CLASS =
  "flex h-full min-h-0 w-full min-w-0 flex-col justify-center gap-2 px-4 py-4 sm:gap-2.5 sm:px-5 sm:py-5";

/** Your estimated property tax (/mo) — rose / pink (not levy indigo). */
export const RENT_SUMMARY_TILE_TAX_MONTHLY_CLASS = `${RENT_SUMMARY_TILE_FRAME_CLASS} bg-gradient-to-br from-rose-600 via-pink-700 to-fuchsia-950 text-white`;

/** All tax for this property (/yr) — cyan / slate (not levy teal). */
export const RENT_SUMMARY_TILE_TAX_ANNUAL_CLASS = `${RENT_SUMMARY_TILE_FRAME_CLASS} bg-gradient-to-br from-cyan-600 via-sky-700 to-slate-900 text-white`;

/** Total number of units — lime / forest (not levy amber). */
export const RENT_SUMMARY_TILE_UNITS_CLASS = `${RENT_SUMMARY_TILE_FRAME_CLASS} bg-gradient-to-br from-lime-600 via-green-700 to-emerald-950 text-white`;

/**
 * Label = levy authority key size ({@code TILE_DESC_MILLS_CLASS} in LevyStackVisualization).
 * Value = levy estimated-$ size ({@code LEVY_TILE_USD_CLASS}).
 */
export const RENT_SUMMARY_TILE_LABEL_CLASS =
  "w-full min-w-0 text-lg font-semibold leading-snug text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] sm:text-xl";

export const RENT_SUMMARY_TILE_VALUE_CLASS =
  "min-w-0 max-w-full text-[1.625rem] font-bold tabular-nums leading-none tracking-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.28)]";

/** Suffix (/mo, /yr) ≈ levy mills subline scale. */
export const RENT_SUMMARY_TILE_VALUE_SUFFIX_CLASS =
  "ml-1.5 text-base font-semibold text-white/90 sm:text-lg";

/**
 * Dashboard multi-account switcher: a real control button (not a summary tile).
 * Soft salmon fill + dark text — AA contrast (≥4.5:1) on default/hover/active.
 * Do not compose from parcel tile frames (`bg-white` / slate borders fight these colors).
 * Full width of the summary column (lg 1/3; stacked = full content width).
 * Readable status at address size; `gap-0` + one-step-tighter vertical pad so intrinsic
 * height never exceeds Address/Owner-style tiles (action cue is larger than a tile label).
 */
export const PARCEL_SUMMARY_ACCOUNT_SWITCH_BUTTON_CLASS =
  `flex w-full min-w-0 cursor-pointer flex-col items-center justify-center gap-0 ${DASHBOARD_TILE_RADIUS_CLASS} border border-[#C56A52] bg-[#E8A090] px-3.5 py-2 text-center shadow-sm transition-colors hover:border-[#B85A45] hover:bg-[#E09A88] active:border-[#A84E3C] active:bg-[#D98978] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85A45]/55 focus-visible:ring-offset-2 sm:px-4 sm:py-2.5`;

/**
 * Action cue inside {@link PARCEL_SUMMARY_ACCOUNT_SWITCH_BUTTON_CLASS} (~7.2:1 on fill).
 * Secondary to the account-kind line; keep readable (not tile-label micro type).
 */
export const PARCEL_SUMMARY_ACCOUNT_SWITCH_BUTTON_TITLE_CLASS =
  "text-sm font-semibold leading-tight text-[#3F1A14] sm:text-base";

/**
 * Active account kind (~6.8:1 on fill). Primary readable status; same scale as
 * {@link PARCEL_SUMMARY_TILE_ADDRESS_CLASS}.
 */
export const PARCEL_SUMMARY_ACCOUNT_SWITCH_BUTTON_META_CLASS =
  "text-base font-bold leading-tight tracking-tight text-[#451E18] sm:text-lg";

/**
 * Metro percent cards: wrap into content-sized columns. Default grid `align-items: stretch`
 * keeps tiles on the same row equal height; pair buttons with `flex flex-col items-start h-full`
 * so copy stays top-aligned inside the tile.
 */
export const METRO_PERCENT_TILES_GRID_CLASS =
  "grid min-w-0 justify-items-stretch gap-4 sm:justify-items-start sm:gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,10.5rem),max-content))]";

/**
 * Decorative "Details ›" on tappable dashboard tiles. Parent needs `group`; the
 * interactive control (full-tile button/link) carries the accessible name.
 */
export const TILE_DETAILS_CUE_ON_DARK_CLASS =
  "pointer-events-none shrink-0 text-sm font-bold text-white underline decoration-white/80 underline-offset-2 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] group-hover:decoration-white group-hover:decoration-2 group-active:decoration-white group-focus-within:decoration-white group-focus-within:decoration-2 motion-reduce:transition-none";

/** Same cue on light surfaces (e.g. metro share tile). */
export const TILE_DETAILS_CUE_ON_LIGHT_CLASS =
  "pointer-events-none shrink-0 text-sm font-bold text-slate-900 underline decoration-slate-600 underline-offset-2 group-hover:decoration-slate-800 group-hover:decoration-2 group-active:decoration-slate-800 group-focus-within:decoration-slate-800 group-focus-within:decoration-2 motion-reduce:transition-none";

/**
 * Major section headings on the home metro + levy flow (e.g. levy stack, metro breakdown).
 * Typography only — vertical separation lives on
 * {@link DASHBOARD_SECTION_STACK_CLASS} / {@link DASHBOARD_SECTION_LEAD_STACK_CLASS},
 * not margin on the heading (avoids compounding with parent `space-y`).
 */
export const DASHBOARD_SECTION_HEADING_CLASS =
  "text-xl font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl";

/**
 * Gap between major locked-report TOC sections (and Own|Rent chrome → first
 * section). Owns "air above" the title. Pair with
 * {@link DASHBOARD_SECTION_LEAD_STACK_CLASS} inside each section.
 */
export const DASHBOARD_SECTION_STACK_CLASS = "space-y-6 sm:space-y-8";

/**
 * Heading → meta / badge / body inside one TOC section. Tighter than
 * {@link DASHBOARD_SECTION_STACK_CLASS} so titles sit closer to their content
 * (no empty-looking band under the h3).
 */
export const DASHBOARD_SECTION_LEAD_STACK_CLASS = "space-y-2 sm:space-y-3";

/**
 * Short local ring when {@code focusNearestDashboardSection} sets {@code data-arrive}.
 * Put this on a **block** visual target (tile grid, section wrapper), not a table
 * cell — box-shadow rings on {@code th}/{@code td} paint under neighboring cells.
 * Outside ring + offset (not inset). Locked-report main column uses
 * {@link HOME_DASHBOARD_MAIN_COLUMN_ARRIVE_CLIP_CLASS}; table sections keep
 * horizontal scroll **inside** the arrive wrapper so the ring is not clipped
 * (see {@link DashboardHScrollTable}).
 */
export const DASHBOARD_SECTION_ARRIVE_TARGET_CLASS =
  "data-[arrive]:rounded-lg data-[arrive]:ring-2 data-[arrive]:ring-indigo-600 data-[arrive]:ring-offset-4 data-[arrive]:ring-offset-white";

/**
 * Right-edge bleed below `lg` only (same 1rem / 1.25rem as arrive-clip `px-4` /
 * `sm:px-5`). Left inset stays aligned with section titles.
 */
export const DASHBOARD_HSCROLL_TABLE_BLEED_CLASS =
  "-mr-4 w-[calc(100%+1rem)] sm:-mr-5 sm:w-[calc(100%+1.25rem)] lg:mr-0 lg:w-full";

/** Scrollport that fills the bleed wrapper. */
export const DASHBOARD_HSCROLL_TABLE_SCROLL_CLASS =
  "max-w-full overflow-x-auto";

/**
 * Trailing inset inside the scrollport so far-right scroll still clears the
 * phone edge (matches left page pad). `inline-block min-w-full` grows with wide
 * tables without `w-max` + `width:100%` table preferred-width inflation.
 * Pair with tables that use `min-w-full` (not `w-full`) so columns hug content.
 */
export const DASHBOARD_HSCROLL_TABLE_END_PAD_CLASS =
  "inline-block min-w-full align-top pr-4 sm:pr-5 lg:pr-0";

/**
 * Soft slate cue when more columns sit past the right scroll edge.
 * No left-edge fade: it overlaid sticky / first-column labels and made them fuzzy.
 */
export const DASHBOARD_HSCROLL_TABLE_FADE_EDGE_CLASS =
  "pointer-events-none absolute inset-y-0 z-20 w-5 sm:w-6";

export const DASHBOARD_HSCROLL_TABLE_FADE_RIGHT_CLASS =
  `${DASHBOARD_HSCROLL_TABLE_FADE_EDGE_CLASS} right-0 bg-gradient-to-l from-slate-100/95 via-white/70 to-transparent`;

/**
 * Alias for {@link DASHBOARD_HSCROLL_TABLE_SCROLL_CLASS}. Prefer
 * {@link DashboardHScrollTable} for locked-report tables (bleed + end pad).
 */
export const PARCEL_RECORD_TABLE_SCROLL_CLASS =
  DASHBOARD_HSCROLL_TABLE_SCROLL_CLASS;
/**
 * Standalone section title outside {@link DASHBOARD_SECTION_STACK_CLASS}
 * (e.g. valuation history block that is not a locked-report TOC sibling).
 * Locked-report TOC headings use {@link DASHBOARD_SECTION_HEADING_CLASS} only —
 * parent stack gap supplies the lead-in.
 */
export const DASHBOARD_SECTION_HEADING_SPACED_CLASS =
  `${DASHBOARD_SECTION_HEADING_CLASS} mt-6 sm:mt-8`;

/** Subline under a dashboard section heading (e.g. export date, short hint). */
export const DASHBOARD_SECTION_META_CLASS = "text-sm text-slate-600";

/** Inline <code> in prose (Sources page, term definitions). Single class for consistent styling. */
export const CODE_INLINE_CLASS =
  `${RADIUS_INLINE_CLASS} bg-slate-100 px-1 py-0.5 font-mono text-sm text-slate-900`;

/**
 * Single disclosure toggle for show/hide controls: county help screenshots, levy table view,
 * metro "Check the math", etc. Pair with {@link TOOL_DISCLOSURE_ROW_ALIGN_CLASS}.
 * Width: full on small screens, shrink-to-content from `sm` (see stretch variant).
 */
const TOOL_OUTLINED_TOGGLE_BUTTON_CHROME_CLASS =
  `inline-flex cursor-pointer items-center gap-2 ${RADIUS_CONTROL_CLASS} border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`;

export const TOOL_OUTLINED_TOGGLE_BUTTON_CLASS =
  `${TOOL_OUTLINED_TOGGLE_BUTTON_CHROME_CLASS} w-full justify-center sm:w-auto sm:justify-start`;

/** Full-width at every breakpoint (values-section peer disclosure toggles). */
export const TOOL_OUTLINED_TOGGLE_BUTTON_STRETCH_CLASS =
  `${TOOL_OUTLINED_TOGGLE_BUTTON_CHROME_CLASS} w-full justify-center`;

/** Wrapper so outlined toggles span the card column on mobile and stay left-aligned. */
export const TOOL_DISCLOSURE_ROW_ALIGN_CLASS = "flex w-full justify-start";

export const INPUT_CLASS =
  `block w-full max-w-xs ${RADIUS_CONTROL_CLASS} border border-slate-300 bg-white px-3 py-2 text-base shadow-sm placeholder:text-slate-400 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/30`;

/**
 * Home address lookup row: county segment, street input, Search, and Try demo
 * share one label style and identical 48px control height.
 *
 * Component chrome lives in `src/app/globals.css` (`.home-address-lookup-*`).
 * These exports add layout utilities (width, flex) on top of those classes.
 * See `docs/county-config.md` → County search gate → Layout + CSS.
 */
export const HOME_ADDRESS_LOOKUP_LABEL_CLASS =
  "mb-1 whitespace-nowrap text-sm font-medium text-slate-800";

/** Street and advanced address inputs. Pairs with {@link HOME_ADDRESS_LOOKUP_LABEL_CLASS}. */
export const HOME_ADDRESS_LOOKUP_INPUT_CLASS =
  "home-address-lookup-input min-w-0 w-full";

/**
 * Search submit button. Shares the actions row with Try demo (flex-1 on narrow;
 * content-width from md beside the street field). See `.home-address-lookup-search`.
 */
export const HOME_ADDRESS_LOOKUP_SEARCH_CLASS =
  "home-address-lookup-search md:min-w-[8.75rem]";

/**
 * Try demo property. Always beside Search on the actions row. See
 * `.home-address-lookup-demo` in globals.css.
 */
export const HOME_ADDRESS_LOOKUP_DEMO_CLASS = "home-address-lookup-demo";

/**
 * County radiogroup shell. Full width when stacked; content-width on xl+ row.
 * See `.home-address-lookup-county-segment` in globals.css.
 */
export const HOME_ADDRESS_LOOKUP_COUNTY_SEGMENT_CLASS =
  "home-address-lookup-county-segment";

/**
 * County segment option button. Mobile: equal columns in full-width bar.
 * xl+: content-sized with xl:px-8 horizontal padding.
 */
export const HOME_ADDRESS_LOOKUP_COUNTY_OPTION_CLASS =
  "home-address-lookup-county-option";

export const CARD_CLASS_CLIPPED =
  `overflow-hidden ${RADIUS_SURFACE_CLASS} border border-slate-700 bg-slate-700`;

/** Same shell as {@link CARD_CLASS_CLIPPED} but overflow visible (e.g. popovers that must not clip). */
export const CARD_CLASS_TOOL_OVERFLOW_VISIBLE =
  `overflow-visible ${RADIUS_SURFACE_CLASS} border border-slate-700 bg-slate-700`;

export const CARD_HEADER_CLASS =
  "px-4 py-3 text-base font-semibold text-white sm:px-5";

/** Shared with {@link CARD_BODY_CLASS} and {@link CARD_BODY_CLASS_DROPDOWN} (hub cards include via {@link TOOL_CARD_HUB_BODY_CLASS}). */
export const CARD_BODY_PADDING_X = "px-4 sm:px-5";

/**
 * Vertical padding: mobile matches horizontal (py-4 + px-4). sm+ matches horizontal insets
 * (pt-5 / pb-5 with px-5) so content like tile grids does not read tighter to the header
 * than to the sides.
 */
export const CARD_BODY_PADDING_Y = "py-4 sm:pt-5 sm:pb-5";

export const CARD_BODY_CLASS = `bg-white ${CARD_BODY_PADDING_X} ${CARD_BODY_PADDING_Y}`;

/**
 * Bottom radius for the white panel under a slate header when the outer shell uses
 * {@link CARD_CLASS_TOOL_OVERFLOW_VISIBLE} (no section clipping). Use the same radius as the
 * shell (`rounded-lg`) so the white fill meets the border curve instead of square wedges.
 */
export const CARD_BODY_ROUNDED_BOTTOM_CLASS = "rounded-b-lg";

/** Hub home: full-card link (one tab stop, stretched hit target). Pair with hub header/body classes. */
export const TOOL_CARD_LINK_CLASS =
  `${CARD_CLASS_CLIPPED} group block cursor-pointer border outline-none transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-indigo-500 hover:shadow-xl active:translate-y-0 active:shadow-lg focus-visible:ring-2 focus-visible:ring-indigo-700/50 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:hover:translate-y-0`;

/** Hub tool cards only: header bar shifts slightly on card hover. */
export const TOOL_CARD_HUB_HEADER_CLASS = `${CARD_HEADER_CLASS} bg-slate-700 text-balance transition-colors duration-150 group-hover:bg-slate-600`;

/** Hub tool cards only: body picks up a light wash when the card is hovered. */
export const TOOL_CARD_HUB_BODY_CLASS = `${CARD_BODY_CLASS} transition-colors duration-150 group-hover:bg-indigo-50`;

/** For steps with a combobox or popover that must escape the card clipping. */
export const CARD_CLASS_DROPDOWN =
  `overflow-visible ${RADIUS_SURFACE_CLASS} border border-slate-700 bg-slate-700`;

export const CARD_HEADER_CLASS_DROPDOWN =
  "px-4 py-3 text-base font-semibold text-white sm:px-5";

export const CARD_BODY_CLASS_DROPDOWN = `rounded-b-lg bg-white ${CARD_BODY_PADDING_X} ${CARD_BODY_PADDING_Y}`;

/** Full width of parent card body; text still wraps naturally inside. */
export const INFO_DETAILS_WIDE_CLASS =
  `w-full overflow-hidden ${RADIUS_SURFACE_CLASS} border border-indigo-400 bg-indigo-50`;
