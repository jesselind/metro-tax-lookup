// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

"use client";

/**
 * County-published Yes/No for a Nov 2026 Notice measure. Always embeds inside
 * the same {@link BallotProposalNoticeSection} card as "What voters were
 * asked" (divider, not a second outer box). Yes/No face uses
 * {@link ForAgainstContrastBar} (`docs/ui-for-against-contrast-bars.md`).
 */

import { useId } from "react";
import type { BallotProposalPublishedResult } from "@/lib/ballotProposalNotice";
import { authorityChainSourceHref } from "@/lib/sourcedRecords";
import { TERM_LINK_CLASS } from "@/lib/toolFlowStyles";
import { HOME_BALLOT_PROPOSAL_RESULTS_HEADING } from "@/content/ballotProposalNoticeCopy";
import {
  ForAgainstContrastBar,
  FOR_AGAINST_TONE_AGAINST_CLASS,
  FOR_AGAINST_TONE_FOR_CLASS,
} from "@/components/ForAgainstContrastBar";

function formatVotes(n: number): string {
  return n.toLocaleString("en-US");
}

function formatPercent(n: number): string {
  return `${n.toLocaleString("en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  })}%`;
}

type Props = {
  result: BallotProposalPublishedResult;
  ballotIssueLabel: string;
  className?: string;
};

export function BallotProposalPublishedResultPanel({
  result,
  ballotIssueLabel,
  className = "mt-4 border-t border-slate-400/50 pt-4",
}: Props) {
  const href = authorityChainSourceHref(result.source.url);
  const headingId = useId();
  const yesVotes = formatVotes(result.yesVotes);
  const noVotes = formatVotes(result.noVotes);
  const yesPercent = formatPercent(result.yesPercent);
  const noPercent = formatPercent(result.noPercent);

  return (
    <div className={className} role="region" aria-labelledby={headingId}>
      <p
        id={headingId}
        className="text-sm font-extrabold uppercase tracking-wide text-slate-800 sm:text-base"
      >
        {HOME_BALLOT_PROPOSAL_RESULTS_HEADING}
      </p>
      <ForAgainstContrastBar
        className="mt-3"
        ariaLabel={`${ballotIssueLabel}: Yes ${yesVotes} (${yesPercent}), No ${noVotes} (${noPercent}). Figures are what Arapahoe County published.`}
        left={{
          toneClass: FOR_AGAINST_TONE_FOR_CLASS,
          header: "Yes / For",
          body: (
            <>
              <span className="block text-xl font-bold tabular-nums sm:text-2xl">
                {yesVotes}
              </span>
              <span className="block tabular-nums">{yesPercent}</span>
            </>
          ),
        }}
        right={{
          toneClass: FOR_AGAINST_TONE_AGAINST_CLASS,
          header: "No / Against",
          body: (
            <>
              <span className="block text-xl font-bold tabular-nums sm:text-2xl">
                {noVotes}
              </span>
              <span className="block tabular-nums">{noPercent}</span>
            </>
          ),
        }}
      />
      {result.scopeNote ? (
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          {result.scopeNote}
        </p>
      ) : null}
      <div className="mt-3">
        <p className="text-sm font-semibold text-slate-800 sm:text-base">
          Official source
        </p>
        <div className="mt-1">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${TERM_LINK_CLASS} text-sm sm:text-base`}
            >
              {result.source.text}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="text-sm font-medium text-slate-800 sm:text-base">
              {result.source.text}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
