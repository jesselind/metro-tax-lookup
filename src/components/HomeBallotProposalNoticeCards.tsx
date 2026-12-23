// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

"use client";

/**
 * Unlocked home: post-election (or live Notice) jump + property-tax Notice
 * authority list. Locked report: red urgency jump only when
 * `ballotProposalNotice` is on. Archive home list shows published county
 * tallies and the Arapahoe 2020 CVR both-sides block.
 */
import { Arapahoe2020CvrDisputeBothSides } from "@/components/Arapahoe2020CvrDisputeBothSides";
import {
  BallotProposalNoticeClosedFace,
  BallotProposalNoticeEyebrow,
} from "@/components/BallotProposalNoticeClosedFace";
import { BallotProposalNoticeSection } from "@/components/BallotProposalNoticeSection";
import {
  HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL,
  HOME_BALLOT_PROPOSAL_INTEGRITY_HEADING,
  HOME_BALLOT_PROPOSAL_INTEGRITY_LEAD,
  homeBallotProposalNoticeJumpLabel,
} from "@/content/ballotProposalNoticeCopy";
import {
  ballotProposalCountyHomeClosedFace,
  ballotProposalNoticeHomeEntriesForCounty,
  findBallotProposalNoticeEntry,
  FIRST_BALLOT_PROPOSAL_LEVY_TILE_DOM_ID,
  HOME_BALLOT_PROPOSAL_NOTICE_HEADING_ID,
  HOME_BALLOT_PROPOSAL_NOTICE_JUMP_ID,
  HOME_BALLOT_PROPOSAL_NOTICE_SECTION_ID,
  parcelStackHasBallotProposalNotice,
  scrollToHomeBallotProposalNoticeSection,
  type BallotProposalNoticeEntry,
} from "@/lib/ballotProposalNotice";
import { focusNearestDashboardSection } from "@/lib/focusNearestDashboardSection";
import { HOME_LANDING_JUMP_SCROLL_MT_CLASS } from "@/lib/homeLandingJumps";
import {
  HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_BUTTON_CLASS,
  HOME_BALLOT_PROPOSAL_NOTICE_JUMP_BUTTON_CLASS,
} from "@/lib/toolFlowStyles";

type SharedListProps = {
  countyId: string | null;
  entries?: BallotProposalNoticeEntry[];
};

function useHomeBallotNoticeList({
  countyId,
  entries: entriesProp,
}: SharedListProps) {
  const list =
    entriesProp ??
    (countyId ? ballotProposalNoticeHomeEntriesForCounty(countyId) : []);
  const closedFace = ballotProposalCountyHomeClosedFace(list);
  return { list, closedFace };
}

export function scrollToFirstBallotProposalLevyTile(): void {
  focusNearestDashboardSection({
    focusId: FIRST_BALLOT_PROPOSAL_LEVY_TILE_DOM_ID,
    highlightId: FIRST_BALLOT_PROPOSAL_LEVY_TILE_DOM_ID,
  });
}

/** How many Notice measures match the committed stack (0 when none / flag off). */
function ballotProposalMeasureCountOnStack(
  levyLines: ReadonlyArray<{
    authority: string;
    levyLineCode?: string | null;
  }>,
  countyId: string | undefined,
): number {
  let count = 0;
  for (const line of levyLines) {
    const entry = findBallotProposalNoticeEntry({
      countyId,
      levyLineCode: line.levyLineCode,
      authorityLabel: line.authority,
    });
    if (entry) count += entry.measures.length;
  }
  return count;
}

type JumpButtonProps = SharedListProps & {
  /**
   * Locked report: pass the committed stack. Button shows only when urgency is
   * on and a line matches a Notice AUTH; click jumps to that first matching tile.
   * Omit on unlocked home (jumps to the county Notice list).
   */
  levyLines?: ReadonlyArray<{
    authority: string;
    levyLineCode?: string | null;
  }>;
  /** Wrapper class. Unlocked home defaults to `mt-4`; locked report omits (parent stack gaps). */
  className?: string;
};

/** Home scroll control (slate archive or red urgency) / locked urgency jump. */
export function HomeBallotProposalNoticeJumpButton({
  countyId,
  entries,
  levyLines,
  className,
}: JumpButtonProps) {
  const { list } = useHomeBallotNoticeList({ countyId, entries });
  const lockedStack = levyLines != null;
  const show =
    lockedStack
      ? parcelStackHasBallotProposalNotice(levyLines, countyId ?? undefined)
      : list.length > 0;
  if (!show) return null;

  const archiveHome =
    !lockedStack && list.some((entry) => entry.presentation === "archive");
  const measureCount = lockedStack
    ? ballotProposalMeasureCountOnStack(levyLines, countyId ?? undefined)
    : list.reduce((n, entry) => n + entry.measures.length, 0);

  const wrapperClass =
    className ?? (lockedStack ? undefined : "mt-4");

  return (
    <div className={wrapperClass}>
      <button
        type="button"
        id={lockedStack ? undefined : HOME_BALLOT_PROPOSAL_NOTICE_JUMP_ID}
        className={
          archiveHome
            ? HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_BUTTON_CLASS
            : HOME_BALLOT_PROPOSAL_NOTICE_JUMP_BUTTON_CLASS
        }
        onClick={
          lockedStack
            ? scrollToFirstBallotProposalLevyTile
            : scrollToHomeBallotProposalNoticeSection
        }
      >
        {archiveHome
          ? HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL
          : homeBallotProposalNoticeJumpLabel(measureCount)}
      </button>
    </div>
  );
}

/** Full county Notice list; sits above {@link HomeLatestAuthorityChainCards}. */
export function HomeBallotProposalNoticeSection(props: SharedListProps) {
  const { list, closedFace } = useHomeBallotNoticeList(props);
  if (list.length === 0 || !closedFace) return null;
  const archive = list[0]?.presentation === "archive";
  const integrityHeadingId = `${HOME_BALLOT_PROPOSAL_NOTICE_HEADING_ID}-integrity`;

  return (
    <section
      id={HOME_BALLOT_PROPOSAL_NOTICE_SECTION_ID}
      tabIndex={-1}
      className={`mt-8 text-left outline-none focus-visible:ring-2 focus-visible:ring-slate-600/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${HOME_LANDING_JUMP_SCROLL_MT_CLASS}`}
      aria-labelledby={HOME_BALLOT_PROPOSAL_NOTICE_HEADING_ID}
    >
      <div className="mx-auto w-full max-w-2xl">
        <BallotProposalNoticeClosedFace
          eyebrow={closedFace.eyebrow}
          heading={closedFace.heading}
          headingId={HOME_BALLOT_PROPOSAL_NOTICE_HEADING_ID}
          centered
        />
        <div className="mt-6 space-y-8">
          {list.map((entry) => (
            <div key={entry.id} className="min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {entry.authorityDisplayName}
              </h3>
              <BallotProposalNoticeSection entry={entry} className="mt-2" />
            </div>
          ))}
        </div>
        {archive ? (
          <div
            className="mt-10"
            role="region"
            aria-labelledby={integrityHeadingId}
          >
            <BallotProposalNoticeEyebrow as="h3" id={integrityHeadingId}>
              {HOME_BALLOT_PROPOSAL_INTEGRITY_HEADING}
            </BallotProposalNoticeEyebrow>
            <Arapahoe2020CvrDisputeBothSides
              className="mt-4"
              lead={HOME_BALLOT_PROPOSAL_INTEGRITY_LEAD}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
