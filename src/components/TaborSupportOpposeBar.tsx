// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Compact Support TABOR / Oppose TABOR contrast for popover + glossary.
 * Equal visual weight only; not a data chart.
 * Shared chrome: {@link ForAgainstContrastBar}.
 */
import {
  ArrowUturnLeftIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/solid";
import {
  ForAgainstContrastBar,
  FOR_AGAINST_TONE_OPPOSE_TABOR_CLASS,
  FOR_AGAINST_TONE_SUPPORT_TABOR_CLASS,
} from "@/components/ForAgainstContrastBar";

export function TaborSupportOpposeBar({
  className = "mt-3",
}: {
  className?: string;
}) {
  return (
    <ForAgainstContrastBar
      className={className}
      ariaLabel="People who support TABOR want any tax money collected above the cap returned to taxpayers. People who oppose TABOR want the government to keep and spend that extra money."
      left={{
        toneClass: FOR_AGAINST_TONE_SUPPORT_TABOR_CLASS,
        header: (
          <>
            <ArrowUturnLeftIcon className="size-4 shrink-0" aria-hidden />
            Support TABOR
          </>
        ),
        body: (
          <>
            Excess $ returned
            <br />
            to taxpayers
          </>
        ),
      }}
      right={{
        toneClass: FOR_AGAINST_TONE_OPPOSE_TABOR_CLASS,
        header: (
          <>
            <BuildingLibraryIcon className="size-4 shrink-0" aria-hidden />
            Oppose TABOR
          </>
        ),
        body: (
          <>
            Government keeps
            <br />
            the extra $
          </>
        ),
      }}
    />
  );
}
