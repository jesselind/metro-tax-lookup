// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  validateLevyAuthorityChainData,
  validateLevyAuthorityChainEntries,
} from "@/lib/levyAuthorityChainValidate";

function shippedFile(): Record<string, unknown> {
  const path = join(
    process.cwd(),
    "public/data/levy-authority-chain-entries.json",
  );
  return JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
}

function cloneShipped(): Record<string, unknown> {
  return structuredClone(shippedFile());
}

describe("levyAuthorityChainValidate", () => {
  it("accepts the shipped levy-authority-chain-entries.json", () => {
    expect(() => validateLevyAuthorityChainEntries()).not.toThrow();
    const data = shippedFile();
    expect(Array.isArray(data.entries)).toBe(true);
    expect((data.entries as unknown[]).length).toBeGreaterThan(0);
  });

  it("rejects non-https source URLs", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const first = entries[0]!;
    first.summarySource = {
      text: "According to Arapahoe County's certified election results",
      url: "http://example.com/not-https.pdf",
    };
    expect(() => validateLevyAuthorityChainData(data)).toThrow(/https/i);
  });

  it("rejects duplicate match.levyLineCode", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    expect(entries.length).toBeGreaterThanOrEqual(2);
    const code = (entries[0]!.match as { levyLineCode: string }).levyLineCode;
    (entries[1]!.match as { levyLineCode: string }).levyLineCode = code;
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /duplicate match\.levyLineCode/i,
    );
  });

  it("requires no-stable-ballot-text when ballotTextKind is unavailable", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const first = entries[0]!;
    const measures = first.measures as Array<Record<string, unknown>>;
    measures[0]!.ballotTextKind = "unavailable";
    delete measures[0]!.detail;
    first.openGapIds = (first.openGapIds as string[]).filter(
      (id) => id !== "no-stable-ballot-text",
    );
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /no-stable-ballot-text/i,
    );
  });

  it("rejects measure detail when ballotTextKind is unavailable", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const littleton = entries.find(
      (e) => e.id === "littleton-6-school-authority-chain",
    )!;
    const measure = (littleton.measures as Array<Record<string, unknown>>).find(
      (m) => m.stepId === "ballot-4c-debt-free",
    )!;
    measure.ballotTextKind = "unavailable";
    delete measure.ballotTextLanguage;
    delete measure.ballotTextEnglishSource;
    delete measure.ballotTextEnglishHuntSource;
    measure.detail = "up to 11 mills over time";
    littleton.openGapIds = [
      ...new Set([
        ...((littleton.openGapIds as string[]) ?? []),
        "no-stable-ballot-text",
      ]),
    ];
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /omit detail when ballotTextKind is unavailable/i,
    );
  });

  it("requires spanish AI openGap when sample is Spanish with AI translation", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const littleton = entries.find(
      (e) => e.id === "littleton-6-school-authority-chain",
    )!;
    littleton.openGapIds = (littleton.openGapIds as string[]).filter(
      (id) => id !== "ballot-text-spanish-only-ai-translation",
    );
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /ballot-text-spanish-only-ai-translation/i,
    );
  });

  it("rejects maxMillIncreasePerYear on non-override measures", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const bond = (entries[0]!.measures as Array<Record<string, unknown>>).find(
      (m) => m.kind === "bond",
    )!;
    bond.maxMillIncreasePerYear = 1;
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /maxMillIncreasePerYear only on override/i,
    );
  });

  it("rejects titleYearSuffix on non-bond measures", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const override = (
      entries[0]!.measures as Array<Record<string, unknown>>
    ).find((m) => m.kind === "override")!;
    override.titleYearSuffix = "2024";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /titleYearSuffix only on bond/i,
    );
  });

  it("rejects term-bonds bodyTermId on non-bond measures", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const override = (
      entries[0]!.measures as Array<Record<string, unknown>>
    ).find((m) => m.kind === "override")!;
    override.bodyTermId = "term-bonds";
    override.bodyTermMatch = "Bonds";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /term-bonds only on bond/i,
    );
  });

  it("rejects summaryClosingNote that already includes the NOTE: prefix", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const smfr = entries.find(
      (e) => e.id === "south-metro-fire-authority-chain",
    )!;
    const summary = smfr.summary as Record<string, unknown>;
    summary.summaryClosingNote =
      "NOTE: The Arapahoe County Notice of Election PDF is not currently available.";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /omit the NOTE: prefix/i,
    );
  });

  it("rejects summarySource.text with leading or trailing whitespace", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const first = entries[0]!;
    (first.summarySource as { text: string }).text =
      " According to Arapahoe County's certified election results";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /leading or trailing whitespace/i,
    );
  });

  it("rejects more than one tabor_revenue_retention measure per entry", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const county = entries.find((e) => e.id === "arapahoe-county-authority-chain")!;
    const measures = county.measures as Array<Record<string, unknown>>;
    measures.push({ ...measures[0], stepId: "ballot-1a-dup" });
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /at most one tabor_revenue_retention/i,
    );
  });

  it("rejects authority.governmentBillName on non-county family entries", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const school = entries.find((e) => e.family === "school")!;
    (school.authority as Record<string, unknown>).governmentBillName =
      "Cherry Creek School District";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /authority\.governmentBillName only applies to county, metro, fire, library, city, municipal_gid, regional_transportation, local_levy, urban_drainage, conservation, law_enforcement, water_quality, or park_recreation family entries/i,
    );
  });

  it("requires mills.stepBody when mills.bodyTerms is present", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const county = entries.find((e) => e.id === "arapahoe-county-authority-chain")!;
    const mills = county.mills as Record<string, unknown>;
    delete mills.stepBody;
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /mills\.bodyTerms requires mills\.stepBody/i,
    );
  });

  it("rejects titlePlain on measures that do not use bill-first titles", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const override = (
      entries[0]!.measures as Array<Record<string, unknown>>
    ).find((m) => m.kind === "override")!;
    override.titlePlain = "Not a TABOR vote";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /titlePlain is not valid for this family and kind/i,
    );
  });

  it("requires titlePlain on tabor_revenue_retention measures", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const county = entries.find((e) => e.id === "arapahoe-county-authority-chain")!;
    const tabor = (
      county.measures as Array<Record<string, unknown>>
    ).find((m) => m.kind === "tabor_revenue_retention")!;
    delete tabor.titlePlain;
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /tabor_revenue_retention requires titlePlain/i,
    );
  });

  it("requires no-temporary-credit-mill-split to reference a valid tabor measure", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const school = entries.find((e) => e.family === "school")!;
    school.openGapIds = ["no-temporary-credit-mill-split"];
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /no-temporary-credit-mill-split requires exactly one tabor_revenue_retention measure with maxAuthorizedMills/i,
    );
  });

  it("allows a metro official approval record without vote totals", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const metro = entries.find(
      (entry) => entry.id === "sky-ranch-3-metro-authority-chain",
    )!;
    const measure = (metro.measures as Array<Record<string, unknown>>)[0]!;

    expect(measure.votes).toBeUndefined();
    expect(measure.resultsSource).toBeUndefined();
    expect(() => validateLevyAuthorityChainData(data)).not.toThrow();
  });

  it("rejects authored historicalComparison on metro mills", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const metro = entries.find(
      (entry) => entry.id === "sky-ranch-3-metro-authority-chain",
    )!;
    const mills = metro.mills as Record<string, unknown>;
    mills.historicalComparison = { label: "x", fromYear: 2020, toYear: 2021 };

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /must not set historicalComparison/i,
    );
  });

  it("requires metro measures in chronological order", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const metro = entries.find(
      (entry) => entry.id === "sky-ranch-3-metro-authority-chain",
    )!;
    const measures = metro.measures as Array<Record<string, unknown>>;
    const pledge = measures.find(
      (measure) => measure.stepId === "metro-2022-capital-pledge",
    )!;
    const authorization = measures.find(
      (measure) => measure.stepId === "metro-2020-cabea-authorization",
    )!;
    metro.measures = [pledge, authorization];

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /chronological order/i,
    );
  });

  it("does not allow a metro authorization with no cited approval evidence", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const metro = entries.find(
      (entry) => entry.id === "sky-ranch-3-metro-authority-chain",
    )!;
    const measure = (metro.measures as Array<Record<string, unknown>>)[0]!;
    delete measure.approval;

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /either approval or votes with resultsSource, but not both/i,
    );
  });

  it("still requires certified vote totals for school and county entries", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const school = entries.find((entry) => entry.family === "school")!;
    const measure = (school.measures as Array<Record<string, unknown>>)[0]!;
    delete measure.votes;

    expect(() => validateLevyAuthorityChainData(data)).toThrow(/votes/i);
  });

  it("enforces summarySource placement for every shipped family", () => {
    const data = shippedFile();
    const entries = data.entries as Array<Record<string, unknown>>;
    expect(entries.length).toBeGreaterThanOrEqual(7);

    const families = new Set(entries.map((e) => e.family));
    expect(families.has("school")).toBe(true);
    expect(families.has("metro")).toBe(true);
    expect(families.has("municipal_gid")).toBe(true);
    expect(families.has("regional_transportation")).toBe(true);
    expect(families.has("local_levy")).toBe(true);
    expect(families.has("urban_drainage")).toBe(true);
    expect(families.has("conservation")).toBe(true);
    expect(families.has("law_enforcement")).toBe(true);
    expect(families.has("water_quality")).toBe(true);
    expect(families.has("park_recreation")).toBe(true);

    // Full-file validate already runs assertSummarySourcePlacement; this pins
    // the two contracts explicitly so a future soft `includes` check cannot
    // reintroduce a mid-sentence-only or duplicated cite.
    expect(() => validateLevyAuthorityChainData(data)).not.toThrow();
  });

  it("rejects leading-attribution entries whose summarySource is not the sentence lead", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const school = entries.find((e) => e.family === "school")!;
    // Phrase still appears in the summary (Ballot Issue mark) but is not the lead.
    (school.summarySource as { text: string }).text = "Ballot Issue 4A";

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /exactly once in built summary|must start with summarySource\.text|must start with "According to "/i,
    );
  });

  it("rejects leading-attribution summarySource that omits According to", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const metro = entries.find((e) => e.family === "metro")!;
    const prior = (metro.summarySource as { text: string }).text;
    expect(prior.startsWith("According to ")).toBe(true);
    (metro.summarySource as { text: string }).text = prior.replace(
      /^According to /,
      "Per ",
    );

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /must start with "According to "/i,
    );
  });

  it("rejects municipal_gid summarySource that omits According to", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const gid = entries.find((e) => e.family === "municipal_gid")!;
    (gid.summarySource as { text: string }).text =
      "Colorado Revised Statutes Title 31 § 31-25-609";

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /must start with summarySource\.text|must start with "According to "/i,
    );
  });

  it("rejects municipal_gid measure kinds outside the pack", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const gid = entries.find((e) => e.id === "antelope-hills-gid-authority-chain")!;
    const measures = gid.measures as Array<Record<string, unknown>>;
    measures.push({
      stepId: "gid-not-yet-curated-bond",
      kind: "bond",
      electionMonthYear: "November 2020",
      titlePlain: "Borrow for improvements",
      detail: "up to $1 million",
      bodyLead: "approved",
      ballotIssue: "5A",
      ballotTextKind: "unavailable",
      ballotTextSource: {
        text: "Town elections hub",
        url: "https://www.bennettco.gov/",
      },
      approval: {
        label: "District record",
        value: "placeholder",
        source: {
          text: "Town elections hub",
          url: "https://www.bennettco.gov/",
        },
      },
    });
    const gaps = new Set([
      ...((gid.openGapIds as string[]) ?? []),
      "no-stable-ballot-text",
    ]);
    gid.openGapIds = [...gaps];

    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /not valid for family municipal_gid/i,
    );
  });

  it("rejects debt-free term without termBriefExamples", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const aps = entries.find(
      (e) => e.id === "aurora-28j-school-authority-chain",
    )!;
    delete aps.termBriefExamples;
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /termBriefExamples\.term-debt-free-schools-mill-levy required/i,
    );
  });

  it("rejects termBriefExamples when debt-free term is unused", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const county = entries.find(
      (e) => e.id === "arapahoe-county-authority-chain",
    )!;
    county.termBriefExamples = {
      "term-debt-free-schools-mill-levy": {
        districtName: "Arapahoe County",
        ballotIssue: "1A",
        electionMonthYear: "November 2024",
        budgetSource: {
          text: "Example budget",
          url: "https://example.com/budget.pdf",
        },
      },
    };
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /termBriefExamples\.term-debt-free-schools-mill-levy is set but that term is unused/i,
    );
  });

  it("rejects debt-free termBriefExamples that do not match a debt_free_mill measure", () => {
    const data = cloneShipped();
    const entries = data.entries as Array<Record<string, unknown>>;
    const aps = entries.find(
      (e) => e.id === "aurora-28j-school-authority-chain",
    )!;
    const examples = aps.termBriefExamples as Record<
      string,
      Record<string, unknown>
    >;
    examples["term-debt-free-schools-mill-levy"].ballotIssue = "5B";
    expect(() => validateLevyAuthorityChainData(data)).toThrow(
      /ballotIssue and electionMonthYear must match a debt_free_mill measure/i,
    );
  });
});
