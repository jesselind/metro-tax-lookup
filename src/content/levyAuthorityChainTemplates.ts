// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Canonical resident-facing strings for the authority chain panel.
 * JSON supplies facts only; wording lives here (KISS / DRY).
 *
 * Master trail (shared step order + chrome) + family packs (`school`, `county`,
 * `metro`, `fire`, `library`, `city`, `municipal_gid`, `regional_transportation`,
 * `local_levy`, `urban_drainage`, `conservation`, `law_enforcement`,
 * `water_quality`, `park_recreation`) inject
 * nouns, measure kinds, budget labels, and mills takeaways. Multiple
 * authorization steps belong in `measures[]` (chronological); closed summary
 * stays one short who/when line, with optional `also` elections.
 *
 * Ideology (also in `docs/levy-explainer-authoring.md`): always show the
 * next-best official source. Prefer the exact document; when it is missing,
 * wrong language, or dead, link where we looked (year file library / hub) so
 * residents understand why, and use openGaps for honest limits. Never invent
 * a 404 path or leave a sourced fact with nowhere to go when a hub exists.
 *
 * Hard-facts rule (ballot substance):
 * - `notice` / English `sample_ballot`: pack ballot body + `detail` from that PDF.
 * - Spanish sample (locked): if that is the only ballot wording we can link among
 *   currently published county files, **use it**. Do not imply English never existed.
 *   Set `ballotTextLanguage: "es"` + `ballotTextEnglishSource: "ai_translation"`.
 *   Link the Spanish PDF; intro via {@link nonEnglishSampleAiTranslatedMeasureIntro};
 *   AI English behind a collapsed disclosure
 *   (label discloses AI / not legal English; body is translated `detail` only).
 *   Disclose clearly: not legal English ballot text, not an official
 *   county English translation. Keep openGap + unlocated row for missing English.
 * - `unavailable`: {@link unavailableBallotMeasureBody} only; omit `detail`;
 *   put other official restatements in `supportingFacts` / `budget`.
 * Dead / resident-unreachable URLs are not cites.
 */

export const AUTHORITY_CHAIN_HEADING = "Who authorized this?";

/** Default bill wording for county-family entries when JSON omits `governmentBillName`. */
export const COUNTY_GOVERNMENT_BILL_NAME_DEFAULT = "the county";

/** Default bill wording for metro-family entries when JSON omits `governmentBillName`. */
export const METRO_GOVERNMENT_BILL_NAME_DEFAULT = "the district";

/** Default bill wording for fire-family entries when JSON omits `governmentBillName`. */
export const FIRE_GOVERNMENT_BILL_NAME_DEFAULT = "the fire district";

/** Default bill wording for library-family entries when JSON omits `governmentBillName`. */
export const LIBRARY_GOVERNMENT_BILL_NAME_DEFAULT = "the library district";

/** Default bill wording for city-family entries when JSON omits `governmentBillName`. */
export const CITY_GOVERNMENT_BILL_NAME_DEFAULT = "the city";

/** Default bill wording for municipal GID entries when JSON omits `governmentBillName`. */
export const MUNICIPAL_GID_GOVERNMENT_BILL_NAME_DEFAULT = "the district";
export const REGIONAL_TRANSPORTATION_GOVERNMENT_BILL_NAME_DEFAULT =
  "the district";

/** Default bill wording for local_levy entries when JSON omits `governmentBillName`. */
export const LOCAL_LEVY_GOVERNMENT_BILL_NAME_DEFAULT = "the county";

/** Default bill wording for urban_drainage entries when JSON omits `governmentBillName`. */
export const URBAN_DRAINAGE_GOVERNMENT_BILL_NAME_DEFAULT = "the district";

/** Default bill wording for conservation entries when JSON omits `governmentBillName`. */
export const CONSERVATION_GOVERNMENT_BILL_NAME_DEFAULT = "the district";

/** Default bill wording for law_enforcement entries when JSON omits `governmentBillName`. */
export const LAW_ENFORCEMENT_GOVERNMENT_BILL_NAME_DEFAULT = "the authority";

/** Default bill wording for water_quality entries when JSON omits `governmentBillName`. */
export const WATER_QUALITY_GOVERNMENT_BILL_NAME_DEFAULT = "the authority";

/** Default bill wording for park_recreation entries when JSON omits `governmentBillName`. */
export const PARK_RECREATION_GOVERNMENT_BILL_NAME_DEFAULT =
  "the park and recreation district";

/** Step titles shared across families (budget title comes from the pack). */
export const STEP_TITLE_WHO_GETS = "Who gets this money?";
export const STEP_TITLE_WHAT_CHANGED = "What changed?";
export const STEP_TITLE_HOW_VOTED = "How people voted";
export const STEP_TITLE_HOW_AUTHORIZED = "How this was authorized";

/** Fact labels shared across families (budget fact label comes from the pack). */
export const FACT_LABEL_COUNTY_LIST_NAME = "Name on the county tax list";
export const FACT_LABEL_BALLOT_TEXT = "Ballot text";
export const FACT_VALUE_COUNTY_ELECTION_NOTICE = "County election notice";
export const FACT_VALUE_COUNTY_SAMPLE_BALLOT = "County sample ballot";
/** Sample ballot linked in Spanish (English Notice/sample not located among published files). */
export const FACT_VALUE_COUNTY_SAMPLE_BALLOT_SPANISH_ONLY =
  "County sample ballot (Spanish)";
/** When no stable notice or sample ballot can be linked (next-best: hub). */
export const FACT_VALUE_BALLOT_TEXT_UNAVAILABLE =
  "Not available in county election files";
export const FACT_LABEL_METRO_ELECTION_RECORD = "Election record";
export const FACT_VALUE_METRO_BALLOT_TEXT_UNAVAILABLE =
  "Public ballot wording not located; official district record linked";
export const FACT_LABEL_CITY_RECORD = "City record";
export const FACT_VALUE_CITY_AUTHORIZATION_RECORD =
  "Official city budget or ordinance record linked";
export const FACT_LABEL_MUNICIPAL_GID_RECORD = "State or district record";
export const FACT_LABEL_REGIONAL_TRANSPORTATION_RECORD =
  "State or district record";
export const FACT_VALUE_MUNICIPAL_GID_AUTHORIZATION_RECORD =
  "Official state statute or district record linked";

/**
 * Allowed `authority.governingBody` ids in JSON (validation + future trail inject).
 * Do not invent unsourced summary claims from these (e.g. who "sets" the rate).
 */
export const GOVERNING_BODY_IDS = [
  "school_board",
  "board",
  "board_of_county_commissioners",
  "city_council",
  "town_board_of_trustees",
] as const;

export type LevyAuthorityChainGoverningBody =
  (typeof GOVERNING_BODY_IDS)[number];

export type LevyAuthorityChainFamily =
  | "school"
  | "county"
  | "metro"
  | "fire"
  | "library"
  | "city"
  | "municipal_gid"
  /** Title 32 art. 9 Regional Transportation District (property-tax levy limit). */
  | "regional_transportation"
  /** County-collected local mill under a state program statute (not a special district). */
  | "local_levy"
  /** Title 32 art. 11 Urban Drainage and Flood Control District (MHFD). */
  | "urban_drainage"
  /** Title 35 art. 70 conservation district (Colorado Soil Conservation Act). */
  | "conservation"
  /** Title 30 art. 11 part 4 county law enforcement authority. */
  | "law_enforcement"
  /** Title 25 art. 8.5 Cherry Creek Basin Water Quality Authority. */
  | "water_quality"
  /** Title 32 art. 1 park and recreation district. */
  | "park_recreation";

/** Static open-gap copy (no entry-specific numbers). */
export const OPEN_GAP_BODIES = {
  "no-fund-level-mill-split":
    "On your bill, this authority is one total mill rate, not separate amounts for each ballot issue. Public county records do not show how many mills came from each voter approval, from bond repayment, or from the base levy, so we cannot say which vote accounts for this year's change.",
  /**
   * Use when a measure's ballotTextKind is `unavailable`. Resident-facing only:
   * next-best is the year's county file library (show where we looked).
   */
  "no-stable-ballot-text":
    "For at least one ballot measure in this trail, Arapahoe County's published election files do not include a Notice of Election or a usable English sample ballot. We link that year's Past Elections File Library section so you can see what the county posted. Vote totals still come from the Official Summary Report.",
  /**
   * Use when the linked sample is non-English and the measure body English is
   * an AI translation (ballotTextLanguage es + ballotTextEnglishSource
   * ai_translation).
   */
  "ballot-text-spanish-only-ai-translation":
    "For at least one ballot measure in this trail, we could not locate an English Notice of Election or English sample ballot among Arapahoe County's currently published election files. Those files do include a Spanish sample ballot with the measure wording, which we link. That does not mean an English ballot never existed. The English wording in the measure step is an AI translation of that Spanish sample. It is not the legal English ballot text, and it is not an official county English translation.",
  "metro-election-records-unlocated":
    "The district's public records describe this authorization, but we could not locate public ballot wording or a certified yes/no tally. We link the official district record we found and do not estimate the missing details.",
  /**
   * Fire (and similar) multi-county districts when vote facts are Arapahoe-only.
   */
  "multi-county-arapahoe-votes-only":
    "This district covers parts of more than one county. The yes and no totals here are Arapahoe County's certified counts only, not the full district-wide total across every county.",
  /**
   * Resident county has no bundled multi-year AUTH mills / Levy % history yet.
   */
  "no-resident-county-mills-history":
    "We have not yet bundled multi-year mill rates from this county's Levy % PDFs for this authority. The mills on your levy stack still come from this county's published levy data.",
  /**
   * City temporary mill reductions under TABOR (council-set billed rate below a
   * higher historical ceiling). Rate table shows one total only.
   */
  "city-temporary-mill-reduction":
    "The city publishes one total mill rate on your bill. Recent city budgets say City Council has used temporary reductions to stay under TABOR, below a higher historical rate that needs voter approval to raise. From the county rate table alone, we cannot show a separate temporary-reduction line versus that historical ceiling.",
  /**
   * Municipal GID: founding town/city ordinance not at a stable public URL.
   */
  "municipal-gid-founding-ordinance-unlocated":
    "Colorado law says the town or city board sits as this district's board. Town budget records name Ordinance No. 383, Series 1999 as the founding ordinance, but we have not yet located a public copy of that ordinance text itself.",
  /**
   * Municipal GID: remaining principal / amortization still not located.
   */
  "municipal-gid-bond-debt-records-unlocated":
    "This trail cites Town budget and minutes for budgeted Series 2006 debt service, a Board-directed $85,000 early principal transfer, and the Town's stated 2027 payoff date. It does not state remaining principal or audit remittance postings. We have not yet located an amortization schedule or EMMA continuing disclosure that states the balance still owed.",
  /**
   * RTD: property-tax trail only; sales tax is the main local funder and is
   * outside this panel.
   */
  "rtd-sales-tax-funding-separate":
    "This trail covers the property-tax mill on your levy list. RTD's main local funding is sales tax, which is a separate tax and is not part of this property-tax authorization trail.",
  /**
   * UDFCD / MHFD main mill: South Platte is a separate stack line.
   */
  "udfcd-main-south-platte-separate-levy":
    "County tax lists often show a separate Urban Drainage South Platte levy (about 0.1 mills) in addition to this main district mill. That is a different bill line. This trail covers the main district mill only.",
  /**
   * UDFCD / MHFD South Platte mill: main district mill is a separate stack line.
   */
  "udfcd-south-platte-main-separate-levy":
    "County tax lists often show a separate main Urban Drainage & Flood mill (about 0.9 mills) in addition to this South Platte levy. That is a different bill line. This trail covers the South Platte mill only.",
  /**
   * Conservation district: statute requires a qualified-elector vote before any
   * mill; we have not located that election for this district.
   */
  "conservation-mill-election-unlocated":
    "State law says this district cannot collect a property-tax mill until qualified electors approve a levy. County property-tax tables show 0.000 mills for the years we track. We have not located a published mill-levy election for this district, so we cannot say whether qualified electors ever approved a levy that is not being collected today.",
  /**
   * Law enforcement authority: 1993 mill-increase ballot, 1998 ballot wording,
   * and the creation election are not in published county election files.
   */
  "law-enforcement-ballot-records-unlocated":
    "State law says electors must approve creating a law enforcement authority. The 2025 county budget describes later voter approvals in 1993 and 1998, and we link the 1998 certified yes/no totals for Ballot Issue 5A. We have not located the 1993 ballot wording, the 1998 ballot wording, or the creation election among Arapahoe County's published election files.",
  /**
   * Water quality authority: billed mill vs statute/general mill after a
   * temporary TABOR reduction.
   */
  "water-quality-temporary-mill-reduction":
    "The authority publishes one total mill rate on your bill. Recent authority budgets show a general mill with a temporary mill levy reduction so collections stay under TABOR, below the one-half mill ceiling in state law. From the county rate table alone, we cannot show a separate temporary-reduction line versus that general mill.",
  /**
   * Water quality authority: recreation, building-permit, and wastewater fees
   * are separate from this property-tax mill.
   */
  "water-quality-fees-separate":
    "This trail covers the property-tax mill on your levy list. The authority also collects recreation, building-permit, and wastewater fees. Those fees are not part of this property-tax authorization trail.",
  /**
   * Gallagher mill-adjustment vote after statewide Amendment B (2020).
   * Do not conclude the local vote is void or still the legal basis for
   * this year's mill move.
   */
  "gallagher-repealed-later-assessment-rate-laws":
    "In November 2020, statewide Amendment B repealed the Gallagher Amendment from the Colorado Constitution. The official Blue Book said the legislature may still lower assessment rates after that repeal, and that raising them would need a vote of the people. From the county mill table alone, we cannot say whether this year's mill change is the 2019 vote, a later assessment-rate change, or both.",
} as const;

/**
 * Parameterized gap: billed total vs ballot max after a temporary tax credit ends.
 * Numbers come from the entry's mills pair + TABOR retention measure (not pack prose).
 */
export const OPEN_GAP_NO_TEMPORARY_CREDIT_MILL_SPLIT =
  "no-temporary-credit-mill-split" as const;

export type LevyAuthorityChainOpenGapId =
  | keyof typeof OPEN_GAP_BODIES
  | typeof OPEN_GAP_NO_TEMPORARY_CREDIT_MILL_SPLIT;

export function temporaryCreditMillSplitOpenGapBody(params: {
  publisherBillName: string;
  currentMills: string;
  currentYear: number;
  ballotIssue?: string;
  maxAuthorizedMills: number;
}): string {
  const max = params.maxAuthorizedMills.toFixed(3);
  const publisher = capitalizeResidentPhrase(params.publisherBillName);
  const authorization = params.ballotIssue
    ? `Ballot Issue ${params.ballotIssue}'s`
    : "The authorization's";
  return `${publisher} publishes one total rate on the bill (${params.currentMills} mills for Tax Year ${params.currentYear}). ${authorization} maximum rate of ${max} mills is not that same total, so the ballot cap does not describe every part of today's published county rate. From the rate table alone, we cannot separate how much of the jump came from ending the temporary tax credit versus other small year-to-year changes.`;
}

/** All known openGap ids (static + parameterized). */
export const KNOWN_OPEN_GAP_IDS: ReadonlySet<LevyAuthorityChainOpenGapId> =
  new Set<LevyAuthorityChainOpenGapId>([
    ...(Object.keys(OPEN_GAP_BODIES) as Array<keyof typeof OPEN_GAP_BODIES>),
    OPEN_GAP_NO_TEMPORARY_CREDIT_MILL_SPLIT,
  ]);

export const VOTES_STEP_BODY = "County certified totals:";
export const METRO_AUTHORIZATION_STEP_BODY = "Official district records:";
export const CITY_AUTHORIZATION_STEP_BODY = "Official city records:";
export const MUNICIPAL_GID_AUTHORIZATION_STEP_BODY =
  "Official state and district records:";
export const REGIONAL_TRANSPORTATION_AUTHORIZATION_STEP_BODY =
  "Official state and district records:";
export const CONSERVATION_AUTHORIZATION_STEP_BODY =
  "Official state and district records:";
export const LAW_ENFORCEMENT_AUTHORIZATION_STEP_BODY =
  "Official state and county records:";
export const WATER_QUALITY_AUTHORIZATION_STEP_BODY =
  "Official state and district records:";

export type LevyAuthorityChainMeasureKind =
  | "override"
  | "bond"
  | "debt_free_mill"
  | "tabor_revenue_retention"
  /** Metro O&M / general mill authorization (bill-first `titlePlain` required). */
  | "operations_mill"
  /** Metro authorization documented without a public ballot-issue letter. */
  | "metro_authorization"
  /**
   * District financing / pledge action after elector authorization (not a new
   * elector vote). Body is plain `detail`; do not use eligible-elector lead.
   */
  | "metro_commitment"
  /**
   * City Council authorization documented without a Ballot Issue letter
   * (for example an annual tax levy ordinance or budget-stated temporary mill
   * reduction). Bill-first `titlePlain` + `detail` + cited `approval` required.
   */
  | "city_authorization"
  /**
   * Municipal GID board fact under Title 31 (town or city board sits as the
   * GID board). Bill-first `titlePlain` + `detail` + cited `approval` required.
   */
  | "municipal_gid_board"
  /**
   * RTD property-tax levy limit under Title 32 art. 9 (C.R.S. § 32-9-120).
   * Bill-first `titlePlain` + `detail` + cited `approval` required.
   */
  | "regional_transportation_levy_limit"
  /**
   * Conservation-district levy limit under Title 35 art. 70 (C.R.S. § 35-70-109).
   * Bill-first `titlePlain` + `detail` + cited `approval` required.
   */
  | "conservation_levy_limit"
  /**
   * County law-enforcement-authority levy limit under Title 30 art. 11 part 4
   * (C.R.S. § 30-11-406). Bill-first `titlePlain` + `detail` + cited
   * `approval` required.
   */
  | "law_enforcement_levy_limit"
  /**
   * Cherry Creek Basin Water Quality Authority levy limit under Title 25
   * art. 8.5 (C.R.S. § 25-8.5-111). Bill-first `titlePlain` + `detail` + cited
   * `approval` required.
   */
  | "water_quality_levy_limit";

const CITY_COUNCIL_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "City Council set",
  also_approved: "City Council also set",
  earlier_approved: "City Council earlier set",
};

const MUNICIPAL_GID_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "Colorado law says",
  also_approved: "Colorado law also says",
  earlier_approved: "Colorado law earlier said",
};

const REGIONAL_TRANSPORTATION_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "Colorado law says",
  also_approved: "Colorado law also says",
  earlier_approved: "Colorado law earlier said",
};

const CONSERVATION_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "Colorado law says",
  also_approved: "Colorado law also says",
  earlier_approved: "Colorado law earlier said",
};

const LAW_ENFORCEMENT_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "Colorado law says",
  also_approved: "Colorado law also says",
  earlier_approved: "Colorado law earlier said",
};

const WATER_QUALITY_BODY_LEAD_PHRASES: Record<
  LevyAuthorityChainBodyLead,
  string
> = {
  approved: "Colorado law says",
  also_approved: "Colorado law also says",
  earlier_approved: "Colorado law earlier said",
};

export type LevyAuthorityChainBodyLead =
  | "approved"
  | "also_approved"
  | "earlier_approved";

export const BODY_LEAD_PHRASES: Record<LevyAuthorityChainBodyLead, string> = {
  approved: "Voters approved",
  also_approved: "Voters also approved",
  earlier_approved: "Voters earlier approved",
};

/**
 * Prefixed voter-approval lead for measure bodies. Election outcomes must not
 * stand alone: use the entry's `summarySource.text` (same phrase as the closed
 * summary lead) before "voters approved" / also / earlier.
 */
export function attributedVotersApprovalLead(
  summaryAttribution: string,
  bodyLead: LevyAuthorityChainBodyLead,
): string {
  const attr = summaryAttribution.trim();
  if (!attr) {
    throw new Error(
      "summaryAttribution is required before a Voters approved lead",
    );
  }
  const phrase = BODY_LEAD_PHRASES[bodyLead];
  const lead = phrase.charAt(0).toLowerCase() + phrase.slice(1);
  return `${attr}, ${lead}`;
}

const METRO_BODY_LEAD_PHRASES: Record<LevyAuthorityChainBodyLead, string> = {
  approved: "Eligible electors approved",
  also_approved: "Eligible electors also approved",
  earlier_approved: "Eligible electors earlier approved",
};

/**
 * Measure-step body when `ballotTextKind` is `unavailable`.
 * Claims only that voters approved the named issue in that election (vote
 * totals stay on How people voted + resultsSource). Does not interpolate
 * program detail. Reusable for every family/kind until a live ballot PDF exists.
 */
export function unavailableBallotMeasureBody(
  ballotIssue: string,
  electionMonthYear: string,
  summaryAttribution: string,
): string {
  const lead = attributedVotersApprovalLead(summaryAttribution, "approved");
  return `${lead} Ballot Issue ${ballotIssue} in ${electionMonthYear}. The county's published election files do not include the ballot wording for this measure.`;
}

/**
 * Sentence used when English Notice/sample was not located among currently
 * published county files (Spanish sample is linked separately). Linked at
 * build time to the year's Past Elections File Library hub.
 */
export const NON_ENGLISH_SAMPLE_ENGLISH_NOT_LOCATED_SENTENCE =
  "We could not locate an English Notice of Election or English sample ballot among the currently published files.";

/**
 * Measure-step intro when the official linked sample is Spanish (English
 * Notice/sample not located among currently published county files) and English
 * substance is an AI translation behind {@link AUTHORITY_CHAIN_AI_TRANSLATION_DISCLOSURE}.
 * Plain findability ("we could only locate"); do not imply an English ballot never
 * existed. The English-not-located sentence is linked to the file-library hub at
 * build time.
 */
export function nonEnglishSampleAiTranslatedMeasureIntro(params: {
  ballotIssue: string;
  electionMonthYear: string;
  /** Resident language label, e.g. "Spanish". */
  languageLabel: string;
  /** Same attribution phrase as closed summary (`summarySource.text`). */
  summaryAttribution: string;
}): string {
  const lead = attributedVotersApprovalLead(
    params.summaryAttribution,
    "approved",
  );
  return `${lead} Ballot Issue ${params.ballotIssue} in ${params.electionMonthYear}. We could only locate a sample ballot in ${params.languageLabel}. ${NON_ENGLISH_SAMPLE_ENGLISH_NOT_LOCATED_SENTENCE}`;
}

/** School pack: override cap sentence; interpolates curated max mills per year. */
export const OVERRIDE_MAX_MILL_SENTENCE =
  "The rate could not rise by more than one mill in any one year.";

export function overrideMaxMillSentence(maxMillIncreasePerYear: number): string {
  if (maxMillIncreasePerYear === 1) {
    return OVERRIDE_MAX_MILL_SENTENCE;
  }
  return `The rate could not rise by more than ${maxMillIncreasePerYear} mills in any one year.`;
}

const SCHOOL_BOND_REPAYMENT_CHANGE_SENTENCE =
  "Bonds may be sold over time, so the repayment part of your school tax can change.";

const SCHOOL_BOND_CEILING_SENTENCE =
  "That vote set ceilings. It did not lock in one fixed share of today's total rate.";

const METRO_BOND_REPAYMENT_CHANGE_SENTENCE =
  "Bonds may be sold over time, so the repayment part of your metro district tax can change.";

const METRO_BOND_CEILING_SENTENCE =
  "That vote set ceilings. It did not lock in one fixed share of today's total rate.";

const FIRE_BOND_REPAYMENT_CHANGE_SENTENCE =
  "Bonds may be sold over time, so the repayment part of your fire district tax can change.";

const FIRE_BOND_CEILING_SENTENCE =
  "That vote set ceilings. It did not lock in one fixed share of today's total rate.";

const SCHOOL_DEBT_FREE_MILL_CLOSING = "That is a mill levy, not a bond.";

/**
 * Default mills chrome for school and county packs when the entry does not
 * supply an entry-specific `mills.stepBody` takeaway.
 */
export const MILLS_STEP_BODY =
  "The county publishes one total rate for this authority each year. The figures below compare two tax years.";

export type LevyAuthorityChainMillsBodyTerm = {
  termId: "term-mill-levy" | "term-tabor" | "term-gallagher-amendment";
  match: string;
};

export type LevyAuthorityChainBallotTitleOptions = {
  titleYearSuffix?: string;
  /** Plain-language title after "Ballot Issue X: " (required for some kinds). */
  titlePlain?: string;
};

export type LevyAuthorityChainFamilyPack = {
  budgetStepTitle: string;
  budgetFactLabel: string;
  /** Default "What changed?" body when JSON omits `mills.stepBody`. */
  millsStepBody: string;
  /** Glossary popovers on the default mills body (entry may override via `mills.bodyTerms`). */
  millsBodyTerms: readonly LevyAuthorityChainMillsBodyTerm[];
  measureKinds: ReadonlySet<LevyAuthorityChainMeasureKind>;
  approvalStepTitle: string;
  approvalStepBody: string;
  ballotFactLabel: string;
  unavailableBallotFactValue: string;
  unavailableMeasureBody: (
    ballotIssue: string | undefined,
    electionMonthYear: string,
    summaryAttribution: string,
  ) => string;
  ballotStepTitle: (
    ballotIssue: string | undefined,
    kind: LevyAuthorityChainMeasureKind,
    options?: LevyAuthorityChainBallotTitleOptions,
  ) => string;
  /**
   * Ballot-framed measure body for official English `notice` / `sample_ballot`
   * text. Do not use for Spanish AI-translated samples
   * (`ballotTextLanguage: "es"` + `ballotTextEnglishSource: "ai_translation"`);
   * the builder supplies findability copy + disclosed translation instead.
   * For `unavailable`, the builder uses {@link unavailableBallotMeasureBody}
   * (hard-facts rule).
   */
  ballotStepBody: (
    kind: LevyAuthorityChainMeasureKind,
    detail: string,
    bodyLead: LevyAuthorityChainBodyLead,
    options?: {
      maxMillIncreasePerYear?: number;
      maxAuthorizedMills?: number;
      /** County TABOR retention: who keeps revenue (e.g. "the county"). */
      governmentBillName?: string;
      /**
       * Closed-summary attribution phrase (`summarySource.text`). Required
       * when the body lead is a Voters approved / also / earlier phrase.
       */
      summaryAttribution?: string;
    },
  ) => string;
  budgetBody: (authorityShortName: string, detail: string) => string;
};

const SCHOOL_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: "What the district's budget says",
  budgetFactLabel: "District budget",
  millsStepBody: MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["override", "bond", "debt_free_mill"]),
  approvalStepTitle: STEP_TITLE_HOW_VOTED,
  approvalStepBody: VOTES_STEP_BODY,
  ballotFactLabel: FACT_LABEL_BALLOT_TEXT,
  unavailableBallotFactValue: FACT_VALUE_BALLOT_TEXT_UNAVAILABLE,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    return unavailableBallotMeasureBody(
      ballotIssue ?? "",
      electionMonthYear,
      summaryAttribution,
    );
  },
  ballotStepTitle(ballotIssue, kind, options) {
    const yearPart = options?.titleYearSuffix
      ? ` (${options.titleYearSuffix})`
      : "";
    switch (kind) {
      case "override":
        return `Ballot Issue ${ballotIssue}: More operating money`;
      case "bond":
        return `Ballot Issue ${ballotIssue}: Borrowing for buildings${yearPart}`;
      case "debt_free_mill":
        return `Ballot Issue ${ballotIssue}: Debt-free schools mill levy`;
      default:
        throw new Error(`school pack does not support measure kind: ${kind}`);
    }
  },
  ballotStepBody(kind, detail, bodyLead, options) {
    const lead = attributedVotersApprovalLead(
      options?.summaryAttribution ?? "",
      bodyLead,
    );
    switch (kind) {
      case "override": {
        const parts = [`${lead} ${detail}.`];
        if (options?.maxMillIncreasePerYear != null) {
          parts.push(overrideMaxMillSentence(options.maxMillIncreasePerYear));
        }
        return parts.join(" ");
      }
      case "bond":
        return `${lead} borrowing ${detail}. ${SCHOOL_BOND_CEILING_SENTENCE} ${SCHOOL_BOND_REPAYMENT_CHANGE_SENTENCE}`;
      case "debt_free_mill":
        return `${lead} a tax increase (${detail}) for classroom and facility needs, paid in cash instead of new bonds for those costs. ${SCHOOL_DEBT_FREE_MILL_CLOSING}`;
      default:
        throw new Error(`school pack does not support measure kind: ${kind}`);
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

const COUNTY_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: "What the county's budget says",
  budgetFactLabel: "County budget",
  millsStepBody: MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["tabor_revenue_retention"]),
  approvalStepTitle: STEP_TITLE_HOW_VOTED,
  approvalStepBody: VOTES_STEP_BODY,
  ballotFactLabel: FACT_LABEL_BALLOT_TEXT,
  unavailableBallotFactValue: FACT_VALUE_BALLOT_TEXT_UNAVAILABLE,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    return unavailableBallotMeasureBody(
      ballotIssue ?? "",
      electionMonthYear,
      summaryAttribution,
    );
  },
  ballotStepTitle(ballotIssue, kind, options) {
    switch (kind) {
      case "tabor_revenue_retention": {
        const titlePlain = options?.titlePlain?.trim();
        if (!titlePlain) {
          throw new Error(
            "tabor_revenue_retention requires titlePlain (bill-first step title)",
          );
        }
        return `Ballot Issue ${ballotIssue}: ${titlePlain}`;
      }
      default:
        throw new Error(`county pack does not support measure kind: ${kind}`);
    }
  },
  ballotStepBody(kind, detail, bodyLead, options) {
    const lead = attributedVotersApprovalLead(
      options?.summaryAttribution ?? "",
      bodyLead,
    );
    switch (kind) {
      case "tabor_revenue_retention": {
        if (options?.maxAuthorizedMills == null) {
          throw new Error(
            "tabor_revenue_retention requires maxAuthorizedMills",
          );
        }
        const governmentBillName =
          options?.governmentBillName?.trim() ||
          COUNTY_GOVERNMENT_BILL_NAME_DEFAULT;
        const max = options.maxAuthorizedMills.toFixed(3);
        return `${lead} letting ${governmentBillName} keep and spend money that under TABOR would otherwise have to go back to taxpayers, for needs such as ${detail}. People often call this kind of vote de-Brucing. The ballot said this was without a new tax and without raising the maximum rate (${max} mills).`;
      }
      default:
        throw new Error(`county pack does not support measure kind: ${kind}`);
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

function requireTrimmedBallotTitlePlain(
  titlePlain: string | undefined,
  kind: LevyAuthorityChainMeasureKind,
): string {
  const trimmed = titlePlain?.trim();
  if (!trimmed) {
    throw new Error(
      `${kind} requires titlePlain (bill-first step title)`,
    );
  }
  return trimmed;
}

/**
 * Default metro "What changed?" chrome. Rate figures themselves are derived
 * from the AUTH mills series (same source as the history chart), not from this
 * sentence. Entry `mills.stepBody` may replace this when a short takeaway helps.
 * Do not narrate Change from last year / Most notable selection rules here;
 * that belongs on `/sources`.
 */
export const METRO_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this district each year.";

/**
 * Metropolitan / Title-32 special district pack. First consumer: Sky Ranch
 * (`4571`). Kinds cover common metro ballots: debt, O&M mill authorizations,
 * TABOR retention, documented authorizations without a ballot letter, and
 * later district commitments (e.g. capital pledge). Prefer `titlePlain` for
 * bill-first titles.
 */
const METRO_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: "What the district's budget says",
  budgetFactLabel: "District budget",
  millsStepBody: METRO_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set([
    "bond",
    "operations_mill",
    "tabor_revenue_retention",
    "metro_authorization",
    "metro_commitment",
  ]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: METRO_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_METRO_ELECTION_RECORD,
  unavailableBallotFactValue: FACT_VALUE_METRO_BALLOT_TEXT_UNAVAILABLE,
  unavailableMeasureBody(_ballotIssue, electionMonthYear) {
    return `Eligible electors authorized this in ${electionMonthYear}. We could not locate public ballot wording for the authorization.`;
  },
  ballotStepTitle(ballotIssue, kind, options) {
    const titlePlain = requireTrimmedBallotTitlePlain(options?.titlePlain, kind);
    switch (kind) {
      case "bond":
      case "operations_mill":
      case "tabor_revenue_retention":
      case "metro_authorization":
      case "metro_commitment":
        return ballotIssue ? `Ballot Issue ${ballotIssue}: ${titlePlain}` : titlePlain;
      default:
        throw new Error(`metro pack does not support measure kind: ${kind}`);
    }
  },
  ballotStepBody(kind, detail, bodyLead, options) {
    const lead = METRO_BODY_LEAD_PHRASES[bodyLead];
    switch (kind) {
      case "bond":
        return `${lead} borrowing ${detail}. ${METRO_BOND_CEILING_SENTENCE} ${METRO_BOND_REPAYMENT_CHANGE_SENTENCE}`;
      case "operations_mill":
        return `${lead} ${detail}.`;
      case "tabor_revenue_retention": {
        if (options?.maxAuthorizedMills == null) {
          throw new Error(
            "tabor_revenue_retention requires maxAuthorizedMills",
          );
        }
        const governmentBillName =
          options?.governmentBillName?.trim() ||
          METRO_GOVERNMENT_BILL_NAME_DEFAULT;
        const max = options.maxAuthorizedMills.toFixed(3);
        return `${lead} letting ${governmentBillName} keep and spend money that under TABOR would otherwise have to go back to taxpayers, for needs such as ${detail}. People often call this kind of vote de-Brucing. The ballot said this was without a new tax and without raising the maximum rate (${max} mills).`;
      }
      case "metro_authorization":
        return `${lead} ${detail}.`;
      case "metro_commitment": {
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("metro_commitment requires detail");
        }
        return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
      }
      default:
        throw new Error(`metro pack does not support measure kind: ${kind}`);
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default fire "What changed?" chrome. Rate figures are AUTH-derived (same
 * helper as metro). Entry `mills.stepBody` may replace this takeaway.
 */
export const FIRE_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this fire district each year.";

/**
 * Default library "What changed?" chrome. Rate figures are AUTH-derived (same
 * helper as metro/fire). Entry `mills.stepBody` may replace this takeaway.
 */
export const LIBRARY_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this library district each year.";

/**
 * Default local_levy "What changed?" chrome. Rate figures are AUTH-derived
 * (same helper as fire/library). Entry `mills.stepBody` may replace this.
 */
export const LOCAL_LEVY_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this levy each year.";

/**
 * Default urban drainage "What changed?" chrome. Rate figures are AUTH-derived
 * (same helper as fire/library). Entry `mills.stepBody` may replace this.
 */
export const URBAN_DRAINAGE_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this drainage district each year.";

/**
 * Default park and recreation "What changed?" chrome. Rate figures are
 * AUTH-derived (same helper as fire/library). Entry `mills.stepBody` may
 * replace this.
 */
export const PARK_RECREATION_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this park and recreation district each year.";

/**
 * Shared Ballot Issue + certified-votes pack for fire, library, local_levy,
 * urban_drainage, and park_recreation (Voters language; AUTH-derived What
 * changed?; trailing How people voted). Optional budget chrome overrides keep
 * local_levy from saying "district".
 */
function ballotSpecialDistrictPack(options: {
  packLabel: string;
  millsStepBody: string;
  governmentBillNameDefault: string;
  bondCeilingSentence: string;
  bondRepaymentChangeSentence: string;
  budgetStepTitle?: string;
  budgetFactLabel?: string;
}): LevyAuthorityChainFamilyPack {
  const {
    packLabel,
    millsStepBody,
    governmentBillNameDefault,
    bondCeilingSentence,
    bondRepaymentChangeSentence,
    budgetStepTitle = "What the district's budget says",
    budgetFactLabel = "District budget",
  } = options;
  return {
    budgetStepTitle,
    budgetFactLabel,
    millsStepBody,
    millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
    measureKinds: new Set([
      "bond",
      "operations_mill",
      "tabor_revenue_retention",
    ]),
    approvalStepTitle: STEP_TITLE_HOW_VOTED,
    approvalStepBody: VOTES_STEP_BODY,
    ballotFactLabel: FACT_LABEL_BALLOT_TEXT,
    unavailableBallotFactValue: FACT_VALUE_BALLOT_TEXT_UNAVAILABLE,
    unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
      return unavailableBallotMeasureBody(
        ballotIssue ?? "",
        electionMonthYear,
        summaryAttribution,
      );
    },
    ballotStepTitle(ballotIssue, kind, titleOptions) {
      const titlePlain = requireTrimmedBallotTitlePlain(
        titleOptions?.titlePlain,
        kind,
      );
      switch (kind) {
        case "bond":
        case "operations_mill":
        case "tabor_revenue_retention":
          return `Ballot Issue ${ballotIssue}: ${titlePlain}`;
        default:
          throw new Error(
            `${packLabel} pack does not support measure kind: ${kind}`,
          );
      }
    },
    ballotStepBody(kind, detail, bodyLead, bodyOptions) {
      const lead = attributedVotersApprovalLead(
        bodyOptions?.summaryAttribution ?? "",
        bodyLead,
      );
      switch (kind) {
        case "bond":
          return `${lead} borrowing ${detail}. ${bondCeilingSentence} ${bondRepaymentChangeSentence}`;
        case "operations_mill":
          return `${lead} ${detail}.`;
        case "tabor_revenue_retention": {
          if (bodyOptions?.maxAuthorizedMills == null) {
            throw new Error(
              "tabor_revenue_retention requires maxAuthorizedMills",
            );
          }
          const governmentBillName =
            bodyOptions?.governmentBillName?.trim() ||
            governmentBillNameDefault;
          const max = bodyOptions.maxAuthorizedMills.toFixed(3);
          return `${lead} letting ${governmentBillName} keep and spend money that under TABOR would otherwise have to go back to taxpayers, for needs such as ${detail}. People often call this kind of vote de-Brucing. The ballot said this was without a new tax and without raising the maximum rate (${max} mills).`;
        }
        default:
          throw new Error(
            `${packLabel} pack does not support measure kind: ${kind}`,
          );
      }
    },
    budgetBody(authorityShortName, detail) {
      return `${authorityShortName}'s budget ${detail}.`;
    },
  };
}

/**
 * Fire protection district pack. First consumer: South Metro Fire (`4100`).
 * Coordinated Ballot Issue + county certified votes (school-like trail), with
 * AUTH-derived What changed? (metro-like mills). Actor language: Voters.
 */
const FIRE_PACK: LevyAuthorityChainFamilyPack = ballotSpecialDistrictPack({
  packLabel: "fire",
  millsStepBody: FIRE_MILLS_STEP_BODY,
  governmentBillNameDefault: FIRE_GOVERNMENT_BILL_NAME_DEFAULT,
  bondCeilingSentence: FIRE_BOND_CEILING_SENTENCE,
  bondRepaymentChangeSentence: FIRE_BOND_REPAYMENT_CHANGE_SENTENCE,
});

/**
 * Library district pack. First consumer: Arapahoe Library District (`4026`).
 * Same trail shape as fire (Voters + Ballot Issue + certified votes;
 * AUTH-derived What changed?).
 */
const LIBRARY_PACK: LevyAuthorityChainFamilyPack = ballotSpecialDistrictPack({
  packLabel: "library",
  millsStepBody: LIBRARY_MILLS_STEP_BODY,
  governmentBillNameDefault: LIBRARY_GOVERNMENT_BILL_NAME_DEFAULT,
  bondCeilingSentence:
    "That vote set ceilings. It did not lock in one fixed share of today's total rate.",
  bondRepaymentChangeSentence:
    "Bonds may be sold over time, so the repayment part of your library-district tax can change.",
});

/**
 * Local levy (state program) pack. First consumer: Arapahoe Developmental
 * Disabilities AUTH `2999` (county-collected mill under CRS Title 25.5 / former
 * 27-10.5; not a special district board). Same trail shape as fire/library
 * (Voters + Ballot Issue + certified votes; AUTH-derived What changed?).
 * Budget chrome uses county nouns, not "district".
 */
const LOCAL_LEVY_PACK: LevyAuthorityChainFamilyPack = ballotSpecialDistrictPack({
  packLabel: "local_levy",
  millsStepBody: LOCAL_LEVY_MILLS_STEP_BODY,
  governmentBillNameDefault: LOCAL_LEVY_GOVERNMENT_BILL_NAME_DEFAULT,
  budgetStepTitle: "What the county's budget says",
  budgetFactLabel: "County budget",
  bondCeilingSentence:
    "That vote set ceilings. It did not lock in one fixed share of today's total rate.",
  bondRepaymentChangeSentence:
    "Bonds may be sold over time, so the repayment part of this levy can change.",
});

/**
 * Urban drainage / flood control district pack (Title 32, art. 11). First
 * consumer: Urban Drainage & Flood Control District / MHFD main mill via
 * registry `udfcd-main` (Arapahoe AUTH `4712`, Douglas AUTH `4002`). Same trail
 * shape as fire/library (Voters + Ballot Issue + certified votes; AUTH-derived
 * What changed?). South Platte levy is a separate registry row / follow-up.
 */
const URBAN_DRAINAGE_PACK: LevyAuthorityChainFamilyPack = ballotSpecialDistrictPack({
  packLabel: "urban_drainage",
  millsStepBody: URBAN_DRAINAGE_MILLS_STEP_BODY,
  governmentBillNameDefault: URBAN_DRAINAGE_GOVERNMENT_BILL_NAME_DEFAULT,
  bondCeilingSentence:
    "That vote set ceilings. It did not lock in one fixed share of today's total rate.",
  bondRepaymentChangeSentence:
    "Bonds may be sold over time, so the repayment part of your drainage-district tax can change.",
});

/**
 * Park and recreation district pack (Title 32, art. 1). First consumer: South
 * Suburban Park and Recreation District via registry
 * `south-suburban-park-recreation` (Arapahoe AUTH `4650`, Douglas AUTH `4045`).
 * Same trail shape as fire/library (Voters + Ballot Issue + certified votes;
 * AUTH-derived What changed?). First trail: 2017 4B mill extension, 2017 4C
 * GO debt, 2019 7A Gallagher mill adjustment with annual-audit condition.
 * Amendment B (2020) is statewide context on that 7A step, not a district
 * Ballot Issue. Do not conclude 7A is void or still this year's mill basis.
 */
const PARK_RECREATION_PACK: LevyAuthorityChainFamilyPack = ballotSpecialDistrictPack({
  packLabel: "park_recreation",
  millsStepBody: PARK_RECREATION_MILLS_STEP_BODY,
  governmentBillNameDefault: PARK_RECREATION_GOVERNMENT_BILL_NAME_DEFAULT,
  bondCeilingSentence:
    "That vote set ceilings. It did not lock in one fixed share of today's total rate.",
  bondRepaymentChangeSentence:
    "Bonds may be sold over time, so the repayment part of your park-and-recreation tax can change.",
});

/**
 * Default city "What changed?" chrome. Rate figures are AUTH-derived (same
 * helper as metro/fire). Entry `mills.stepBody` may replace this takeaway.
 */
export const CITY_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this city each year.";

/** Shared city pack step title for budget-cited council mill authorizations. */
export const CITY_BUDGET_STEP_TITLE = "What the city's budget says";

const CITY_BOND_REPAYMENT_CHANGE_SENTENCE =
  "Bonds may be sold over time, so the repayment part of your city tax can change.";

const CITY_BOND_CEILING_SENTENCE =
  "That vote set ceilings. It did not lock in one fixed share of today's total rate.";

/**
 * Municipal / home-rule city pack. First consumer: City of Aurora (`3001`).
 * AUTH-derived What changed? Fold approval/votes onto each measure step
 * (metro-like chronology) so several council actions or Ballot Issues can stack
 * without a trailing duplicate dump. `city_authorization` uses the pack budget
 * step title ("What the city's budget says"); `titlePlain` becomes a fact
 * subhead under that step (same chrome as the cited budget approval fact).
 * Actor language: City Council for `city_authorization`; Voters for coordinated
 * Ballot Issue kinds.
 */
const CITY_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: CITY_BUDGET_STEP_TITLE,
  budgetFactLabel: "City budget",
  millsStepBody: CITY_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set([
    "bond",
    "operations_mill",
    "tabor_revenue_retention",
    "city_authorization",
  ]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: CITY_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_CITY_RECORD,
  unavailableBallotFactValue: FACT_VALUE_CITY_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `City Council authorized this in ${electionMonthYear}. We could not locate a separate public ordinance PDF for the authorization.`;
  },
  ballotStepTitle(ballotIssue, kind, options) {
    switch (kind) {
      case "bond":
      case "operations_mill":
      case "tabor_revenue_retention": {
        const titlePlain = requireTrimmedBallotTitlePlain(
          options?.titlePlain,
          kind,
        );
        return ballotIssue
          ? `Ballot Issue ${ballotIssue}: ${titlePlain}`
          : titlePlain;
      }
      case "city_authorization":
        // Pack chrome; measure titlePlain is a fact subhead, not this step title.
        return CITY_BUDGET_STEP_TITLE;
      default:
        throw new Error(`city pack does not support measure kind: ${kind}`);
    }
  },
  ballotStepBody(kind, detail, bodyLead, options) {
    switch (kind) {
      case "bond": {
        const lead = attributedVotersApprovalLead(
          options?.summaryAttribution ?? "",
          bodyLead,
        );
        return `${lead} borrowing ${detail}. ${CITY_BOND_CEILING_SENTENCE} ${CITY_BOND_REPAYMENT_CHANGE_SENTENCE}`;
      }
      case "operations_mill": {
        const lead = attributedVotersApprovalLead(
          options?.summaryAttribution ?? "",
          bodyLead,
        );
        return `${lead} ${detail}.`;
      }
      case "tabor_revenue_retention": {
        const lead = attributedVotersApprovalLead(
          options?.summaryAttribution ?? "",
          bodyLead,
        );
        if (options?.maxAuthorizedMills == null) {
          throw new Error(
            "tabor_revenue_retention requires maxAuthorizedMills",
          );
        }
        const governmentBillName =
          options?.governmentBillName?.trim() ||
          CITY_GOVERNMENT_BILL_NAME_DEFAULT;
        const max = options.maxAuthorizedMills.toFixed(3);
        return `${lead} letting ${governmentBillName} keep and spend money that under TABOR would otherwise have to go back to taxpayers, for needs such as ${detail}. People often call this kind of vote de-Brucing. The ballot said this was without a new tax and without raising the maximum rate (${max} mills).`;
      }
      case "city_authorization": {
        const lead = CITY_COUNCIL_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("city_authorization requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(`city pack does not support measure kind: ${kind}`);
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default municipal GID "What changed?" chrome. Rate figures are AUTH-derived
 * (same helper as metro/city). Entry `mills.stepBody` may replace this takeaway.
 */
export const MUNICIPAL_GID_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this district each year.";

/** Step title for statute-cited municipal GID board facts. */
export const MUNICIPAL_GID_BOARD_STEP_TITLE = "Who sits as the board?";

export const MUNICIPAL_GID_BUDGET_STEP_TITLE =
  "What the district's budget says";

/**
 * Municipal general improvement district pack (Title 31, art. 25, part 6).
 * First consumer: Antelope Hills GID (`4042`). AUTH-derived What changed?
 * Fold approval onto each measure (city-like). Closed summary uses the same
 * linked `summarySource` lead contract as other families (`According to …`),
 * then plain `headlinePlain` (no voters / City Council glue). Kind shipped
 * today: `municipal_gid_board`. Add bond / operations_mill /
 * tabor_revenue_retention to `measureKinds` when a public Ballot Issue cite
 * exists and `summarySource` still fits a voters-approved lead.
 */
const MUNICIPAL_GID_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: MUNICIPAL_GID_BUDGET_STEP_TITLE,
  budgetFactLabel: "District budget",
  millsStepBody: MUNICIPAL_GID_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["municipal_gid_board"]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: MUNICIPAL_GID_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_MUNICIPAL_GID_RECORD,
  unavailableBallotFactValue: FACT_VALUE_MUNICIPAL_GID_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `This district's board authorized this in ${electionMonthYear}. We could not locate a separate public ballot PDF for the authorization.`;
  },
  ballotStepTitle(_ballotIssue, kind) {
    switch (kind) {
      case "municipal_gid_board":
        return MUNICIPAL_GID_BOARD_STEP_TITLE;
      default:
        throw new Error(
          `municipal_gid pack does not support measure kind: ${kind}`,
        );
    }
  },
  ballotStepBody(kind, detail, bodyLead) {
    switch (kind) {
      case "municipal_gid_board": {
        const lead = MUNICIPAL_GID_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("municipal_gid_board requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(
          `municipal_gid pack does not support measure kind: ${kind}`,
        );
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default RTD "What changed?" chrome. Rate figures are AUTH-derived. Entry
 * `mills.stepBody` may replace this takeaway (RTD uses a zero-mill note).
 */
export const REGIONAL_TRANSPORTATION_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this district each year.";

/** Step title for statute-cited RTD property-tax levy limit. */
export const REGIONAL_TRANSPORTATION_LEVY_LIMIT_STEP_TITLE =
  "Property-tax levy limit";

export const REGIONAL_TRANSPORTATION_BUDGET_STEP_TITLE =
  "What the district's budget says";

export const FACT_VALUE_REGIONAL_TRANSPORTATION_AUTHORIZATION_RECORD =
  "Official state statute or district record linked";

/**
 * Regional Transportation District pack (Title 32, art. 9). First consumer:
 * RTD (`match.registryId` `rtd`; Arapahoe AUTH `4528`, Douglas AUTH `4010`).
 * AUTH-derived What changed?. Fold approval onto each measure (municipal_gid-
 * like). Closed summary: linked `summarySource` lead + plain `headlinePlain`.
 * Kind shipped today: `regional_transportation_levy_limit` (C.R.S. § 32-9-120).
 * Do not invent a property-tax Ballot Issue; sales-tax elections stay out of
 * this trail (openGap `rtd-sales-tax-funding-separate`).
 */
const REGIONAL_TRANSPORTATION_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: REGIONAL_TRANSPORTATION_BUDGET_STEP_TITLE,
  budgetFactLabel: "District budget",
  millsStepBody: REGIONAL_TRANSPORTATION_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["regional_transportation_levy_limit"]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: REGIONAL_TRANSPORTATION_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_REGIONAL_TRANSPORTATION_RECORD,
  unavailableBallotFactValue:
    FACT_VALUE_REGIONAL_TRANSPORTATION_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `This district's board authorized this in ${electionMonthYear}. We could not locate a separate public ballot PDF for the authorization.`;
  },
  ballotStepTitle(_ballotIssue, kind) {
    switch (kind) {
      case "regional_transportation_levy_limit":
        return REGIONAL_TRANSPORTATION_LEVY_LIMIT_STEP_TITLE;
      default:
        throw new Error(
          `regional_transportation pack does not support measure kind: ${kind}`,
        );
    }
  },
  ballotStepBody(kind, detail, bodyLead) {
    switch (kind) {
      case "regional_transportation_levy_limit": {
        const lead = REGIONAL_TRANSPORTATION_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("regional_transportation_levy_limit requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(
          `regional_transportation pack does not support measure kind: ${kind}`,
        );
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default conservation "What changed?" chrome. Rate figures are AUTH-derived.
 * Entry `mills.stepBody` may replace this takeaway (this district uses a
 * zero-mill note).
 */
export const CONSERVATION_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this district each year.";

/** Step title for statute-cited conservation-district levy limit. */
export const CONSERVATION_LEVY_LIMIT_STEP_TITLE = "Property-tax levy limit";

export const CONSERVATION_BUDGET_STEP_TITLE =
  "What the district's budget says";

export const FACT_LABEL_CONSERVATION_RECORD = "State or district record";
export const FACT_VALUE_CONSERVATION_AUTHORIZATION_RECORD =
  "Official state statute or district record linked";

/**
 * Conservation district pack (Title 35, art. 70 / Colorado Soil Conservation
 * Act). First consumer: West Arapahoe Conservation District AUTH `4744`.
 * AUTH-derived What changed?. Fold approval onto each measure (RTD-like).
 * Closed summary: linked `summarySource` lead + plain `headlinePlain`.
 * Kind shipped today: `conservation_levy_limit` (C.R.S. § 35-70-109).
 * Do not invent a property-tax Ballot Issue; a mill still needs a
 * qualified-elector vote (`openGap` `conservation-mill-election-unlocated`
 * when that election is not located).
 */
const CONSERVATION_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: CONSERVATION_BUDGET_STEP_TITLE,
  budgetFactLabel: "District budget",
  millsStepBody: CONSERVATION_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["conservation_levy_limit"]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: CONSERVATION_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_CONSERVATION_RECORD,
  unavailableBallotFactValue: FACT_VALUE_CONSERVATION_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `This district's board authorized this in ${electionMonthYear}. We could not locate a separate public ballot PDF for the authorization.`;
  },
  ballotStepTitle(_ballotIssue, kind) {
    switch (kind) {
      case "conservation_levy_limit":
        return CONSERVATION_LEVY_LIMIT_STEP_TITLE;
      default:
        throw new Error(
          `conservation pack does not support measure kind: ${kind}`,
        );
    }
  },
  ballotStepBody(kind, detail, bodyLead) {
    switch (kind) {
      case "conservation_levy_limit": {
        const lead = CONSERVATION_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("conservation_levy_limit requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(
          `conservation pack does not support measure kind: ${kind}`,
        );
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default law-enforcement "What changed?" chrome. Rate figures are AUTH-derived.
 * Entry `mills.stepBody` may replace this takeaway.
 */
export const LAW_ENFORCEMENT_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this authority each year.";

/** Step title for statute-cited law-enforcement-authority levy limit. */
export const LAW_ENFORCEMENT_LEVY_LIMIT_STEP_TITLE = "Property-tax levy limit";

export const LAW_ENFORCEMENT_BUDGET_STEP_TITLE =
  "What the authority's budget says";

export const FACT_LABEL_LAW_ENFORCEMENT_RECORD = "State or county record";
export const FACT_VALUE_LAW_ENFORCEMENT_AUTHORIZATION_RECORD =
  "Official state statute or county record linked";

/**
 * Law enforcement authority pack (Title 30, art. 11, part 4). First consumer:
 * Arapahoe Law Enforcement Authority AUTH `4012`. AUTH-derived What changed?.
 * Fold approval onto each measure (conservation-like). Closed summary: linked
 * `summarySource` lead + plain `headlinePlain`. Kind shipped today:
 * `law_enforcement_levy_limit` (C.R.S. § 30-11-406). Do not invent a
 * property-tax Ballot Issue letter for the 1993 mill increase; missing 1993 /
 * 1998 ballot wording and the creation election stay
 * `openGap` `law-enforcement-ballot-records-unlocated`.
 */
const LAW_ENFORCEMENT_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: LAW_ENFORCEMENT_BUDGET_STEP_TITLE,
  budgetFactLabel: "County budget",
  millsStepBody: LAW_ENFORCEMENT_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["law_enforcement_levy_limit"]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: LAW_ENFORCEMENT_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_LAW_ENFORCEMENT_RECORD,
  unavailableBallotFactValue: FACT_VALUE_LAW_ENFORCEMENT_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `This authority's board authorized this in ${electionMonthYear}. We could not locate a separate public ballot PDF for the authorization.`;
  },
  ballotStepTitle(_ballotIssue, kind) {
    switch (kind) {
      case "law_enforcement_levy_limit":
        return LAW_ENFORCEMENT_LEVY_LIMIT_STEP_TITLE;
      default:
        throw new Error(
          `law_enforcement pack does not support measure kind: ${kind}`,
        );
    }
  },
  ballotStepBody(kind, detail, bodyLead) {
    switch (kind) {
      case "law_enforcement_levy_limit": {
        const lead = LAW_ENFORCEMENT_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("law_enforcement_levy_limit requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(
          `law_enforcement pack does not support measure kind: ${kind}`,
        );
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

/**
 * Default water-quality "What changed?" chrome. Rate figures are AUTH-derived.
 * Entry `mills.stepBody` may replace this takeaway.
 */
export const WATER_QUALITY_MILLS_STEP_BODY =
  "Your bill uses one total mill rate for this authority each year.";

/** Step title for statute-cited water-quality-authority levy limit. */
export const WATER_QUALITY_LEVY_LIMIT_STEP_TITLE = "Property-tax levy limit";

export const WATER_QUALITY_BUDGET_STEP_TITLE =
  "What the authority's budget says";

export const FACT_LABEL_WATER_QUALITY_RECORD = "State or district record";
export const FACT_VALUE_WATER_QUALITY_AUTHORIZATION_RECORD =
  "Official state statute or district record linked";

/**
 * Water quality authority pack (Title 25, art. 8.5). First consumer: Cherry
 * Creek Basin Water Quality Authority (`match.registryId`
 * `cherry-creek-basin-water-quality`; Arapahoe AUTH `4131`, Douglas AUTH
 * `4340`). AUTH-derived What changed?. Fold approval onto each measure
 * (conservation-like). Closed summary: linked `summarySource` lead + plain
 * `headlinePlain`. Kind shipped today: `water_quality_levy_limit`
 * (C.R.S. § 25-8.5-111). Do not invent a property-tax Ballot Issue for the
 * half-mill ceiling; temporary TABOR mill reductions stay
 * `openGap` `water-quality-temporary-mill-reduction`. Recreation /
 * building-permit / wastewater fees stay `openGap` `water-quality-fees-separate`.
 */
const WATER_QUALITY_PACK: LevyAuthorityChainFamilyPack = {
  budgetStepTitle: WATER_QUALITY_BUDGET_STEP_TITLE,
  budgetFactLabel: "Authority budget",
  millsStepBody: WATER_QUALITY_MILLS_STEP_BODY,
  millsBodyTerms: [{ termId: "term-mill-levy", match: "rate" }],
  measureKinds: new Set(["water_quality_levy_limit"]),
  approvalStepTitle: STEP_TITLE_HOW_AUTHORIZED,
  approvalStepBody: WATER_QUALITY_AUTHORIZATION_STEP_BODY,
  ballotFactLabel: FACT_LABEL_WATER_QUALITY_RECORD,
  unavailableBallotFactValue: FACT_VALUE_WATER_QUALITY_AUTHORIZATION_RECORD,
  unavailableMeasureBody(ballotIssue, electionMonthYear, summaryAttribution) {
    if (ballotIssue) {
      return unavailableBallotMeasureBody(
        ballotIssue,
        electionMonthYear,
        summaryAttribution,
      );
    }
    return `This authority's board authorized this in ${electionMonthYear}. We could not locate a separate public ballot PDF for the authorization.`;
  },
  ballotStepTitle(_ballotIssue, kind) {
    switch (kind) {
      case "water_quality_levy_limit":
        return WATER_QUALITY_LEVY_LIMIT_STEP_TITLE;
      default:
        throw new Error(
          `water_quality pack does not support measure kind: ${kind}`,
        );
    }
  },
  ballotStepBody(kind, detail, bodyLead) {
    switch (kind) {
      case "water_quality_levy_limit": {
        const lead = WATER_QUALITY_BODY_LEAD_PHRASES[bodyLead];
        const trimmed = detail.trim();
        if (!trimmed) {
          throw new Error("water_quality_levy_limit requires detail");
        }
        return `${lead} ${trimmed}${/[.!?]$/.test(trimmed) ? "" : "."}`;
      }
      default:
        throw new Error(
          `water_quality pack does not support measure kind: ${kind}`,
        );
    }
  },
  budgetBody(authorityShortName, detail) {
    return `${authorityShortName}'s budget ${detail}.`;
  },
};

const FAMILY_PACKS: Record<
  LevyAuthorityChainFamily,
  LevyAuthorityChainFamilyPack
> = {
  school: SCHOOL_PACK,
  county: COUNTY_PACK,
  metro: METRO_PACK,
  fire: FIRE_PACK,
  library: LIBRARY_PACK,
  city: CITY_PACK,
  municipal_gid: MUNICIPAL_GID_PACK,
  regional_transportation: REGIONAL_TRANSPORTATION_PACK,
  local_levy: LOCAL_LEVY_PACK,
  urban_drainage: URBAN_DRAINAGE_PACK,
  conservation: CONSERVATION_PACK,
  law_enforcement: LAW_ENFORCEMENT_PACK,
  water_quality: WATER_QUALITY_PACK,
  park_recreation: PARK_RECREATION_PACK,
};

export function getAuthorityChainFamilyPack(
  family: LevyAuthorityChainFamily,
): LevyAuthorityChainFamilyPack {
  return FAMILY_PACKS[family];
}

/**
 * Metro, fire, library, city, municipal_gid, regional_transportation,
 * local_levy, urban_drainage, conservation, law_enforcement, water_quality,
 * and park_recreation: What changed? mill figures come from the AUTH series
 * (not hand-authored current/prior fields). School and county still author
 * mills.
 */
export function usesAuthDerivedMills(
  family: LevyAuthorityChainFamily,
): boolean {
  return (
    family === "metro" ||
    family === "fire" ||
    family === "library" ||
    family === "city" ||
    family === "municipal_gid" ||
    family === "regional_transportation" ||
    family === "local_levy" ||
    family === "urban_drainage" ||
    family === "conservation" ||
    family === "law_enforcement" ||
    family === "water_quality" ||
    family === "park_recreation"
  );
}

/**
 * Metro, city, municipal_gid, regional_transportation, conservation,
 * law_enforcement, and water_quality fold approval / vote facts onto each
 * measure step so several authorizations stay chronological. School, county,
 * fire, library, local_levy, urban_drainage, and park_recreation keep a
 * trailing How people voted step for certified totals.
 */
export function foldsApprovalOntoMeasures(
  family: LevyAuthorityChainFamily,
): boolean {
  return (
    family === "metro" ||
    family === "city" ||
    family === "municipal_gid" ||
    family === "regional_transportation" ||
    family === "conservation" ||
    family === "law_enforcement" ||
    family === "water_quality"
  );
}

export function capitalizeResidentPhrase(phrase: string): string {
  const trimmed = phrase.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function whoGetsBody(displayName: string): string {
  return displayName;
}

export function millsYearLabel(year: number): string {
  return `${year} total rate (mills)`;
}

export function voteFactLabel(ballotIssue: string, electionMonthYear: string): string {
  return `Ballot Issue ${ballotIssue} (${electionMonthYear})`;
}

export function formatVoteTotals(
  yes: string,
  yesPct: string,
  no: string,
  noPct: string,
): string {
  return `Yes: ${yes} (${yesPct})\nNo: ${no} (${noPct})`;
}

/** Single ballot-issue phrase as it appears in summary prose. */
export function ballotIssuePhrase(ballotIssue: string): string {
  return `Ballot Issue ${ballotIssue}`;
}

/** Format ballot issue list for summary ("4A and 4B" or "4A"). */
export function formatBallotIssueList(issues: string[]): string {
  if (issues.length === 0) return "";
  if (issues.length === 1) return ballotIssuePhrase(issues[0]!);
  const last = issues[issues.length - 1]!;
  const rest = issues.slice(0, -1).map((i) => ballotIssuePhrase(i));
  return `${rest.join(", ")} and ${ballotIssuePhrase(last)}`;
}

export function buildSummaryVoterClause(
  issues: string[],
  election: string,
  note?: string,
): string {
  const list = formatBallotIssueList(issues);
  // Notes that start with `:` / `;` / `,` attach without a space
  // (`November 2015: Raise…`). Parenthetical notes keep a leading space
  // (`November 2020 (LPS calls…)`).
  let notePart = "";
  if (note) {
    const trimmed = note.trimStart();
    const attachesTight =
      trimmed.startsWith(":") ||
      trimmed.startsWith(";") ||
      trimmed.startsWith(",");
    notePart = attachesTight ? trimmed : ` ${trimmed}`;
  }
  return `voters approved ${list} in ${election}${notePart}`;
}

export function buildSummaryAlsoClause(
  issues: string[],
  election: string,
  suffix?: string,
): string {
  const list = formatBallotIssueList(issues);
  const suffixPart = suffix ? ` ${suffix}` : "";
  return `Voters had also approved ${list} in ${election}${suffixPart}`;
}
