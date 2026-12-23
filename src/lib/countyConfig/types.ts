// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Shared TypeScript shapes for wired-county product config.
 *
 * County *data* (Arapahoe, Douglas, …) lives in sibling files such as
 * `arapahoe.ts` / `douglas.ts`. This module is types only — no URLs, no flags.
 *
 * Maintainer overview: `src/lib/countyConfig/README.md` and `docs/county-config.md`.
 */

/** Hosted query deep link: `https://{host}{path}?{queryParam}={id}`. */
export type CountyHostedQueryTemplate = {
  host: string;
  path: string;
  queryParam: string;
};

/**
 * County official property page deep link.
 * - `query` (default): `https://{host}{path}?{queryParam}={id}` (Arapahoe PPINum).
 * - `hashPath`: `https://{host}{path}#{hashPathTemplate}` with `{id}` / optional `{year}`
 *   (Douglas `#/details/{year}/{id}`).
 */
export type CountyParcelRecordUrlTemplate =
  | (CountyHostedQueryTemplate & { style?: "query" })
  | {
      style: "hashPath";
      host: string;
      /** Path before the hash (e.g. `/assessor/web/`). */
      path: string;
      /**
       * Hash path after `#`. Must include `{id}`. Include `{year}` when the county
       * SPA needs a year segment; fill from `year` (or a call-site override).
       */
      hashPathTemplate: string;
      /**
       * Year for `{year}` in `hashPathTemplate` when the SPA path needs one.
       * Maintainer stamp for this county data drop / SPA path — update when the
       * county details URL year changes. Not a Colorado statute invent.
       */
      year?: string;
    };

export type CountyLevyAspxAllowlist = {
  host: string;
  /** Pathname must end with this (case-insensitive), e.g. `/levy.aspx`. */
  pathSuffix: string;
};

export type CountyClerkRecorderSearchTemplate = {
  host: string;
  path: string;
  extraQuery: Record<string, string>;
  searchValueParam: string;
};

/** Public parcel id used in county URLs (Arapahoe AIN). Null = id-only accounts. */
export type CountyPublicParcelId = {
  digits: number;
  dashedPattern: RegExp;
};

/**
 * Layer-1 product sources and Layer-2 gap / in-progress opt-ins.
 * See `docs/county-config.md` (three layers). False on a product flag omits the control.
 */
export type CountyFeatures = {
  situs: boolean;
  /**
   * Lazy `{countyId}-parcel-record-by-pin` shards for Property details.
   * False: omit shard fetch (summary tiles / gap note only).
   */
  parcelRecordShards: boolean;
  /**
   * Lazy `{countyId}-valuation-history-by-account` shards (Douglas Realware
   * detail extract). False: omit valuation-history fetch.
   */
  valuationHistoryShards: boolean;
  compsPdf: boolean;
  /**
   * IN PROGRESS opt-in: sky **Coming soon** on Comparable properties while the
   * county has a comps PDF product but this site has not wired `urls.compsPdf`
   * yet. Mutually exclusive with {@link CountyFeatures.compsPdf} (gap hosting
   * failure requires compsPdf, so it cannot combine with this flag either) and
   * with {@link CountyFeatures.compsPdfFilesApiLookup}.
   */
  compsPdfInProgress: boolean;
  /**
   * Live county documents-list lookup for a comps-grid PDF (Douglas files API),
   * then outbound link to the county download URL when present. Mutually
   * exclusive with {@link CountyFeatures.compsPdf} and
   * {@link CountyFeatures.compsPdfInProgress}. Does not use `urls.compsPdf`.
   */
  compsPdfFilesApiLookup: boolean;
  bpp: boolean;
  millsHistory: boolean;
  /**
   * Metro purpose-row product (ops/debt/other). When on, also set
   * `residentLinks.millLevyPublicInfoForm`, `millLevyPublicInfoFormLabel`,
   * `millLeviesHub`, and `millLeviesHubLabel` (validated). Load purpose JSON
   * via `metroPurposesFileForCounty` for the resolved county only.
   */
  metroPurposes: boolean;
  /**
   * COUNTY DATA GAP opt-in: always-visible prior-year gap callouts on Appraised /
   * Assessed kind cards + mill-chart Prior $ missing badge + /sources prior-year note.
   * False: omit (do not reuse another county's story). Copy is county-keyed in
   * `countyPriorYearValuesGapNote.tsx` (Arapahoe vs Douglas differ).
   * Mutually exclusive with {@link CountyFeatures.priorYearValuesInProgress}.
   */
  priorYearValuesGap: boolean;
  /**
   * IN PROGRESS opt-in: sky **Coming soon** badge + /sources soft note while we
   * are still tracking down bulk prior-year assessed values (not a confirmed
   * COUNTY DATA GAP). Mutually exclusive with priorYearValuesGap.
   */
  priorYearValuesInProgress: boolean;
  /**
   * COUNTY DATA GAP opt-in: Assessor Data Mart incomplete-refresh callout.
   * Arapahoe-only today; false for counties that do not use that mart export.
   */
  dataMartRefreshGap: boolean;
  /**
   * COUNTY DATA GAP opt-in: mill PDF missing some tax-district numbers.
   */
  millPdfTaxDistrictGap: boolean;
  /**
   * Amber KNOWN ISSUE: locked-report banner (not sticky) under Jump to… +
   * /sources note when this county's shipped figures can disagree with the
   * Assessor site (tax year label, estimated property tax, etc.). Temporary
   * honesty chrome until fixed.
   */
  propertyDataAccuracyWarning: boolean;
  /**
   * Amber **Changed** badge on levy tiles when AUTH mill rates moved year over
   * year (Levy % history). Set **false** to hide those badges (e.g. during a
   * county TABOR Notice / ballot period so the ballot badge is the primary cue).
   *
   * Flip with {@link CountyFeatures.ballotProposalNotice} in the county file
   * (`arapahoe.ts` / `douglas.ts`). Docs: `docs/county-config.md`.
   */
  millRateChangedBadge: boolean;
  /**
   * Live TABOR Notice urgency chrome: white **On the ballot** badge, home /
   * locked-report red jumps, and unlocked-home measure list. Curated rows live
   * in `public/data/{countyId}-ballot-proposal-notice.json`. Set **false** after
   * the election. Pair with {@link CountyFeatures.ballotProposalNoticeArchive}
   * when the levy-detail past-tense panel should stay.
   *
   * Flip with {@link CountyFeatures.millRateChangedBadge} in the county file.
   * Lookup: `src/lib/ballotProposalNotice.ts`. Docs: `docs/county-config.md`.
   */
  ballotProposalNotice: boolean;
  /**
   * Past-tense Notice archive: unlocked-home results list and matching levy
   * details (what voters were asked; published Yes/No; Notice PDF cites). No
   * red jumps, no **On the ballot** badge, and no "you'll pay $X more" parcel
   * line (that would imply the ask took effect). Arapahoe **true** after Nov 2026; Douglas **false**. Keep the JSON
   * when this is on. Lookup: `src/lib/ballotProposalNotice.ts`.
   */
  ballotProposalNoticeArchive: boolean;
};

export type CountyFeatureKey = keyof CountyFeatures;

/**
 * show: render the feature.
 * omit: county never had a source; hide the control.
 * gap: we have a source and the county hosting failed; COUNTY DATA GAP.
 */
export type CountyFeaturePresentation = "show" | "omit" | "gap";

export type CountyKnownFailures = {
  compsPdfHostedFiles: boolean;
};

/**
 * One wired county's product config: identifiers, URL templates, feature flags,
 * gap opt-ins, and resident-facing search copy.
 *
 * Pair with `{countyId}-*` JSON under `public/data/` and a `/sources` methodology
 * module. Do not copy another county's gaps or purpose JSON.
 */
export type CountyConfig = {
  id: string;
  displayName: string;
  /** DOLA Property Tax Entities certifying-county filter. */
  dolaCertifyingCounty: string;
  /** Account-id length in the pin map (`pinDigits` on the account JSON). */
  identifierDigits: number;
  /** Short pastes still treated as an account id (Arapahoe PIN without leading zeros). */
  identifierPasteMinDigits: number;
  /**
   * When true, account ids may include letters (Douglas `C0123456` style).
   * Lookup normalizes to uppercase; digit-only padding rules do not apply.
   */
  identifierAllowsLetters?: boolean;
  publicParcelId: CountyPublicParcelId | null;
  /** Hosts allowed in constructed or validated county hrefs. */
  hostAllowlist: readonly string[];
  urls: {
    levyAspx: CountyLevyAspxAllowlist;
    parcelRecord: CountyParcelRecordUrlTemplate;
    compsPdf?: CountyHostedQueryTemplate;
    bppAccountDetails?: CountyHostedQueryTemplate;
    bppNoticeOfValuationPdf?: CountyHostedQueryTemplate;
    clerkRecorderSearch?: CountyClerkRecorderSearchTemplate;
  };
  residentLinks: {
    propertySearch: string;
    bppSearch?: string;
    /**
     * Assessor mill-levies hub (resident cite) when `features.metroPurposes` is on.
     * Required by `validateCountyConfig` for that flag.
     */
    millLeviesHub?: string;
    /** Visible hub link label when `millLeviesHub` is set (metro purposes cite). */
    millLeviesHubLabel?: string;
    /**
     * Primary mill-purpose source PDF (Public Info Form, Abstract, etc.) when
     * `features.metroPurposes` is on. Required by `validateCountyConfig` for that flag.
     */
    millLevyPublicInfoForm?: string;
    /** Visible PDF link label when `millLevyPublicInfoForm` is set. */
    millLevyPublicInfoFormLabel?: string;
  };
  /**
   * Resident phrase for the county's official property page (lowercase), used in
   * button labels such as "Open county {hostedPropertyPageName}".
   * Arapahoe: "parcel record". Douglas: "property details".
   */
  hostedPropertyPageName: string;
  /**
   * Where the locked-report Property tax tile gets its dollar.
   * - `levyStackDollars`: same dual-base (or single-base) math as the mill-levy
   *   stack total (`annualTaxDollarsForLevyStack`). Default for counties without
   *   a published face tax total. Face must equal stack when inputs match.
   * - `realwareTaxDollars`: Realware `taxDollars` + `alternateTaxDollars` for the
   *   face year (Douglas). Stack must reconcile to that face when history loads.
   * - `omit`: never show a face Property tax dollar.
   * Unknown / missing fields for the chosen mode → omit the dollar (fail closed).
   * Never silently use a second “local × total mills” product that can disagree
   * with the stack. Never silently use mills math when the mode is
   * `realwareTaxDollars`.
   */
  propertyTaxEstimateMode:
    | "levyStackDollars"
    | "realwareTaxDollars"
    | "omit";
  /** Sources this county has. False omits the control (never had a source). */
  features: CountyFeatures;
  /**
   * Known county hosting/export failures for features that exist.
   * compsPdfHostedFiles: COUNTY DATA GAP under Comparable properties (not omit).
   */
  knownFailures: CountyKnownFailures;
  /**
   * Wired neighbor county ids for address/account search fallback after a miss
   * in this county (county search gate tier 2). Curated shared-border / metro
   * adjacency only — never alphabetical fill. Empty until neighbors ship.
   */
  adjacentCountyIds: readonly string[];
  /** Home search note, e.g. "Arapahoe County only." */
  countyScopeNote: string;
  identifierPlaceholder: string;
  emptyIdentifierMessage: string;
  /** Use `{tried}` for the candidate id list. */
  identifierNotFoundTemplate: string;
  /** Shown when the resident searches by address and `features.situs` is off. */
  situsSearchOffMessage: string;
};
