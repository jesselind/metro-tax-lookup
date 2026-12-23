// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { expect, test } from "@playwright/test";
import { displayMartAuthorityName } from "../src/lib/countyParcelLevyData";
import {
  AUTHORITY_MILLS_HISTORY_CHART_HEADING,
  LEVY_DETAIL_HISTORICAL_CHANGE_TITLE,
} from "../src/content/levyYoYCopy";
import { MILL_LEVY_CHANGED_LABEL } from "../src/content/millLevySummaryCopy";
import { PARCEL_RECORD_SALE_HISTORY_ID } from "../src/components/ParcelRecordCountyTables";
import {
  COUNTY_PRIOR_YEAR_VALUES_DASHBOARD_LEAD_APPRAISED,
  COUNTY_PRIOR_YEAR_VALUES_DASHBOARD_LEAD_ASSESSED,
  COUNTY_PRIOR_YEAR_VALUES_MILL_CHART_STATUS,
  COUNTY_PRIOR_YEAR_VALUES_SALE_HISTORY_JUMP_ARIA_LABEL_ASSESSED,
  COUNTY_PRIOR_YEAR_VALUES_SOURCES_LINK_LABEL,
  COUNTY_PRIOR_YEAR_VALUES_TILE_STATUS,
} from "../src/content/countyPriorYearValuesGapNote";
import { COUNTY_SERVICE_GAP_CALLOUT_TITLE } from "../src/content/countyServiceGapGuidance";
import { HOME_APPRAISED_ASSESSED_ID } from "../src/lib/homeDashboardJumps";
import {
  SYNTHETIC_E2E_AUTHORITY,
  SYNTHETIC_E2E_METRO_AUTHORITY,
} from "./fixtures/syntheticCountyData";
import {
  searchSyntheticAddress,
  viewDistrictDetailsButton,
} from "./helpers/addressLookup";
import { installSyntheticCountyData } from "./helpers/installSyntheticCountyData";

const nonMetroAuthorityLabel = displayMartAuthorityName(SYNTHETIC_E2E_AUTHORITY);
const metroAuthorityLabel = displayMartAuthorityName(SYNTHETIC_E2E_METRO_AUTHORITY);

test.describe("Metro year-over-year UI", () => {
  test("non-metro synthetic parcel has no Changed badge on levy tiles", async ({
    page,
  }) => {
    await installSyntheticCountyData(page);
    await page.goto("/");
    await searchSyntheticAddress(page);

    await expect(page.getByText(nonMetroAuthorityLabel)).toBeVisible();
    await expect(page.getByText("Changed", { exact: true })).toHaveCount(0);
    await expect(
      page.getByText("Your property tax bill changed from last year."),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: /^Property tax change/ }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Total mill levy for your stack" }),
    ).not.toContainText(MILL_LEVY_CHANGED_LABEL);

    const valuesSection = page.locator(`#${HOME_APPRAISED_ASSESSED_ID}`);
    await expect(valuesSection).toBeVisible();
    // Arapahoe: always-visible COUNTY DATA GAP in Appraised + Assessed (kind-specific).
    await expect(
      valuesSection.getByRole("button", {
        name: COUNTY_PRIOR_YEAR_VALUES_TILE_STATUS,
      }),
    ).toHaveCount(0);
    const appraisedGap = valuesSection.getByRole("note").filter({
      hasText: COUNTY_PRIOR_YEAR_VALUES_DASHBOARD_LEAD_APPRAISED,
    });
    const assessedGap = valuesSection.getByRole("note").filter({
      hasText: COUNTY_PRIOR_YEAR_VALUES_DASHBOARD_LEAD_ASSESSED,
    });
    await expect(appraisedGap).toHaveCount(1);
    await expect(assessedGap).toHaveCount(1);
    await expect(appraisedGap).toContainText(COUNTY_SERVICE_GAP_CALLOUT_TITLE);
    await expect(assessedGap).toContainText(COUNTY_SERVICE_GAP_CALLOUT_TITLE);
    await expect(
      assessedGap.getByRole("link", {
        name: COUNTY_PRIOR_YEAR_VALUES_SOURCES_LINK_LABEL,
      }),
    ).toBeVisible();
    await expect(page.locator(`#${PARCEL_RECORD_SALE_HISTORY_ID}`)).toBeVisible();

    await assessedGap
      .getByRole("button", {
        name: COUNTY_PRIOR_YEAR_VALUES_SALE_HISTORY_JUMP_ARIA_LABEL_ASSESSED,
      })
      .click();
    await expect(page.locator(`#${PARCEL_RECORD_SALE_HISTORY_ID}`)).toBeFocused();
  });

  test("AUTH history change shows Changed on Arapahoe tiles after the ballot Notice period", async ({
    page,
  }) => {
    await installSyntheticCountyData(page, { includeAuthYoY: true });
    await page.goto("/");
    await searchSyntheticAddress(page);

    await expect(page.getByText(nonMetroAuthorityLabel)).toBeVisible();
    // Arapahoe features.millRateChangedBadge is back on after the Nov 2026 election.
    await expect(page.getByText("Changed", { exact: true }).first()).toBeVisible();
    await expect(
      page.getByText("Your property tax bill changed from last year."),
    ).toHaveCount(0);

    // Rent still opens details; YoY box in the dialog is unchanged.
    await page.getByRole("radio", { name: "I Rent" }).click();
    await expect(page.getByText("Changed", { exact: true }).first()).toBeVisible();
    await page.getByRole("radio", { name: "I Own" }).click();

    await viewDistrictDetailsButton(page, nonMetroAuthorityLabel).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("region", { name: LEVY_DETAIL_HISTORICAL_CHANGE_TITLE }),
    ).toBeVisible();
    await expect(
      dialog.getByText(/2\.0% higher than last year/i).first(),
    ).toBeVisible();
    await dialog
      .getByRole("button", { name: /2\.0% higher than last year\. Details\./i })
      .click();
    const yoySummary = dialog.getByRole("region", {
      name: LEVY_DETAIL_HISTORICAL_CHANGE_TITLE,
    });
    await expect(
      yoySummary.getByText("Tax Year 2024", { exact: true }),
    ).toBeVisible();
    await expect(
      yoySummary.getByText("Tax Year 2025", { exact: true }),
    ).toBeVisible();
    const millsChart = dialog.getByRole("region", {
      name: AUTHORITY_MILLS_HISTORY_CHART_HEADING,
    });
    await expect(millsChart).toBeVisible();
    await expect(millsChart.getByText("Tax Year 2018")).toBeVisible();

    const chartGapBadge = millsChart.getByRole("button", {
      name: COUNTY_PRIOR_YEAR_VALUES_MILL_CHART_STATUS,
    });
    await expect(chartGapBadge).toBeVisible();
    // Values section uses always-visible callouts (not Prior years missing badge).
    await expect(
      millsChart.getByRole("button", {
        name: COUNTY_PRIOR_YEAR_VALUES_TILE_STATUS,
      }),
    ).toHaveCount(0);
    // Arapahoe always has current assessed × mills on the newest chart year.
    // Gap badge is only honest when that current dollar line is present.
    await expect(millsChart.getByText("$347")).toBeVisible();
    await expect(millsChart.getByText("Tax Year 2025")).toBeVisible();
    await chartGapBadge.click();
    // Floating panel is labelled by the Prior $ missing trigger (values callouts
    // are also notes and may sit under other regions).
    const chartGapPanel = page
      .getByRole("region", { name: COUNTY_PRIOR_YEAR_VALUES_MILL_CHART_STATUS })
      .getByRole("note");
    await expect(chartGapPanel).toBeVisible();
    await expect(chartGapPanel).toContainText(COUNTY_SERVICE_GAP_CALLOUT_TITLE);
    await expect(chartGapPanel).toContainText(
      COUNTY_PRIOR_YEAR_VALUES_DASHBOARD_LEAD_ASSESSED,
    );
    await expect(
      chartGapPanel.getByRole("link", {
        name: COUNTY_PRIOR_YEAR_VALUES_SOURCES_LINK_LABEL,
      }),
    ).toBeVisible();

    const year2018Dot = millsChart.getByRole("button", {
      name: /Tax Year 2018,/i,
    });
    await year2018Dot.click();
    await expect(year2018Dot).toHaveAttribute("aria-expanded", "true");
    const year2018PanelId = await year2018Dot.getAttribute("aria-controls");
    expect(year2018PanelId).toMatch(/\S/);
    const year2018Panel = page.locator(`[id="${year2018PanelId}"]`);
    await expect(year2018Panel).toBeVisible();
    await expect(year2018Panel).toContainText("Tax Year 2018");
    // AUTH 0101 (Englewood School Dist #1) Tax Year 2018 in bundled Levy %.
    await expect(year2018Panel).toContainText("52.373 mills");

    await expect(dialog.getByText("Total", { exact: true })).toHaveCount(0);
    await expect(dialog.getByText("Each part that changed")).toHaveCount(0);
  });

  test("metro-matched synthetic parcel shows YoY chrome and stack total dollars", async ({
    page,
  }) => {
    await installSyntheticCountyData(page, { includeMetro: true });
    await page.goto("/");
    await searchSyntheticAddress(page);

    await expect(page.getByText(metroAuthorityLabel)).toBeVisible();
    // Arapahoe millRateChangedBadge is back on after the Nov 2026 election.
    await expect(page.getByText("Changed", { exact: true }).first()).toBeVisible();
    await expect(
      page.getByText("Your property tax bill changed from last year."),
    ).toHaveCount(0);

    const firstChangedTile = page.locator("#levy-tile-first-rate-change");
    await expect(firstChangedTile).toBeVisible();
    await expect(firstChangedTile).toContainText(MILL_LEVY_CHANGED_LABEL);

    // Tax year note when years differ; stack Total shows estimated dollars.
    await expect(page.getByText(/Tax year is 2025/)).toBeVisible();
    const levyTotal = page.getByRole("region", {
      name: "Total mill levy for your stack",
    });
    await expect(levyTotal).toContainText("$413");
  });

  test("metro tile details show headline only until breakdown is expanded", async ({
    page,
  }) => {
    await installSyntheticCountyData(page, { includeMetro: true });
    await page.goto("/");
    await searchSyntheticAddress(page);

    await viewDistrictDetailsButton(page, metroAuthorityLabel).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("region", { name: LEVY_DETAIL_HISTORICAL_CHANGE_TITLE }),
    ).toBeVisible();
    await expect(dialog.getByText(/% higher than last year/i).first()).toBeVisible();
    await expect(dialog.getByText("General Operating")).toHaveCount(0);
    await expect(dialog.getByText(/^Difference:/)).toHaveCount(0);

    await dialog
      .getByRole("button", { name: /% higher than last year/i })
      .click();
    await expect(dialog.getByText("Total", { exact: true })).toBeVisible();
    await expect(dialog.getByText("Each part that changed")).toBeVisible();
    await expect(dialog.getByText("General Operating")).toBeVisible();
    await expect(dialog.getByText(/^Difference:/)).toHaveCount(4);
    await expect(dialog.getByText(/\* Dollar amounts use/i)).toBeVisible();

    const purposeRow = dialog
      .getByRole("listitem")
      .filter({ hasText: "General Operating" });
    await expect(
      purposeRow.getByText("Tax Year 2024", { exact: true }),
    ).toBeVisible();
    await expect(
      purposeRow.getByText("Tax Year 2025", { exact: true }),
    ).toBeVisible();
    await expect(purposeRow.getByText(/^Difference:/)).toBeVisible();

    await dialog.getByRole("button", { name: "General Operating" }).click();
    // Brief portals to document.body (not clipped inside the dialog).
    const purposeBrief = page.getByRole("region", { name: "General Operating" });
    await expect(purposeBrief).toBeVisible();
    await expect(
      purposeBrief.getByText(/day-to-day money for the district/i),
    ).toBeVisible();

    await dialog
      .getByRole("button", { name: /% higher than last year\. Hide details\./i })
      .click();
    await expect(dialog.getByText("General Operating")).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "General Operating" }),
    ).toHaveCount(0);
  });

  test("mill levy section nav jumps to mill levy tiles and marks the tile grid", async ({
    page,
  }) => {
    await installSyntheticCountyData(page);
    await page.goto("/");
    await searchSyntheticAddress(page);

    const onThisPage = page.getByRole("navigation", { name: "On this page" });
    const jump = onThisPage.getByRole("button", {
      name: "Where is your money going?",
    });
    await expect(jump).toBeVisible();
    await jump.click();
    await expect(page.locator("#home-levy-stack-subheading")).toBeFocused();
    await expect(page.locator("#home-levy-stack-tiles")).toHaveAttribute(
      "data-arrive",
      "",
    );
  });
});
