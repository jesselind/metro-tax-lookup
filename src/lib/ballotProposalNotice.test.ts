// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { describe, expect, it } from "vitest";
import {
  BALLOT_PROPOSAL_NOTICE_BADGE_LABEL,
  ballotProposalCountyHomeClosedFace,
  ballotProposalNoticeEntriesForCounty,
  ballotProposalNoticeHomeEntriesForCounty,
  ballotProposalParcelAnnualImpactDollars,
  findBallotProposalNoticeEntry,
  noticeAdditionalMillsTotalForMeasures,
  parcelStackHasBallotProposalNotice,
  parseNoticeAdditionalMills,
} from "@/lib/ballotProposalNotice";
import { ARAPAHOE_COUNTY_CONFIG, DOUGLAS_COUNTY_CONFIG } from "@/lib/countyConfig";

describe("ballotProposalNotice", () => {
  it("Arapahoe ships urgency off, archive on, and Changed badge on after Nov 2026", () => {
    expect(ARAPAHOE_COUNTY_CONFIG.features.ballotProposalNotice).toBe(false);
    expect(ARAPAHOE_COUNTY_CONFIG.features.ballotProposalNoticeArchive).toBe(
      true,
    );
    expect(ARAPAHOE_COUNTY_CONFIG.features.millRateChangedBadge).toBe(true);
    expect(DOUGLAS_COUNTY_CONFIG.features.ballotProposalNotice).toBe(false);
    expect(DOUGLAS_COUNTY_CONFIG.features.ballotProposalNoticeArchive).toBe(
      false,
    );
    expect(DOUGLAS_COUNTY_CONFIG.features.millRateChangedBadge).toBe(true);
  });

  it("matches Littleton AUTH 0601 Ballot Issue 4A in past-tense archive mode", () => {
    const entry = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "0601",
    });
    expect(entry).not.toBeNull();
    expect(entry!.presentation).toBe("archive");
    expect(entry!.eyebrow).toBe("What voters were asked");
    expect(entry!.heading).toBe("November 3, 2026 General Election");
    expect(entry!.summary).toContain("$10,289,724");
    expect(entry!.summary).toContain("Ballot Issue 4A");
    expect(entry!.summary).toMatch(/asked for/i);
    expect(entry!.measures).toHaveLength(1);
    expect(entry!.measures[0]!.ballotIssue).toBe("4A");
    expect(entry!.measures[0]!.titlePlain).toMatch(/voter-approved higher mill rate/i);
    expect(entry!.measures[0]!.summary).toMatch(/main operating budget/i);
    expect(entry!.measures[0]!.summary).toMatch(/Voters were asked/i);
    expect(entry!.measures[0]!.fiscalFacts).toEqual([
      {
        label: "Proposed tax increase (first full fiscal year)",
        value: "$10,289,724",
      },
    ]);
    expect(entry!.measures[0]!.noticeSource.url).toContain("#page=4");
    expect(entry!.measures[0]!.noticeSource.url).toContain(
      "TABOR%20Notice%202026.pdf",
    );
    expect(entry!.usesIncreaseTone).toBe(true);
  });

  it("matches City of Aurora AUTH 3001 is out of scope (sales-tax only)", () => {
    expect(
      findBallotProposalNoticeEntry({
        countyId: "arapahoe",
        levyLineCode: "3001",
      }),
    ).toBeNull();
  });

  it("matches Bennett Fire AUTH 4060 revenue-limit waiver 7G only", () => {
    const entry = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "4060",
    });
    expect(entry).not.toBeNull();
    expect(entry!.presentation).toBe("archive");
    expect(entry!.eyebrow).toBe("What voters were asked");
    expect(entry!.summary).toMatch(/asked voters to waive the 5\.25% property tax revenue limit/i);
    expect(entry!.measures[0]!.summary).toMatch(
      /even if revenue limits in law would otherwise block that/i,
    );
    expect(entry!.measures.map((m) => m.ballotIssue)).toEqual(["7G"]);
    expect(entry!.measures[0]!.tone).toBe("effective_increase");
    expect(entry!.measures[0]!.kind).toBe("revenue_limit_waiver");
    expect(entry!.measures[0]!.noticeSource.url).toContain("#page=9");
  });

  it("matches Hills at Cherry Creek AUTH 4365 Notice mills in closed summary", () => {
    const entry = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "4365",
    });
    expect(entry).not.toBeNull();
    expect(entry!.eyebrow).toBe("What voters were asked");
    expect(entry!.summary).toContain("3.688");
    expect(entry!.summary).toMatch(/asked for/i);
    expect(entry!.measures[0]!.summary).toMatch(
      /even if TABOR and the 5\.5% property tax revenue limit would otherwise block that/i,
    );
    expect(entry!.measures[0]!.fiscalFacts.some((f) => /3\.688/.test(f.value))).toBe(
      true,
    );
    expect(entry!.measures[0]!.noticeSource.url).toContain("#page=23");
    expect(noticeAdditionalMillsTotalForMeasures(entry!.measures)).toBe(3.688);
    // Helper still computes mills × assessed; archive UI omits the parcel line.
    expect(
      ballotProposalParcelAnnualImpactDollars({
        measures: entry!.measures,
        assessed: 20_000,
      }),
    ).toBe(74);
  });

  it("parcel impact is null without Notice mills or assessed", () => {
    expect(parseNoticeAdditionalMills("3.688 mills")).toBe(3.688);
    expect(parseNoticeAdditionalMills("not a rate")).toBeNull();
    const littleton = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "0601",
    });
    expect(noticeAdditionalMillsTotalForMeasures(littleton!.measures)).toBeNull();
    expect(
      ballotProposalParcelAnnualImpactDollars({
        measures: littleton!.measures,
        assessed: 20_000,
      }),
    ).toBeNull();
    const hills = findBallotProposalNoticeEntry({
      countyId: "arapahoe",
      levyLineCode: "4365",
    });
    expect(
      ballotProposalParcelAnnualImpactDollars({
        measures: hills!.measures,
        assessed: null,
      }),
    ).toBeNull();
  });

  it("home list mounts under archive with post-election closed face", () => {
    const home = ballotProposalNoticeHomeEntriesForCounty("arapahoe");
    const closedFace = ballotProposalCountyHomeClosedFace(home);
    expect(home).toHaveLength(4);
    expect(closedFace?.eyebrow).toBe("2026 election results");
    expect(closedFace?.heading).toBe("November 3, 2026 General Election");
    expect(home.map((e) => e.match.levyLineCode)).toEqual([
      "0601",
      "4060",
      "0901",
      "4365",
    ]);
    expect(home[0]!.measures[0]!.publishedResult?.yesVotes).toBe(23846);
    expect(ballotProposalNoticeHomeEntriesForCounty("douglas")).toEqual([]);
  });

  it("every archive measure publishes Yes/No figures consistent with its votes", () => {
    const measures = ballotProposalNoticeEntriesForCounty("arapahoe").flatMap(
      (e) => e.measures,
    );
    expect(measures.length).toBeGreaterThan(0);
    for (const measure of measures) {
      const result = measure.publishedResult;
      expect(result, measure.ballotIssue).toBeDefined();
      const total = result!.yesVotes + result!.noVotes;
      expect(total).toBeGreaterThan(0);
      expect(result!.yesPercent).toBeCloseTo((100 * result!.yesVotes) / total, 1);
      expect(result!.noPercent).toBeCloseTo((100 * result!.noVotes) / total, 1);
      expect(result!.source.url).toMatch(/^https:\/\//);
    }
  });

  it("shipped Notice JSON archive lookup is property-tax-related only", () => {
    const full = ballotProposalNoticeEntriesForCounty("arapahoe");
    expect(full).toHaveLength(4);
    expect(full.map((e) => e.match.levyLineCode)).toEqual([
      "0601",
      "4060",
      "0901",
      "4365",
    ]);
    expect(full.every((e) => e.presentation === "archive")).toBe(true);
    expect(full).toEqual(ballotProposalNoticeHomeEntriesForCounty("arapahoe"));
  });

  it("returns null when urgency and archive are off (Douglas)", () => {
    expect(
      findBallotProposalNoticeEntry({
        countyId: "douglas",
        levyLineCode: "0601",
      }),
    ).toBeNull();
  });

  it("returns null for unknown AUTH", () => {
    expect(
      findBallotProposalNoticeEntry({
        countyId: "arapahoe",
        levyLineCode: "9999",
      }),
    ).toBeNull();
  });

  it("resolves Notice JSON when countyId casing differs from the file map key", () => {
    const entry = findBallotProposalNoticeEntry({
      countyId: " Arapahoe ",
      levyLineCode: "0601",
    });
    expect(entry).not.toBeNull();
    expect(entry!.measures[0]!.ballotIssue).toBe("4A");
    expect(ballotProposalNoticeEntriesForCounty("Arapahoe")).toHaveLength(4);
  });

  it("parcelStackHasBallotProposalNotice stays false when urgency is off", () => {
    expect(
      parcelStackHasBallotProposalNotice(
        [
          { authority: "Other", levyLineCode: "9999" },
          { authority: "Littleton Public Schools", levyLineCode: "0601" },
        ],
        "arapahoe",
      ),
    ).toBe(false);
    expect(
      parcelStackHasBallotProposalNotice(
        [{ authority: "Littleton Public Schools", levyLineCode: "0601" }],
        "douglas",
      ),
    ).toBe(false);
  });

  it("exports the resident badge label", () => {
    expect(BALLOT_PROPOSAL_NOTICE_BADGE_LABEL).toBe("On the ballot");
  });
});
