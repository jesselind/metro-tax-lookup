// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

"use client";

/**
 * Ballot-proposal panel for a levy stack row (live Notice urgency or past-tense
 * archive). Curated data: `public/data/arapahoe-ballot-proposal-notice.json`.
 * Flags: `ballotProposalNotice` (urgency) /
 * `ballotProposalNoticeArchive` (home list + levy-detail archive).
 *
 * Used on the levy detail dialog and the home county Notice list (one component).
 *
 * Archive mode: past-tense closed face, neutral surface, no parcel "you'll pay
 * $X more" line (that would imply the ask took effect). Published Yes/No sits
 * in the same card as the ask (divider), not a second outer box.
 *
 * Surface chrome is locked in `toolFlowStyles.ts`
 * (`BALLOT_PROPOSAL_NOTICE_PANEL_URGENT_CLASS`, eyebrow classes) and
 * `docs/locked-decisions.md`.
 */

import { BallotProposalNoticeClosedFace } from "@/components/BallotProposalNoticeClosedFace";
import { BallotProposalPublishedResultPanel } from "@/components/BallotProposalPublishedResultPanel";
import { DisclosureSummary } from "@/components/DisclosureSummary";
import {
  ballotProposalParcelAnnualImpactDollars,
  type BallotProposalBuiltMeasure,
  type BallotProposalNoticeEntry,
} from "@/lib/ballotProposalNotice";
import { renderBallotProposalNoticeWithInlineTerms } from "@/lib/ballotProposalNoticeInlineTerms";
import {
  BALLOT_PROPOSAL_NOTICE_DISCLOSURE,
  BALLOT_PROPOSAL_NOTICE_DISCLOSURE_URGENT,
  BALLOT_PROPOSAL_PARCEL_IMPACT_DISCLAIMER,
  ballotProposalParcelImpactClosedLine,
} from "@/content/ballotProposalNoticeCopy";
import { authorityChainSourceHref } from "@/lib/sourcedRecords";
import {
  BALLOT_PROPOSAL_NOTICE_PANEL_NEUTRAL_CLASS,
  BALLOT_PROPOSAL_NOTICE_PANEL_URGENT_CLASS,
  TERM_LINK_CLASS,
} from "@/lib/toolFlowStyles";

type Props = {
  entry: BallotProposalNoticeEntry;
  /** Spacing above the panel (levy modal default `mt-4`; home cards use `mt-2`). */
  className?: string;
  /**
   * This year's assessed for the levy line (local or school base already
   * chosen by the caller). When set and the Notice publishes additional mills,
   * the closed face shows a parcel "you'll pay $X more" line. Omit on home.
   */
  parcelAssessedForImpact?: number | null;
};

function NoticeSourceLink({
  source,
}: {
  source: { text: string; url: string };
}) {
  const href = authorityChainSourceHref(source.url);
  if (!href) {
    return (
      <span className="text-sm font-medium text-slate-800">{source.text}</span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${TERM_LINK_CLASS} text-sm`}
    >
      {source.text}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function MeasureBody({
  measure,
  idPrefix,
}: {
  measure: BallotProposalBuiltMeasure;
  idPrefix: string;
}) {
  return (
    <>
      <p
        id={`ballot-measure-${measure.ballotIssue}-title`}
        className="text-base font-semibold leading-snug text-red-950 sm:text-lg"
      >
        {measure.ballotIssueLabel}
        {": "}
        {renderBallotProposalNoticeWithInlineTerms(
          measure.titlePlain,
          `${idPrefix}-title`,
        )}
      </p>
      <p className="mt-1.5 text-base leading-relaxed text-slate-800 sm:text-lg sm:leading-relaxed">
        {renderBallotProposalNoticeWithInlineTerms(
          measure.summary,
          `${idPrefix}-summary`,
        )}
      </p>
      {measure.fiscalFacts.length > 0 ? (
        <dl className="mt-3 space-y-3">
          {measure.fiscalFacts.map((fact) => (
            <div key={`${measure.ballotIssue}-${fact.label}`}>
              <dt className="text-base font-semibold text-slate-800 sm:text-lg">
                {renderBallotProposalNoticeWithInlineTerms(
                  fact.label,
                  `${idPrefix}-fact-${fact.label}`,
                )}
              </dt>
              <dd className="mt-1 text-base font-semibold tabular-nums text-red-950 sm:text-lg">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div className="mt-3">
        <p className="text-base font-semibold text-slate-800 sm:text-lg">
          Official source
        </p>
        <div className="mt-1">
          <NoticeSourceLink source={measure.noticeSource} />
        </div>
      </div>
    </>
  );
}

/**
 * Ballot proposal trail for the levy detail dialog. Place above the YoY % box,
 * below the authority name / mills header. Surface matches Historical change
 * (light red + dark text); urgency comes from eyebrow, warning icon, and a
 * stronger red border.
 */
export function BallotProposalNoticeSection({
  entry,
  className = "mt-4",
  parcelAssessedForImpact = null,
}: Props) {
  const archive = entry.presentation === "archive";
  const urgentSurface = !archive && entry.usesIncreaseTone;
  const surface = urgentSurface
    ? BALLOT_PROPOSAL_NOTICE_PANEL_URGENT_CLASS
    : BALLOT_PROPOSAL_NOTICE_PANEL_NEUTRAL_CLASS;
  const headingId = `levy-detail-ballot-proposal-${entry.id}-heading`;
  const numberedList = entry.measures.length > 1;
  const idPrefix = `ballot-proposal-${entry.id}`;
  const parcelImpactDollars =
    archive
      ? null
      : ballotProposalParcelAnnualImpactDollars({
          measures: entry.measures,
          assessed: parcelAssessedForImpact,
        });
  const disclosureLabel = archive
    ? BALLOT_PROPOSAL_NOTICE_DISCLOSURE
    : BALLOT_PROPOSAL_NOTICE_DISCLOSURE_URGENT;

  return (
    <div className={className}>
      <div
        className={`rounded-lg px-4 py-4 sm:px-5 sm:py-5 ${surface}`}
        role="region"
        aria-labelledby={headingId}
      >
        <BallotProposalNoticeClosedFace
          eyebrow={entry.eyebrow}
          heading={entry.heading}
          summary={renderBallotProposalNoticeWithInlineTerms(
            entry.summary,
            `${idPrefix}-closed-summary`,
          )}
          headingId={headingId}
          tone={archive ? "neutral" : "urgent"}
          showWarningIcon={!archive}
        />
        {parcelImpactDollars != null ? (
          <div className="mt-2">
            <p
              className="text-base font-semibold leading-relaxed text-red-950 sm:text-lg"
              aria-describedby={`${idPrefix}-parcel-impact-disclaimer`}
            >
              {ballotProposalParcelImpactClosedLine(parcelImpactDollars)}
            </p>
            <p
              id={`${idPrefix}-parcel-impact-disclaimer`}
              className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base"
            >
              {BALLOT_PROPOSAL_PARCEL_IMPACT_DISCLAIMER}
            </p>
          </div>
        ) : null}

        <details className="group mt-3 border-t border-red-600/30 pt-3">
          <DisclosureSummary label={disclosureLabel} />
          {numberedList ? (
            <ol className="mt-3 list-decimal space-y-4 pl-5 marker:font-semibold marker:text-red-800">
              {entry.measures.map((measure) => (
                <li key={measure.ballotIssue} className="pl-1">
                  <MeasureBody
                    measure={measure}
                    idPrefix={`${idPrefix}-${measure.ballotIssue}`}
                  />
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-3">
              {entry.measures.map((measure) => (
                <MeasureBody
                  key={measure.ballotIssue}
                  measure={measure}
                  idPrefix={`${idPrefix}-${measure.ballotIssue}`}
                />
              ))}
            </div>
          )}
        </details>

        {archive
          ? entry.measures.map((measure) =>
              measure.publishedResult ? (
                <BallotProposalPublishedResultPanel
                  key={`${entry.id}-${measure.ballotIssue}-published`}
                  result={measure.publishedResult}
                  ballotIssueLabel={measure.ballotIssueLabel}
                />
              ) : null,
            )
          : null}
      </div>
    </div>
  );
}
