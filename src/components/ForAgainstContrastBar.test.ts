// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  ForAgainstContrastBar,
  FOR_AGAINST_TONE_AGAINST_CLASS,
  FOR_AGAINST_TONE_FOR_CLASS,
} from "@/components/ForAgainstContrastBar";

describe("ForAgainstContrastBar", () => {
  it("renders equal-weight sides with the accessible name", () => {
    const html = renderToStaticMarkup(
      createElement(ForAgainstContrastBar, {
        ariaLabel: "Yes 10 (60%), No 5 (40%). Published figures only.",
        left: {
          toneClass: FOR_AGAINST_TONE_FOR_CLASS,
          header: "Yes / For",
          body: "10",
        },
        right: {
          toneClass: FOR_AGAINST_TONE_AGAINST_CLASS,
          header: "No / Against",
          body: "5",
        },
      }),
    );

    expect(html).toContain('role="img"');
    expect(html).toContain(
      'aria-label="Yes 10 (60%), No 5 (40%). Published figures only."',
    );
    expect(html).toContain("Yes / For");
    expect(html).toContain("No / Against");
    expect(html).toContain(FOR_AGAINST_TONE_FOR_CLASS);
    expect(html).toContain(FOR_AGAINST_TONE_AGAINST_CLASS);
  });
});
