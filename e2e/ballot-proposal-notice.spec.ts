// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { expect, test } from "@playwright/test";
import {
  BALLOT_PROPOSAL_NOTICE_DISCLOSURE,
  HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL,
  HOME_BALLOT_PROPOSAL_ARCHIVE_NAV_LABEL,
  HOME_BALLOT_PROPOSAL_INTEGRITY_HEADING,
  HOME_BALLOT_PROPOSAL_RESULTS_HEADING,
  homeBallotProposalNoticeJumpLabel,
} from "../src/content/ballotProposalNoticeCopy";
import {
  BALLOT_PROPOSAL_NOTICE_BADGE_LABEL,
  FIRST_BALLOT_PROPOSAL_LEVY_TILE_DOM_ID,
  HOME_BALLOT_PROPOSAL_NOTICE_JUMP_ID,
  HOME_BALLOT_PROPOSAL_NOTICE_SECTION_ID,
  findBallotProposalNoticeEntry,
} from "../src/lib/ballotProposalNotice";
import { displayMartAuthorityName } from "../src/lib/countyParcelLevyData";
import {
  searchSyntheticAddress,
  viewDistrictDetailsButton,
} from "./helpers/addressLookup";
import { installSyntheticCountyData } from "./helpers/installSyntheticCountyData";

const LOCKED_ONE_MEASURE_JUMP_LABEL = homeBallotProposalNoticeJumpLabel(1);
/** Stack fixture + Notice display name (title-cased on the tile). */
const HILLS_AUTHORITY_FIXTURE = "Hills at Cherry Creek Metropolitan District";
const HILLS_AUTHORITY_TILE = displayMartAuthorityName(HILLS_AUTHORITY_FIXTURE);
const LITTLETON_AUTHORITY = "Littleton Public Schools";

test.describe("Arapahoe Nov 2026 ballot-proposal Notice (post-election archive)", () => {
  test("unlocked home quiet jump opens the measure list with published tallies", async ({
    page,
  }) => {
    await page.goto("/");

    // The sticky title bar repeats this label. The under-search jump has its
    // own id.
    const jump = page
      .locator(`#${HOME_BALLOT_PROPOSAL_NOTICE_JUMP_ID}`)
      .and(
        page.getByRole("button", {
          name: HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL,
        }),
      );
    await expect(jump).toBeVisible();
    await jump.click();

    const section = page.locator(`#${HOME_BALLOT_PROPOSAL_NOTICE_SECTION_ID}`);
    await expect(section).toBeVisible();
    await expect(section).toBeFocused();
    await expect(
      page.getByRole("heading", {
        name: "Arapahoe County School District No. 6 (Littleton Public Schools)",
        level: 3,
      }),
    ).toBeVisible();
    await expect(
      section.getByText(HOME_BALLOT_PROPOSAL_RESULTS_HEADING).first(),
    ).toBeVisible();
    await expect(
      section.getByText("23,846", { exact: true }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", {
        name: HOME_BALLOT_PROPOSAL_INTEGRITY_HEADING,
        level: 3,
      }),
    ).toBeVisible();
    await expect(section.getByText(/artificially synthesized/i)).toBeVisible();
    await expect(
      section.getByText(/There was no tampering, no fraud, and no conspiracy/i),
    ).toBeVisible();
  });

  test("unlocked home title-bar jump uses the archive nav label", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page
        .getByRole("navigation", { name: "Home page sections" })
        .getByRole("button", { name: HOME_BALLOT_PROPOSAL_ARCHIVE_NAV_LABEL }),
    ).toBeVisible();
  });

  test("locked report has no urgency jump or On the ballot badge", async ({
    page,
  }) => {
    await installSyntheticCountyData(page, {
      authorityChainLevyLineCode: "0601",
      authorityChainAuthorityName: LITTLETON_AUTHORITY,
    });
    await page.goto("/");
    await searchSyntheticAddress(page);

    await expect(
      page.getByRole("button", { name: LOCKED_ONE_MEASURE_JUMP_LABEL }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL }),
    ).toHaveCount(0);
    await expect(
      page.getByText(BALLOT_PROPOSAL_NOTICE_BADGE_LABEL, { exact: true }),
    ).toHaveCount(0);
    await expect(
      page.locator(`#${FIRST_BALLOT_PROPOSAL_LEVY_TILE_DOM_ID}`),
    ).toHaveCount(0);
  });

  test("Douglas county scope hides the unlocked home Notice jump", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("radio", { name: "Douglas" }).click();
    await expect(
      page.getByRole("button", {
        name: HOME_BALLOT_PROPOSAL_ARCHIVE_JUMP_LABEL,
      }),
    ).toHaveCount(0);
  });

  test("Hills AUTH 4365 levy dialog shows archive ask, published tallies, no parcel impact", async ({
    page,
  }) => {
    const entry = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "4365",
    });
    expect(entry).not.toBeNull();
    expect(entry!.presentation).toBe("archive");

    await installSyntheticCountyData(page, {
      authorityChainLevyLineCode: "4365",
      authorityChainAuthorityName: HILLS_AUTHORITY_FIXTURE,
    });
    await page.goto("/");
    await searchSyntheticAddress(page);

    await expect(
      page.getByText(BALLOT_PROPOSAL_NOTICE_BADGE_LABEL, { exact: true }),
    ).toHaveCount(0);
    await viewDistrictDetailsButton(page, HILLS_AUTHORITY_TILE).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByText("What voters were asked", { exact: true }),
    ).toBeVisible();
    await expect(
      dialog.getByText(HOME_BALLOT_PROPOSAL_RESULTS_HEADING, { exact: true }),
    ).toBeVisible();
    await expect(dialog.getByText("391", { exact: true })).toBeVisible();
    await expect(dialog.getByText(/You'll pay .+ more per year/i)).toHaveCount(
      0,
    );
    // The closed-face eyebrow also reads "What voters were asked", so check
    // the measure summary inside the disclosure itself.
    const disclosure = dialog.locator("details").filter({
      has: page.getByText(BALLOT_PROPOSAL_NOTICE_DISCLOSURE, { exact: true }),
    });
    const measureSummary = disclosure.getByText(
      /Voters were asked to raise District taxes by \$105,000/,
    );
    await expect(measureSummary).toBeHidden();
    await disclosure
      .getByText(BALLOT_PROPOSAL_NOTICE_DISCLOSURE, { exact: true })
      .click();
    await expect(measureSummary).toBeVisible();
  });
});
