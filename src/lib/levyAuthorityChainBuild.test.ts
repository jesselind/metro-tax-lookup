// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { describe, expect, it } from "vitest";
import { DEBT_FREE_SCHOOLS_MILL_LEVY_TERM_ID } from "@/content/debtFreeSchoolsMillLevy";
import {
  AUTHORITY_CHAIN_HEADING,
  MILLS_STEP_BODY,
  OPEN_GAP_BODIES,
  STEP_TITLE_HOW_VOTED,
  STEP_TITLE_WHAT_CHANGED,
  STEP_TITLE_WHO_GETS,
  temporaryCreditMillSplitOpenGapBody,
} from "@/content/levyAuthorityChainTemplates";
import {
  formatMetroMillsChangeFactValue,
  selectMetroAuthorityMillsChangeBlocks,
} from "@/lib/authorityMillsChangeBlocks";
import { authorityMillsSeries } from "@/lib/authorityMillsHistory";
import { buildLevyAuthorityChainEntry } from "@/lib/levyAuthorityChainBuild";
import {
  LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS,
  LEVY_AUTHORITY_CHAIN_ENTRIES,
} from "@/lib/levyAuthorityChain";

describe("levyAuthorityChainBuild", () => {
  it("places summarySource once as the linked attribution lead for every family", () => {
    expect(LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.length).toBeGreaterThanOrEqual(7);

    for (const record of LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS) {
      const entry = buildLevyAuthorityChainEntry(record, {
        residentCountyId: "arapahoe",
      });
      const cite = record.summarySource.text;
      expect(entry.summarySource?.text).toBe(cite);
      expect(cite.startsWith("According to ")).toBe(true);
      expect(entry.summary.startsWith(cite)).toBe(true);
      expect(entry.summary.split(cite).length - 1).toBe(1);
    }
  });

  it("builds Cherry Creek with fixed step order and template chrome", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (r) => r.id === "cherry-creek-5-school-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record);

    expect(entry.heading).toBe(AUTHORITY_CHAIN_HEADING);
    expect(entry.summary).toContain(record.summarySource.text);
    expect(entry.summary).toContain("Ballot Issue 4A and Ballot Issue 4B");
    expect(entry.summaryIssueMarks).toEqual([
      {
        match: "Ballot Issue 4A",
        url: record.measures[0]!.ballotTextSource.url,
      },
      {
        match: "Ballot Issue 4B",
        url: record.measures[1]!.ballotTextSource.url,
      },
    ]);
    expect(entry.steps[0]?.title).toBe(STEP_TITLE_WHO_GETS);
    expect(entry.steps[1]?.title).toBe(STEP_TITLE_WHAT_CHANGED);
    expect(entry.steps[1]?.body).toBe(MILLS_STEP_BODY);
    expect(entry.steps.at(-2)?.title).toBe(STEP_TITLE_HOW_VOTED);
    expect(entry.openGaps[0]?.body).toBe(
      OPEN_GAP_BODIES["no-fund-level-mill-split"],
    );
  });

  it("builds Aurora Public Schools 5A debt-free mill and 5B bond", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (r) => r.id === "aurora-28j-school-authority-chain",
    )!;
    expect(record.family).toBe("school");
    expect(record.match.levyLineCode).toBe("0801");
    const entry = buildLevyAuthorityChainEntry(record);

    expect(entry.summary).toContain("Ballot Issue 5A and Ballot Issue 5B");
    expect(entry.summary).toContain("Debt Free Schools Mill Levy");
    expect(entry.summaryIssueMarks).toEqual([
      {
        match: "Ballot Issue 5A",
        url: record.measures[0]!.ballotTextSource.url,
      },
      {
        match: "Ballot Issue 5B",
        url: record.measures[1]!.ballotTextSource.url,
      },
    ]);
    const debtFree = entry.steps.find((s) => s.id === "ballot-5a-debt-free");
    const bond = entry.steps.find((s) => s.id === "ballot-5b-bond");
    expect(debtFree?.title).toBe(
      "Ballot Issue 5A: Debt-free schools mill levy",
    );
    expect(debtFree?.body).toContain("paid in cash instead of new bonds");
    expect(bond?.title).toBe("Ballot Issue 5B: Borrowing for buildings");
    expect(bond?.body).toContain("up to $1 billion");
    expect(
      entry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(true);
    expect(
      entry.openGaps.some((g) => g.id === "no-fund-level-mill-split"),
    ).toBe(true);
    expect(entry.termBriefExamples?.[DEBT_FREE_SCHOOLS_MILL_LEVY_TERM_ID]).toEqual(
      {
        districtName: "Aurora Public Schools",
        ballotIssue: "5A",
        electionMonthYear: "November 2024",
        budgetSource: {
          text: "APS 2024-2025 Mid-Year Modifications Budget",
          url: "https://www.aurorak12.org/common/pages/GetFile.ashx?key=JbSLAFFL",
        },
      },
    );
  });

  it("builds Arapahoe County with county pack mills takeaway and 1A kind", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (r) => r.id === "arapahoe-county-authority-chain",
    )!;
    expect(record.family).toBe("county");
    const entry = buildLevyAuthorityChainEntry(record);

    expect(entry.summary).toContain("Ballot Issue 1A");
    expect(entry.summary).not.toMatch(/sets the rate/i);
    expect(entry.summary).not.toContain("Board of County Commissioners");
    expect(entry.summaryIssueMarks).toEqual([
      {
        match: "Ballot Issue 1A",
        url: record.measures[0]!.ballotTextSource.url,
      },
    ]);
    expect(entry.steps[1]?.body).toContain(
      "amount of tax money the county is required to return to you",
    );
    expect(entry.steps[1]?.body).toContain("returning to taxpayers");
    expect(entry.steps[1]?.body).not.toContain("taxpayers like you");
    expect(entry.steps[1]?.body).toContain("temporary tax credit");
    expect(entry.steps[1]?.body).toContain(
      "stayed under TABOR by billing a lower rate",
    );
    expect(entry.steps[1]?.body).not.toContain("cut the rate");
    expect(entry.steps[1]?.body).toContain("November 2024");
    expect(entry.steps[1]?.body).toContain(
      "2024 tax bill, which you pay in 2025",
    );
    expect(entry.steps[1]?.body).toContain("Tax Years 2023 and 2024");
    expect(entry.steps[1]?.body).not.toMatch(/\brow\b/);
    expect(entry.steps[1]?.body).not.toContain("this app");
    expect(entry.steps[1]?.body).not.toBe(MILLS_STEP_BODY);
    expect(entry.steps[1]?.bodyTermId).toBe("term-tabor");
    expect(entry.steps[1]?.bodyTermMatch).toBe("TABOR");
    expect(entry.steps[1]?.bodyTerms).toEqual([
      { termId: "term-mill-levy", match: "total rate" },
    ]);
    const measure = entry.steps.find((s) => s.id === "ballot-1a-tabor-retention");
    expect(measure?.title).toBe(
      "Ballot Issue 1A: Keeping money TABOR would otherwise return",
    );
    expect(measure?.body).toContain("15.821");
    expect(measure?.body).toContain("go back to taxpayers");
    expect(measure?.body).not.toContain("taxpayers like you");
    expect(measure?.body).toContain("de-Brucing");
    expect(measure?.bodyTermId).toBe("term-de-brucing");
    expect(measure?.bodyTermMatch).toBe("de-Brucing");
    expect(entry.steps.some((s) => s.id === "budget-attribution")).toBe(true);
    expect(entry.steps.find((s) => s.id === "budget-attribution")?.title).toBe(
      "What the county's budget says",
    );
    expect(entry.openGaps.map((g) => g.id)).toEqual([
      "no-temporary-credit-mill-split",
    ]);
    expect(entry.openGaps[0]?.body).toContain("15.885");
    expect(entry.openGaps[0]?.body).toContain("15.821");
    expect(entry.openGaps[0]?.body).toBe(
      temporaryCreditMillSplitOpenGapBody({
        publisherBillName: "the county",
        currentMills: "15.885",
        currentYear: 2024,
        ballotIssue: "1A",
        maxAuthorizedMills: 15.821,
      }),
    );
  });

  it("builds Littleton summary with also-clause and term match", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (r) => r.id === "littleton-6-school-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record);

    expect(entry.summary).toContain("Ballot Issue 4C");
    expect(entry.summary).toContain("November 2018");
    expect(entry.summaryTermMatch).toBe("debt-free schools mill levy");
    expect(entry.termBriefExamples?.[DEBT_FREE_SCHOOLS_MILL_LEVY_TERM_ID]?.ballotIssue).toBe(
      "4C",
    );
    expect(entry.summaryIssueMarks).toEqual([
      {
        match: "Ballot Issue 4C",
        url: record.measures[0]!.ballotTextSource.url,
      },
      {
        match: "Ballot Issue 4A",
        url: record.measures[1]!.ballotTextSource.url,
      },
    ]);
    expect(entry.steps.filter((s) => s.id.startsWith("ballot-")).length).toBe(2);
  });

  it("builds Spanish sample ballot with AI-translation disclosure", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (r) => r.id === "littleton-6-school-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record);
    const ballot4c = entry.steps.find((s) => s.id === "ballot-4c-debt-free");
    expect(ballot4c?.body).toContain(
      "According to Arapahoe County's certified election results, voters approved Ballot Issue 4C",
    );
    expect(ballot4c?.body).toContain(
      "We could only locate a sample ballot in Spanish",
    );
    expect(ballot4c?.body).not.toMatch(/sample ballot only/i);
    expect(ballot4c?.body).toContain(
      "We could not locate an English Notice of Election or English sample ballot among the currently published files",
    );
    expect(ballot4c?.bodyLink?.match).toContain("We could not locate");
    expect(ballot4c?.bodyLink?.url).toContain(
      "past_elections_file_library.php",
    );
    expect(ballot4c?.body).not.toContain("$12,000,000");
    expect(ballot4c?.body).not.toContain("AI translation");
    expect(ballot4c?.bodyDisclosure?.label).toContain("AI translation");
    expect(ballot4c?.bodyDisclosure?.label).toContain(
      "not legal English ballot text",
    );
    expect(ballot4c?.bodyDisclosure?.label).toContain(
      "not an official county translation",
    );
    expect(ballot4c?.bodyDisclosure?.body).not.toMatch(/^This is an AI translation/i);
    expect(ballot4c?.bodyDisclosure?.body).not.toContain(
      "That is a mill levy, not a bond",
    );
    expect(ballot4c?.bodyDisclosure?.body).toContain("$12,000,000");
    expect(ballot4c?.bodyDisclosure?.body).toContain("22-54-108.7");
    expect(ballot4c?.bodyDisclosure?.body).toContain("General Fund");
    expect(ballot4c?.bodyDisclosure?.body).toContain(
      "Arapahoe County School District Number Six",
    );
    expect(ballot4c?.bodyDisclosure?.body).toContain(
      "classes in career orientation, technology, and specialized trades",
    );
    expect(ballot4c?.bodyDisclosure?.body).toContain("computer sciences;");
    expect(ballot4c?.bodyDisclosure?.body).toContain("needs?;");
    expect(ballot4c?.bodyDisclosure?.body).toContain("mitigations or reductions");
    expect(ballot4c?.bodyDisclosure?.body).toContain(
      "modernization of existing technologies",
    );
    expect(ballot4c?.bodyDisclosure?.body).toContain(
      "applied in accordance with Section 22-54-108.7",
    );
    expect(ballot4c?.facts[0]?.value).toBe("County sample ballot (Spanish)");
    expect(ballot4c?.facts[0]?.sources[0]?.url).toContain(
      "Sample%20Ballot%20SPA.pdf",
    );
    expect(ballot4c?.facts).toHaveLength(1);
    const budget = entry.steps.find((s) => s.id === "budget-attribution");
    expect(budget?.body).toContain("up to 11 mills");
    expect(entry.openGaps.map((g) => g.id)).toContain(
      "ballot-text-spanish-only-ai-translation",
    );
    expect(entry.openGaps.map((g) => g.id)).not.toContain(
      "no-stable-ballot-text",
    );
    expect(
      entry.openGaps.find((g) => g.id === "ballot-text-spanish-only-ai-translation")
        ?.body,
    ).toBe(OPEN_GAP_BODIES["ballot-text-spanish-only-ai-translation"]);
  });

  it("builds metro pack bond, operations_mill, and tabor titles from facts", () => {
    const taborMeasure = {
      stepId: "ballot-5c-tabor",
      ballotIssue: "5C",
      kind: "tabor_revenue_retention" as const,
      electionMonthYear: "November 2022",
      titlePlain: "Keeping revenue under the mill cap",
      maxAuthorizedMills: 50,
      detail: "streets, parks, and operations",
      ballotTextKind: "notice" as const,
      ballotTextSource: {
        text: "2022 County Notice of Election",
        url: "https://example.arapahoeco.gov/notice.pdf#page=3",
      },
      votes: {
        yes: "1",
        yesPct: "58%",
        no: "1",
        noPct: "42%",
      },
      resultsSource: {
        text: "2022 Official Summary Report",
        url: "https://example.arapahoeco.gov/summary.pdf",
      },
    };
    const record = {
      id: "metro-pack-smoke",
      family: "metro" as const,
      match: { levyLineCode: "4571" },
      authority: {
        displayName: "Example Metro District",
        countyListName: "EXAMPLE METRO",
        governingBody: "board" as const,
      },
      summarySource: {
        text: "According to Arapahoe County's certified election results",
        url: "https://example.arapahoeco.gov/results.pdf",
      },
      summary: {
        headlinePlain: "three district measures",
        headlineElection: "November 2022",
      },
      mills: {},
      measures: [
        {
          stepId: "ballot-5a-ops",
          ballotIssue: "5A",
          kind: "operations_mill" as const,
          electionMonthYear: "November 2022",
          titlePlain: "Operations and maintenance",
          detail: "up to 10 mills for operations and maintenance",
          ballotTextKind: "notice" as const,
          ballotTextSource: {
            text: "2022 County Notice of Election",
            url: "https://example.arapahoeco.gov/notice.pdf",
          },
          votes: {
            yes: "1",
            yesPct: "60%",
            no: "1",
            noPct: "40%",
          },
          resultsSource: {
            text: "2022 Official Summary Report",
            url: "https://example.arapahoeco.gov/summary.pdf",
          },
        },
        {
          stepId: "ballot-5b-debt",
          ballotIssue: "5B",
          kind: "bond" as const,
          electionMonthYear: "November 2022",
          titlePlain: "Borrowing for district projects",
          bodyLead: "also_approved" as const,
          detail: "up to $10 million for streets and parks",
          ballotTextKind: "notice" as const,
          ballotTextSource: {
            text: "2022 County Notice of Election",
            url: "https://example.arapahoeco.gov/notice.pdf#page=2",
          },
          votes: {
            yes: "1",
            yesPct: "55%",
            no: "1",
            noPct: "45%",
          },
          resultsSource: {
            text: "2022 Official Summary Report",
            url: "https://example.arapahoeco.gov/summary.pdf",
          },
        },
        taborMeasure,
      ],
      openGapIds: ["no-fund-level-mill-split" as const],
    };
    const entry = buildLevyAuthorityChainEntry(record);

    const ops = entry.steps.find((s) => s.id === "ballot-5a-ops");
    const bond = entry.steps.find((s) => s.id === "ballot-5b-debt");
    const tabor = entry.steps.find((s) => s.id === "ballot-5c-tabor");
    const mills = entry.steps.find((s) => s.id === "certified-mills");
    expect(ops?.title).toBe("Ballot Issue 5A: Operations and maintenance");
    expect(ops?.body).toContain("Eligible electors approved");
    expect(ops?.body).toContain("up to 10 mills for operations and maintenance");
    expect(ops?.facts.some((f) => f.label.includes("5A"))).toBe(true);
    expect(bond?.title).toBe(
      "Ballot Issue 5B: Borrowing for district projects",
    );
    expect(bond?.body).toContain("metro district tax");
    expect(tabor?.title).toBe(
      "Ballot Issue 5C: Keeping revenue under the mill cap",
    );
    expect(tabor?.body).toContain("de-Brucing");
    expect(tabor?.body).toContain("50.000");
    expect(tabor?.body).toContain("the district");
    expect(
      entry.steps.find((step) => step.id === "official-authorization-record"),
    ).toBeUndefined();
    expect(mills?.facts.map((f) => f.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);

    expect(() =>
      buildLevyAuthorityChainEntry({
        ...record,
        measures: [{ ...taborMeasure, titlePlain: undefined }],
      }),
    ).toThrow(/tabor_revenue_retention requires titlePlain/);
    expect(() =>
      buildLevyAuthorityChainEntry({
        ...record,
        measures: [
          {
            ...taborMeasure,
            maxAuthorizedMills: undefined,
          },
        ],
      }),
    ).toThrow(/tabor_revenue_retention requires maxAuthorizedMills/);
  });

  it("builds South Metro Fire from AUTH-derived mills and Ballot Issue 7A votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) => candidate.id === "south-metro-fire-authority-chain",
    )!;
    const arapahoeEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const douglasEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "douglas",
    });
    const measure = arapahoeEntry.steps.find(
      (step) => step.id === "ballot-7a-operations-mill",
    );
    const votes = arapahoeEntry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = arapahoeEntry.steps.find((step) => step.id === "certified-mills");

    expect(arapahoeEntry.summary).toContain("voters approved Ballot Issue 7A");
    expect(arapahoeEntry.summary).toMatch(
      /[^\n]\nNOTE: The Arapahoe County Notice of Election PDF for this measure is not currently available/,
    );
    expect(douglasEntry.summary).not.toContain("\nNOTE:");
    expect(douglasEntry.summary).not.toContain(
      "Arapahoe County Notice of Election PDF",
    );
    expect(arapahoeEntry.summary).not.toContain("\n\nNOTE:");
    expect(arapahoeEntry.summary).toContain(
      "Douglas County's Notice for the same wording",
    );
    expect(arapahoeEntry.summary).not.toContain("eligible electors");
    expect(arapahoeEntry.summary).not.toMatch(/NOTE:\s*NOTE:/);
    expect(measure?.title).toBe("Ballot Issue 7A: 3 more mills for fire and EMS");
    expect(measure?.body).toContain(
      "According to official certified election results, voters approved",
    );
    expect(measure?.body).toContain("12.25 mills");
    expect(measure?.bodyTermId).toBe("term-tabor");
    expect(votes?.title).toBe("How people voted");
    expect(votes?.facts.some((fact) => fact.value.includes("49,583"))).toBe(
      true,
    );
    expect(mills?.body).toContain("Ballot Issue 7A raised the district mill rate");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(
      arapahoeEntry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(false);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "no-resident-county-mills-history"),
    ).toBe(false);
    const douglasMills = douglasEntry.steps.find(
      (step) => step.id === "certified-mills",
    );
    expect(douglasMills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(
      douglasMills?.facts.some((fact) =>
        fact.sources.some((src) =>
          src.url.includes("douglasco.gov/documents/"),
        ),
      ),
    ).toBe(true);
  });

  it("builds UDFCD main from AUTH-derived mills and Ballot Issue 7G votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "urban-drainage-flood-main-authority-chain",
    )!;
    const arapahoeEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const douglasEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "douglas",
    });
    const measure = arapahoeEntry.steps.find(
      (step) => step.id === "ballot-7g-operations-mill",
    );
    const votes = arapahoeEntry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = arapahoeEntry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("urban_drainage");
    expect(arapahoeEntry.summary).toContain("voters approved Ballot Issue 7G");
    expect(arapahoeEntry.summary).toContain(
      "Restore flood-control mills up to the 1.0 mill ceiling set in state law",
    );
    expect(arapahoeEntry.summary).not.toContain("eligible electors");
    expect(measure?.title).toBe(
      "Ballot Issue 7G: Restore flood-control mills up to the 1.0 mill cap",
    );
    expect(measure?.body).toContain(
      "According to official certified election results, voters approved",
    );
    expect(measure?.body).toContain("1.0 mills");
    expect(measure?.bodyTermId).toBe("term-tabor");
    expect(
      measure?.facts.some(
        (fact) => fact.label === "Statutory mill ceiling (C.R.S. § 32-11-217)",
      ),
    ).toBe(true);
    expect(votes?.title).toBe("How people voted");
    expect(votes?.facts.some((fact) => fact.value.includes("146,184"))).toBe(
      true,
    );
    expect(mills?.body).toContain("Ballot Issue 7G restored");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    expect(
      mills?.facts.some(
        (fact) =>
          fact.label === "Most notable increase" &&
          fact.value.includes("0.726") &&
          fact.value.includes("0.900"),
      ),
    ).toBe(true);
    expect(
      arapahoeEntry.openGaps.some(
        (g) => g.id === "udfcd-main-south-platte-separate-levy",
      ),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some(
        (g) => g.id === "udfcd-main-south-platte-separate-levy",
      ),
    ).toBe(true);
  });

  it("builds UDFCD South Platte from AUTH-derived mills and Ballot Issue 7G votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "urban-drainage-flood-south-platte-authority-chain",
    )!;
    const arapahoeEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const douglasEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "douglas",
    });
    const measure = arapahoeEntry.steps.find(
      (step) => step.id === "ballot-7g-operations-mill",
    );
    const votes = arapahoeEntry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = arapahoeEntry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("urban_drainage");
    expect(record.match.registryId).toBe("udfcd-south-platte");
    expect(arapahoeEntry.summary).toContain("voters approved Ballot Issue 7G");
    expect(arapahoeEntry.summary).toContain(
      "this line is the separate South Platte levy",
    );
    expect(measure?.title).toBe(
      "Ballot Issue 7G: Restore flood-control mills up to the 1.0 mill cap",
    );
    expect(measure?.bodyTermId).toBe("term-tabor");
    expect(
      measure?.facts.some(
        (fact) =>
          fact.label === "South Platte one-tenth mill (C.R.S. § 32-11-217)",
      ),
    ).toBe(true);
    expect(votes?.facts.some((fact) => fact.value.includes("146,184"))).toBe(
      true,
    );
    expect(mills?.body).toContain("South Platte bill line");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    expect(
      arapahoeEntry.openGaps.some(
        (g) => g.id === "udfcd-south-platte-main-separate-levy",
      ),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(true);
  });

  it("builds Arapahoe Library from AUTH-derived mills and Ballot Issue 4A votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) => candidate.id === "arapahoe-library-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const measure = entry.steps.find(
      (step) => step.id === "ballot-4a-operations-mill",
    );
    const votes = entry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(entry.summary).toBe(
      "According to Arapahoe County's certified election results, voters approved Ballot Issue 4A in November 2015: Raise the mill levy from 4.2 to 5.4 for library services.",
    );
    expect(entry.summary).not.toContain("eligible electors");
    expect(measure?.title).toBe(
      "Ballot Issue 4A: Raise the mill levy from 4.2 to 5.4 for library services",
    );
    expect(measure?.body).toContain(
      "According to Arapahoe County's certified election results, voters approved",
    );
    expect(measure?.body).toContain("5.4 mills");
    expect(measure?.body).toContain("replenish reserves spent in recent years");
    expect(measure?.bodyTermId).toBe("term-tabor");
    expect(votes?.title).toBe("How people voted");
    expect(votes?.facts.some((fact) => fact.value.includes("31,915"))).toBe(
      true,
    );
    expect(mills?.body).toBe(
      "Your bill uses one total mill rate for this library district each year.",
    );
    expect(mills?.body).not.toContain("replenish reserves");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    expect(
      entry.openGaps.some((g) => g.id === "no-fund-level-mill-split"),
    ).toBe(true);
  });

  it("builds Developmental Disabilities from AUTH-derived mills and Ballot Issue 4A votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "arapahoe-developmental-disabilities-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const measure = entry.steps.find(
      (step) => step.id === "ballot-4a-operations-mill",
    );
    const votes = entry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("local_levy");
    expect(entry.summary).toBe(
      "According to Arapahoe County's certified election results, voters approved Ballot Issue 4A in November 2001: One mill for developmental disability services.",
    );
    expect(entry.summary).not.toContain("eligible electors");
    expect(measure?.title).toBe(
      "Ballot Issue 4A: One mill for developmental disability services",
    );
    expect(measure?.body).toContain(
      "According to Arapahoe County's certified election results, voters approved",
    );
    expect(measure?.body).toContain("one (1.00) mill");
    expect(measure?.body).toContain("developmental disabilities");
    expect(measure?.bodyTermId).toBe("term-tabor");
    expect(votes?.title).toBe("How people voted");
    expect(votes?.facts.some((fact) => fact.value.includes("55,335"))).toBe(
      true,
    );
    expect(mills?.body).toBe(
      "Your bill uses one total mill rate for this levy each year.",
    );
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("No change in mills");
    expect(mills?.facts[0]?.value).toContain("1.000");
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "ballot-4a-operations-mill",
      "county-reported-results",
    ]);
  });

  it("builds Sky Ranch from AUTH-derived mills and chronological metro steps", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) => candidate.id === "sky-ranch-3-metro-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record);
    const authorization = entry.steps.find(
      (step) => step.id === "metro-2020-cabea-authorization",
    );
    const pledge = entry.steps.find(
      (step) => step.id === "metro-2022-capital-pledge",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(record.measures[0]?.votes).toBeUndefined();
    expect(entry.summary).toContain("eligible electors authorized");
    expect(entry.summary).not.toContain("Change from last year");
    expect(entry.summary).not.toContain("Most notable");
    expect(authorization?.title).toBe(
      "Authorizing taxes, revenue sharing, and the community authority agreement",
    );
    expect(authorization?.body).toContain("Eligible electors");
    expect(
      authorization?.facts.some(
        (fact) =>
          fact.label === "November 2020 authorization" &&
          fact.value.includes("November 3, 2020"),
      ),
    ).toBe(true);
    expect(authorization?.facts.map((fact) => fact.label)).toEqual([
      "November 2020 authorization",
      "December 2020 county service-plan approval",
    ]);
    expect(authorization?.facts[0]?.value).toContain("$312 million");
    expect(authorization?.facts[0]?.value).not.toContain("$312,000,000");
    expect(authorization?.facts[1]?.value).toContain(
      "separate county action after the election",
    );
    expect(authorization?.facts[1]?.valueTermId).toBe("term-aggregate-debt");
    expect(authorization?.facts[1]?.valueTermMatch).toBe("aggregate debt");
    expect(pledge?.title).toBe("Capital pledge to the community authority board");
    expect(pledge?.body).toContain("August 2022");
    expect(pledge?.body).toContain("CAB");
    expect(pledge?.body).not.toContain("Eligible electors approved");
    expect(
      pledge?.facts.some((fact) => fact.label === "Election record"),
    ).toBe(false);
    expect(
      pledge?.facts.some(
        (fact) => fact.label === "August 2022 Capital Pledge Agreement",
      ),
    ).toBe(true);
    expect(mills?.body).toBe(
      "Your bill uses one total mill rate for this district each year.",
    );
    expect(mills?.bodyTermId).toBe("term-mill-levy");
    expect(mills?.bodyTermMatch).toBe("rate");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    const series = authorityMillsSeries("4571", "arapahoe");
    const { changeFromLastYear, mostNotableChange } =
      selectMetroAuthorityMillsChangeBlocks(series);
    expect(changeFromLastYear).toBeTruthy();
    expect(mostNotableChange).toBeTruthy();
    expect(mills?.facts[0]?.value).toBe(
      formatMetroMillsChangeFactValue(changeFromLastYear!),
    );
    expect(mills?.facts[1]?.value).toBe(
      formatMetroMillsChangeFactValue(mostNotableChange!),
    );
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "metro-2020-cabea-authorization",
      "metro-2022-capital-pledge",
    ]);
    expect(entry.steps.some((step) => step.id === "budget-attribution")).toBe(false);
    expect(entry.steps.some((step) => step.id === "official-authorization-record")).toBe(
      false,
    );
  });

  it("builds City of Aurora from AUTH-derived mills and city_authorization", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) => candidate.id === "city-of-aurora-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record);
    const authorization = entry.steps.find(
      (step) => step.id === "city-2025-temporary-mill-reduction",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("city");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(record.measures[0]?.votes).toBeUndefined();
    expect(entry.summary).toContain("City Council set");
    expect(entry.summary).toContain("8.605");
    expect(entry.summary).toContain("2025 collection year");
    expect(entry.summary).not.toContain("eligible electors");
    expect(authorization?.title).toBe("What the city's budget says");
    expect(authorization?.body.trim()).toBe("");
    expect(authorization?.facts.map((fact) => fact.label)).toEqual([
      "Temporary mill rate under TABOR",
      "2026 Adopted Budget (property tax / TABOR)",
    ]);
    expect(authorization?.facts[0]?.value).toContain("City Council set");
    expect(authorization?.facts[0]?.value).toContain("6.613");
    expect(authorization?.facts[0]?.valueTermId).toBe("term-tabor");
    expect(
      authorization?.facts.some(
        (fact) => fact.label === "2026 Adopted Budget (property tax / TABOR)",
      ),
    ).toBe(true);
    expect(mills?.body).toContain("temporary TABOR reductions");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    expect(entry.openGaps.some((g) => g.id === "city-temporary-mill-reduction")).toBe(
      true,
    );
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "city-2025-temporary-mill-reduction",
    ]);
    expect(
      entry.steps.some((step) => step.id === "budget-attribution"),
    ).toBe(false);
    expect(
      entry.steps.some((step) => step.id === "county-reported-results"),
    ).toBe(false);
  });

  it("builds RTD from AUTH-derived zero mills and regional_transportation_levy_limit", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "regional-transportation-district-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const levyLimit = entry.steps.find(
      (step) => step.id === "rtd-levy-limit-crs-32-9-120",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("regional_transportation");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(entry.summary).toBe(
      "According to the 2024 Colorado Revised Statutes Title 32 § 32-9-120, this district may levy property tax only for an annual deficit in operation and maintenance expenses, and not more than one-half mill.",
    );
    expect(entry.summarySource?.text).toBe(
      "According to the 2024 Colorado Revised Statutes Title 32 § 32-9-120",
    );
    expect(entry.summary.startsWith(entry.summarySource!.text)).toBe(true);
    expect(levyLimit?.title).toBe("Property-tax levy limit");
    expect(levyLimit?.body.trim()).toBe("");
    expect(levyLimit?.facts.map((fact) => fact.label)).toEqual([
      "Property tax only for an O&M deficit, capped at half a mill",
    ]);
    expect(levyLimit?.facts[0]?.labelTermId).toBe("term-om-deficit");
    expect(levyLimit?.facts[0]?.labelTermMatch).toBe("O&M deficit");
    expect(levyLimit?.titleTermId).toBeUndefined();
    expect(levyLimit?.facts[0]?.value).toContain("Colorado law says");
    expect(levyLimit?.facts[0]?.value).toContain("one-half mill");
    expect(levyLimit?.facts[0]?.sources[0]?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-32.pdf#page=274",
    );
    expect(entry.summarySource?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-32.pdf#page=274",
    );
    expect(mills?.body).toContain("0.000 mills");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("No change in mills");
    expect(mills?.facts[0]?.value).toContain("0.000");
    expect(
      entry.openGaps.some((g) => g.id === "rtd-sales-tax-funding-separate"),
    ).toBe(true);
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "rtd-levy-limit-crs-32-9-120",
    ]);
  });

  it("builds West Arapahoe Conservation from AUTH-derived zero mills and conservation_levy_limit", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "west-arapahoe-conservation-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const levyLimit = entry.steps.find(
      (step) => step.id === "conservation-levy-limit-crs-35-70-109",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("conservation");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(entry.summary).toBe(
      "According to the 2024 Colorado Revised Statutes Title 35 § 35-70-109, this district may levy property tax only after qualified electors approve it, and not more than one-half mill.",
    );
    expect(entry.summarySource?.text).toBe(
      "According to the 2024 Colorado Revised Statutes Title 35 § 35-70-109",
    );
    expect(entry.summary.startsWith(entry.summarySource!.text)).toBe(true);
    expect(levyLimit?.title).toBe("Property-tax levy limit");
    expect(levyLimit?.body.trim()).toBe("");
    expect(levyLimit?.facts.map((fact) => fact.label)).toEqual([
      "Property tax only after qualified electors approve it, capped at half a mill",
      "Who may vote on a levy (C.R.S. § 35-70-104)",
    ]);
    expect(levyLimit?.facts[0]?.value).toContain("Colorado law says");
    expect(levyLimit?.facts[0]?.value).toContain("one-half mill");
    expect(levyLimit?.facts[0]?.sources[0]?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-35.pdf#page=538",
    );
    expect(levyLimit?.facts[1]?.value).toContain("owns land");
    expect(levyLimit?.facts[1]?.value).toContain("heir or devisee");
    expect(entry.summarySource?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-35.pdf#page=538",
    );
    expect(mills?.body).toContain("0.000 mills");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("No change in mills");
    expect(mills?.facts[0]?.value).toContain("0.000");
    expect(
      entry.openGaps.some((g) => g.id === "conservation-mill-election-unlocated"),
    ).toBe(true);
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "conservation-levy-limit-crs-35-70-109",
    ]);
  });

  it("builds Arapahoe Law Enforcement Authority from AUTH-derived mills and law_enforcement_levy_limit", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "arapahoe-law-enforcement-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const levyLimit = entry.steps.find(
      (step) => step.id === "law-enforcement-levy-limit-crs-30-11-406",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("law_enforcement");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(entry.summary).toBe(
      "According to the 2025 Arapahoe County Adopted Budget, the base mill levy has been 4.982 since 1993 when voters approved a 0.900 mill increase.",
    );
    expect(entry.summarySource?.text).toBe(
      "According to the 2025 Arapahoe County Adopted Budget",
    );
    expect(entry.summary.startsWith(entry.summarySource!.text)).toBe(true);
    expect(levyLimit?.title).toBe("Property-tax levy limit");
    expect(levyLimit?.body.trim()).toBe("");
    expect(levyLimit?.facts.map((fact) => fact.label)).toEqual([
      "Up to seven mills for operating expenses",
      "4.982 mills since 1993 (county budget)",
      "Who sits as the board (C.R.S. § 30-11-404)",
      "1998 TABOR revenue change (county budget)",
      "Ballot Issue 5A (November 1998)",
    ]);
    expect(levyLimit?.facts[0]?.value).toContain("Colorado law says");
    expect(levyLimit?.facts[0]?.value).toContain("seven mills");
    expect(levyLimit?.facts[0]?.sources[0]?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-30.pdf#page=178",
    );
    expect(levyLimit?.facts[1]?.value).toContain("4.982");
    expect(levyLimit?.facts[1]?.value).toContain("0.900");
    expect(levyLimit?.facts[3]?.value).toContain("TABOR");
    expect(levyLimit?.facts[4]?.value).toContain("34,921");
    expect(entry.summarySource?.url).toBe(
      "https://files.arapahoeco.gov/Finance/Budget/2025%20Arapahoe%20County%20Adopted%20Budget.pdf#page=77",
    );
    expect(mills?.body).toContain("4.982 mills");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("No change in mills");
    expect(mills?.facts[0]?.value).toContain("4.982");
    expect(
      entry.openGaps.some(
        (g) => g.id === "law-enforcement-ballot-records-unlocated",
      ),
    ).toBe(true);
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "law-enforcement-levy-limit-crs-30-11-406",
    ]);
  });

  it("builds South Suburban Park and Recreation District from AUTH-derived mills and Ballot Issue 7A votes", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "south-suburban-park-recreation-authority-chain",
    )!;
    const arapahoeEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const douglasEntry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "douglas",
    });
    const millExtension = arapahoeEntry.steps.find(
      (step) => step.id === "ballot-4b-operations-mill",
    );
    const bond = arapahoeEntry.steps.find((step) => step.id === "ballot-4c-bond");
    const gallagher = arapahoeEntry.steps.find(
      (step) => step.id === "ballot-7a-operations-mill",
    );
    const votes = arapahoeEntry.steps.find(
      (step) => step.id === "county-reported-results",
    );
    const mills = arapahoeEntry.steps.find((step) => step.id === "certified-mills");
    const budget = arapahoeEntry.steps.find(
      (step) => step.id === "budget-attribution",
    );

    expect(record.family).toBe("park_recreation");
    expect(arapahoeEntry.summary).toContain("voters approved Ballot Issue 7A");
    expect(arapahoeEntry.summary).toContain(
      "Adjust the mill levy to offset Gallagher Amendment assessment-rate cuts",
    );
    expect(arapahoeEntry.summary).toContain(
      "Ballot Issue 4B and Ballot Issue 4C",
    );
    expect(arapahoeEntry.summary).toContain("November 2017");
    expect(arapahoeEntry.summary).not.toContain("eligible electors");
    expect(millExtension?.title).toBe(
      "Ballot Issue 4B: Extend the 1 mill and 2 mill levies in all future years",
    );
    expect(bond?.title).toBe(
      "Ballot Issue 4C: Increase debt by $46.86 million for parks and recreation amenities",
    );
    expect(gallagher?.title).toBe(
      "Ballot Issue 7A: Adjust the mill levy to offset Gallagher assessment-rate cuts",
    );
    expect(gallagher?.bodyTermId).toBe("term-gallagher-amendment");
    expect(gallagher?.body).toContain(
      "According to official certified election results, voters also approved",
    );
    expect(gallagher?.body).toContain("Gallagher Amendment");
    expect(gallagher?.body).toContain("annual audits of district expenditures");
    expect(gallagher?.body).not.toContain("TABOR");
    expect(
      gallagher?.facts.some(
        (fact) => fact.label === "Douglas County certified totals (Ballot Issue 7A)",
      ),
    ).toBe(false);
    expect(
      gallagher?.facts.some((fact) => fact.label === "2026 budget mill split"),
    ).toBe(false);
    expect(
      gallagher?.facts.some(
        (fact) => fact.label === "Arapahoe County certified totals (Amendment B)",
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some((fact) => fact.value.includes("187,427")),
    ).toBe(true);
    expect(
      gallagher?.facts.some(
        (fact) => fact.label === "2020 public cast vote record (Ed Solomon)",
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some(
        (fact) =>
          fact.label === "2020 public cast vote record (Walter C. Daugherity)",
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some((fact) =>
        fact.value.includes("artificially synthesized"),
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some((fact) => fact.value.includes("354,242")),
    ).toBe(true);
    expect(
      gallagher?.facts.some((fact) =>
        fact.value.includes("statistically impossible"),
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some((fact) =>
        fact.value.includes("There was no tampering, no fraud, and no conspiracy."),
      ),
    ).toBe(true);
    expect(
      gallagher?.facts.some(
        (fact) =>
          fact.label === "2020 public cast vote record (Arapahoe County Clerk)",
      ),
    ).toBe(true);
    expect(
      bond?.facts.some((fact) => fact.value.includes("40,285,000")),
    ).toBe(true);
    expect(votes?.title).toBe("How people voted");
    expect(votes?.body).toBe("Arapahoe County certified totals:");
    expect(votes?.facts.some((fact) => fact.value.includes("26,051"))).toBe(
      true,
    );
    expect(votes?.facts.some((fact) => fact.value.includes("22,935"))).toBe(
      true,
    );
    expect(votes?.facts.some((fact) => fact.value.includes("22,895"))).toBe(
      true,
    );
    expect(mills?.body).toContain("Gallagher Amendment");
    expect(mills?.body).toContain("Amendment B");
    expect(mills?.body).toContain("2017 vote");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("8.286");
    expect(mills?.facts[0]?.value).toContain("8.800");
    expect(budget?.body).toContain("122,353,724");
    expect(budget?.body).toContain("0.699 general-obligation debt");
    expect(
      arapahoeEntry.openGaps.some((g) => g.id === "no-fund-level-mill-split"),
    ).toBe(true);
    expect(
      arapahoeEntry.openGaps.some(
        (g) => g.id === "multi-county-arapahoe-votes-only",
      ),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "multi-county-arapahoe-votes-only"),
    ).toBe(true);
    expect(
      douglasEntry.openGaps.some((g) => g.id === "no-fund-level-mill-split"),
    ).toBe(true);
    expect(
      arapahoeEntry.openGaps.some(
        (g) => g.id === "gallagher-repealed-later-assessment-rate-laws",
      ),
    ).toBe(true);
    expect(arapahoeEntry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "ballot-4b-operations-mill",
      "ballot-4c-bond",
      "ballot-7a-operations-mill",
      "county-reported-results",
      "budget-attribution",
    ]);
  });

  it("builds Cherry Creek Basin Water Quality Authority from AUTH-derived mills and water_quality_levy_limit", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) =>
        candidate.id === "cherry-creek-basin-water-quality-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const levyLimit = entry.steps.find(
      (step) => step.id === "water-quality-levy-limit-crs-25-8-5-111",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("water_quality");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(entry.summary).toBe(
      "According to the 2024 Colorado Revised Statutes Title 25 § 25-8.5-111, this authority may levy property tax of not more than one-half mill unless electors approve a higher levy.",
    );
    expect(entry.summarySource?.text).toBe(
      "According to the 2024 Colorado Revised Statutes Title 25 § 25-8.5-111",
    );
    expect(entry.summary.startsWith(entry.summarySource!.text)).toBe(true);
    expect(levyLimit?.title).toBe("Property-tax levy limit");
    expect(levyLimit?.body.trim()).toBe("");
    expect(levyLimit?.facts.map((fact) => fact.label)).toEqual([
      "Not more than one-half mill unless electors approve a higher levy",
      "Temporary mill levy reduction (2026 budget)",
      "Sixty percent of revenues on pollution abatement (C.R.S. § 25-8.5-111)",
    ]);
    expect(levyLimit?.facts[0]?.value).toContain("Colorado law says");
    expect(levyLimit?.facts[0]?.value).toContain("one-half mill");
    expect(levyLimit?.facts[0]?.sources[0]?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-25.pdf#page=947",
    );
    expect(levyLimit?.facts[1]?.value).toContain("0.500");
    expect(levyLimit?.facts[1]?.value).toContain("0.450");
    expect(levyLimit?.facts[1]?.value).toContain("TABOR");
    expect(levyLimit?.facts[2]?.value).toContain("60 percent");
    expect(entry.summarySource?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-25.pdf#page=947",
    );
    expect(mills?.body).toContain("0.425");
    expect(mills?.body).toContain("TABOR");
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
      "Most notable increase",
    ]);
    expect(mills?.facts[0]?.value).toContain("0.430");
    expect(mills?.facts[0]?.value).toContain("0.450");
    expect(mills?.facts[1]?.value).toContain("0.451");
    expect(mills?.facts[1]?.value).toContain("0.478");
    expect(
      entry.openGaps.some((g) => g.id === "water-quality-temporary-mill-reduction"),
    ).toBe(true);
    expect(
      entry.openGaps.some((g) => g.id === "water-quality-fees-separate"),
    ).toBe(true);
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "water-quality-levy-limit-crs-25-8-5-111",
    ]);
  });

  it("builds Antelope Hills GID from AUTH-derived mills and municipal_gid_board", () => {
    const record = LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
      (candidate) => candidate.id === "antelope-hills-gid-authority-chain",
    )!;
    const entry = buildLevyAuthorityChainEntry(record, {
      residentCountyId: "arapahoe",
    });
    const board = entry.steps.find(
      (step) => step.id === "municipal-gid-board-crs-31-25-609",
    );
    const mills = entry.steps.find((step) => step.id === "certified-mills");

    expect(record.family).toBe("municipal_gid");
    expect(record.measures[0]?.ballotIssue).toBeUndefined();
    expect(entry.summary).toBe(
      "According to the 2024 Colorado Revised Statutes Title 31 § 31-25-609, the Town of Bennett Board of Trustees sits as the board of this municipal general improvement district.",
    );
    expect(entry.summarySource?.text).toBe(
      "According to the 2024 Colorado Revised Statutes Title 31 § 31-25-609",
    );
    expect(entry.summary.startsWith(entry.summarySource!.text)).toBe(true);
    expect(entry.summary.split(entry.summarySource!.text).length - 1).toBe(1);
    expect(entry.summary).not.toContain("(");
    expect(entry.summary).not.toContain("eligible electors");
    expect(entry.summary).not.toContain("City Council set");
    expect(board?.title).toBe("Who sits as the board?");
    expect(board?.body.trim()).toBe("");
    expect(board?.facts.map((fact) => fact.label)).toEqual([
      "Town board sits as the GID board",
    ]);
    expect(board?.facts[0]?.value).toContain("Colorado law says");
    expect(board?.facts[0]?.value).toContain("Town of Bennett Board of Trustees");
    expect(board?.facts[0]?.value).toContain("hold town office");
    expect(board?.facts[0]?.value).not.toContain("ex officio");
    expect(board?.facts[0]?.value).not.toContain("municipality");
    expect(board?.facts[0]?.sources[0]?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-31.pdf#page=373",
    );
    expect(entry.summarySource?.url).toBe(
      "https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-31.pdf#page=373",
    );
    expect(mills?.body).toBe(
      "Your bill uses one total mill rate for this district each year.",
    );
    expect(mills?.facts.map((fact) => fact.label)).toEqual([
      "Change from last year",
    ]);
    expect(mills?.facts[0]?.value).toContain("No change in mills");
    expect(mills?.facts[0]?.value).toContain("36.710");
    const whoGets = entry.steps.find((step) => step.id === "who-sets");
    expect(whoGets?.facts.map((fact) => fact.label)).toEqual([
      "Name on the county tax list",
      "Board-directed early principal (2026 budget)",
      "Stated payoff date (Town minutes)",
      "2026 Series 2006 bond principal (budgeted)",
    ]);
    expect(whoGets?.facts[1]?.sources[0]?.url).toContain(
      "/sourced-records/town-of-bennett/antelope-hills-gid/2025-01gid-adopting-2026-budget.pdf",
    );
    expect(whoGets?.facts[2]?.sources[0]?.url).toContain(
      "/sourced-records/town-of-bennett/antelope-hills-gid/2025-10-14-regular-meeting-minutes.pdf",
    );
    expect(
      entry.openGaps.some((g) => g.id === "municipal-gid-founding-ordinance-unlocated"),
    ).toBe(true);
    expect(
      entry.openGaps.some((g) => g.id === "municipal-gid-bond-debt-records-unlocated"),
    ).toBe(true);
    expect(
      entry.openGaps.find((g) => g.id === "municipal-gid-bond-debt-records-unlocated")
        ?.body,
    ).toContain("2027");
    expect(entry.steps.map((step) => step.id)).toEqual([
      "who-sets",
      "certified-mills",
      "municipal-gid-board-crs-31-25-609",
    ]);
  });

  it("trimmed summarySource.text matches built summary for link overlay", () => {
    const record = structuredClone(
      LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.find(
        (r) => r.id === "cherry-creek-5-school-authority-chain",
      )!,
    );
    const padded = `  ${record.summarySource.text}  `;
    record.summarySource.text = padded;
    const entry = buildLevyAuthorityChainEntry(record);
    const trimmed = padded.trim();
    expect(entry.summarySource?.text).toBe(trimmed);
    expect(entry.summary).toContain(trimmed);
    expect(entry.summary.indexOf(trimmed)).toBe(0);
  });

  it("exports built entries aligned with records", () => {
    expect(LEVY_AUTHORITY_CHAIN_ENTRIES.length).toBe(
      LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS.length,
    );
    for (const record of LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS) {
      const built = LEVY_AUTHORITY_CHAIN_ENTRIES.find((e) => e.id === record.id);
      expect(built).toBeDefined();
      expect(built!.steps.length).toBeGreaterThanOrEqual(3);
    }
  });
});
