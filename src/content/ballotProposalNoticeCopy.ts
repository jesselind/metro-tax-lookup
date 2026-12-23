// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Resident-facing chrome for the ballot-proposal Notice panel
 * (`BallotProposalNoticeSection`). Keep labels short and parallel.
 */

import { formatUsdWhole } from "@/lib/formatUsd";

/** Expand control for Ballot Issue blocks (collapsed by default). */
export const BALLOT_PROPOSAL_NOTICE_DISCLOSURE = "See what was on the ballot";

/** Live-election expand label (kept for tests / future Notice periods). */
export const BALLOT_PROPOSAL_NOTICE_DISCLOSURE_URGENT = "See what's on the ballot";

/**
 * Closed-face parcel line when Notice mills + this year's assessed are known
 * (levy modal only; omit on the unlocked home list).
 */
export function ballotProposalParcelImpactClosedLine(
  annualDollarsMore: number,
): string {
  return `You'll pay ${formatUsdWhole(annualDollarsMore)} more per year.*`;
}

/**
 * Footnote for {@link ballotProposalParcelImpactClosedLine}. Keeps the closed
 * face honest: current assessed × Notice mills, not the tax bill.
 */
export const BALLOT_PROPOSAL_PARCEL_IMPACT_DISCLAIMER =
  "*Estimate from this year's assessed value and the mills in the election notice. Not your tax bill.";

/**
 * Live-election red jump label (unlocked home Notice list, or locked report →
 * first tile). Singular when {@link measureCount} is 1.
 */
export function homeBallotProposalNoticeJumpLabel(measureCount: number): string {
  const noun = measureCount === 1 ? "issue" : "issues";
  return `Property tax ${noun} on the November 3, 2026 ballot`;
}

/**
 * Post-election home jump / sticky title-bar label / home section eyebrow for
 * the archive Notice list. Avoid "official" or "unofficial"; canvass status
 * lives in published-result copy and integrity blocks.
 */
export const HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL =
  "2026 election results";

/** Sticky title-bar jump: same phrase as {@link HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL}. */
export const HOME_BALLOT_PROPOSAL_ARCHIVE_NAV_LABEL =
  HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL;

/** Sticky title-bar jump during a live Notice period. */
export const HOME_BALLOT_PROPOSAL_LIVE_NAV_LABEL = "November 3 ballot";

export const HOME_BALLOT_PROPOSAL_RESULTS_HEADING =
  "What Arapahoe County published";

export const HOME_BALLOT_PROPOSAL_INTEGRITY_HEADING =
  "Two accounts of Arapahoe election records";

export const HOME_BALLOT_PROPOSAL_INTEGRITY_LEAD =
  "The Yes and No figures above are what Arapahoe County published for these measures. Below are two accounts of Arapahoe County's public 2020 cast vote record: what the county Clerk published, and what researchers who analyzed that file published.";
