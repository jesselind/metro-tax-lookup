// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Compact official For / Against Amendment B contrast for popover + glossary.
 * Equal visual weight; not a vote chart and not a conclusion. Slogans track
 * the 2020 Blue Book arguments.
 * Shared chrome: {@link ForAgainstContrastBar}.
 */
import {
  ForAgainstContrastBar,
  FOR_AGAINST_TONE_AGAINST_CLASS,
  FOR_AGAINST_TONE_FOR_CLASS,
} from "@/components/ForAgainstContrastBar";

export function AmendmentBForAgainstBar({
  className = "mt-3",
}: {
  className?: string;
}) {
  return (
    <ForAgainstContrastBar
      className={className}
      ariaLabel="The official 2020 Blue Book said a Yes vote on Amendment B repeals the Gallagher Amendment from the Colorado Constitution. A No vote leaves those Gallagher Amendment rules in place."
      left={{
        toneClass: FOR_AGAINST_TONE_FOR_CLASS,
        header: "For Amendment B",
        body: (
          <>
            Repeal Gallagher
            <br />
            from the constitution
          </>
        ),
      }}
      right={{
        toneClass: FOR_AGAINST_TONE_AGAINST_CLASS,
        header: "Against Amendment B",
        body: (
          <>
            Keep Gallagher
            <br />
            in the constitution
          </>
        ),
      }}
    />
  );
}
