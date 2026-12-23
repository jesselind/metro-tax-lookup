// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Equal-weight two-column For / Against (or Support / Oppose) contrast bar.
 * Shared chrome for glossary briefs and published ballot Yes/No faces.
 * Not a proportional vote-share chart: columns stay equal width.
 *
 * Protocol: `docs/ui-for-against-contrast-bars.md`.
 */
import type { ReactNode } from "react";

const FOR_AGAINST_CONTRAST_HEADER_CELL_CLASS =
  "flex min-w-0 items-center gap-1.5 px-2.5 pt-2.5 text-sm font-extrabold uppercase leading-none tracking-wide text-white sm:px-3 sm:pt-3";

const FOR_AGAINST_CONTRAST_BODY_CELL_CLASS =
  "min-w-0 px-2.5 pb-2.5 pt-1.5 text-base font-semibold leading-snug text-white sm:px-3 sm:pb-3 sm:text-lg";

/** Ballot / Amendment B For side (indigo). */
export const FOR_AGAINST_TONE_FOR_CLASS = "bg-indigo-700";

/** Ballot / Amendment B Against side (amber). */
export const FOR_AGAINST_TONE_AGAINST_CLASS = "bg-amber-800";

/** TABOR Support side (emerald). */
export const FOR_AGAINST_TONE_SUPPORT_TABOR_CLASS = "bg-emerald-700";

/** TABOR Oppose side (red). */
export const FOR_AGAINST_TONE_OPPOSE_TABOR_CLASS = "bg-red-800";

export type ForAgainstContrastSide = {
  header: ReactNode;
  body: ReactNode;
  /** Full Tailwind background class for both cells on this side. */
  toneClass: string;
};

type Props = {
  className?: string;
  /** Accessible name for the whole bar (`role="img"`). */
  ariaLabel: string;
  left: ForAgainstContrastSide;
  right: ForAgainstContrastSide;
};

export function ForAgainstContrastBar({
  className = "mt-3",
  ariaLabel,
  left,
  right,
}: Props) {
  return (
    <div
      className={`${className} grid grid-cols-2 overflow-hidden rounded-md`}
      role="img"
      aria-label={ariaLabel}
    >
      <div className={`${FOR_AGAINST_CONTRAST_HEADER_CELL_CLASS} ${left.toneClass}`}>
        {left.header}
      </div>
      <div
        className={`${FOR_AGAINST_CONTRAST_HEADER_CELL_CLASS} ${right.toneClass}`}
      >
        {right.header}
      </div>
      <div className={`${FOR_AGAINST_CONTRAST_BODY_CELL_CLASS} ${left.toneClass}`}>
        {left.body}
      </div>
      <div
        className={`${FOR_AGAINST_CONTRAST_BODY_CELL_CLASS} ${right.toneClass}`}
      >
        {right.body}
      </div>
    </div>
  );
}
