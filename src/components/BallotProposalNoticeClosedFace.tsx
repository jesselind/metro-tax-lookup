// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

"use client";

/**
 * Shared ballot-proposal closed face: optional warning triangle + eyebrow,
 * election heading, optional Notice hook. Archive measure cards use neutral
 * tone and no triangle; home section head + integrity block keep urgent chrome.
 */
import { BallotProposalWarningTriangleIcon } from "@/components/BallotProposalWarningTriangleIcon";
import {
  BALLOT_PROPOSAL_NOTICE_EYEBROW_CLASS,
  BALLOT_PROPOSAL_NOTICE_EYEBROW_ICON_CLASS,
  BALLOT_PROPOSAL_NOTICE_EYEBROW_NEUTRAL_CLASS,
} from "@/lib/toolFlowStyles";
import type { ReactNode } from "react";

export type BallotProposalNoticeChromeTone = "urgent" | "neutral";

type EyebrowProps = {
  children: ReactNode;
  tone?: BallotProposalNoticeChromeTone;
  showWarningIcon?: boolean;
  centered?: boolean;
  id?: string;
  /** Semantic wrapper (e.g. integrity block `h3`). */
  as?: "p" | "h3" | "h4";
};

export function BallotProposalNoticeEyebrow({
  children,
  tone = "urgent",
  showWarningIcon = true,
  centered = false,
  id,
  as: Tag = "p",
}: EyebrowProps) {
  const baseEyebrow =
    tone === "urgent"
      ? BALLOT_PROPOSAL_NOTICE_EYEBROW_CLASS
      : BALLOT_PROPOSAL_NOTICE_EYEBROW_NEUTRAL_CLASS;
  const eyebrowClass = centered
    ? `${baseEyebrow} flex-wrap justify-center text-center`
    : baseEyebrow;

  return (
    <Tag id={id} className={eyebrowClass}>
      {showWarningIcon ? (
        <span className={BALLOT_PROPOSAL_NOTICE_EYEBROW_ICON_CLASS} aria-hidden>
          <BallotProposalWarningTriangleIcon className="block size-full" />
        </span>
      ) : null}
      {children}
    </Tag>
  );
}

type Props = {
  eyebrow: string;
  heading: string;
  /** Omit when the closed face is only eyebrow + election line (e.g. home jump). */
  summary?: ReactNode;
  headingId?: string;
  /** Home section lead: center eyebrow + election heading (levy modal stays left). */
  centered?: boolean;
  tone?: BallotProposalNoticeChromeTone;
  /** Live urgency and home section head; off on archive measure cards. */
  showWarningIcon?: boolean;
};

export function BallotProposalNoticeClosedFace({
  eyebrow,
  heading,
  summary = null,
  headingId,
  centered = false,
  tone = "urgent",
  showWarningIcon = true,
}: Props) {
  const headingClass =
    tone === "urgent"
      ? centered
        ? "mt-2 text-center text-xl font-semibold tracking-tight text-balance text-red-950 sm:text-2xl"
        : "mt-2 text-xl font-semibold tracking-tight text-balance text-red-950 sm:text-2xl"
      : centered
        ? "mt-2 text-center text-xl font-semibold tracking-tight text-balance text-slate-900 sm:text-2xl"
        : "mt-2 text-xl font-semibold tracking-tight text-balance text-slate-900 sm:text-2xl";

  return (
    <>
      <BallotProposalNoticeEyebrow
        tone={tone}
        showWarningIcon={showWarningIcon}
        centered={centered}
      >
        {eyebrow}
      </BallotProposalNoticeEyebrow>
      {headingId ? (
        <h4 id={headingId} className={headingClass}>
          {heading}
        </h4>
      ) : (
        <p className={headingClass}>{heading}</p>
      )}
      {summary ? (
        <p className="mt-2 text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
          {summary}
        </p>
      ) : null}
    </>
  );
}
