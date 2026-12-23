// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  findCrossCountyAuthorityByCountyLevyCode,
  findCrossCountyAuthorityByLevyCode,
  levyLineCodeForCrossCountyAuthority,
  resolveAuthorityMillsLookup,
  resolveRegistryEntityMillsLookup,
} from "@/lib/crossCountyAuthorityRegistry";
import {
  validateCrossCountyAuthorityRegistryData,
  validateCrossCountyAuthorityRegistryFile,
} from "@/lib/crossCountyAuthorityRegistryValidate";
import { findLevyAuthorityChainEntry } from "@/lib/levyAuthorityChain";

function shippedRegistry(): Record<string, unknown> {
  const path = join(
    process.cwd(),
    "public/data/cross-county-authority-registry.json",
  );
  return JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
}

describe("crossCountyAuthorityRegistry", () => {
  it("accepts the shipped cross-county-authority-registry.json", () => {
    expect(() => validateCrossCountyAuthorityRegistryFile()).not.toThrow();
  });

  it("rejects duplicate authority ids", () => {
    const data = shippedRegistry();
    const authorities = data.authorities as Array<Record<string, unknown>>;
    authorities.push({ ...authorities[0] });
    expect(() => validateCrossCountyAuthorityRegistryData(data)).toThrow(
      /duplicate authority id/i,
    );
  });

  it("rejects registry rows missing millsReferenceCountyId", () => {
    const data = shippedRegistry();
    const authorities = data.authorities as Array<Record<string, unknown>>;
    const row = { ...authorities[0] };
    delete row.millsReferenceCountyId;
    authorities[0] = row;
    expect(() => validateCrossCountyAuthorityRegistryData(data)).toThrow(
      /millsReferenceCountyId is required/i,
    );
  });

  it("resolves SMFR by county levy line code", () => {
    const arapahoe = findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4100");
    const douglas = findCrossCountyAuthorityByCountyLevyCode("douglas", "4014");
    expect(arapahoe?.id).toBe("smfr-fire");
    expect(douglas?.id).toBe("smfr-fire");
    expect(
      levyLineCodeForCrossCountyAuthority("smfr-fire", "douglas"),
    ).toBe("4014");
  });

  it("resolves UDFCD main and South Platte levy codes", () => {
    expect(
      findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4712")?.id,
    ).toBe("udfcd-main");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("douglas", "4002")?.id,
    ).toBe("udfcd-main");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4713")?.id,
    ).toBe("udfcd-south-platte");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("douglas", "4392")?.id,
    ).toBe("udfcd-south-platte");
  });

  it("resolves South Suburban Park and Recreation District levy codes and authority-chain entry", () => {
    expect(
      findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4650")?.id,
    ).toBe("south-suburban-park-recreation");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("douglas", "4045")?.id,
    ).toBe("south-suburban-park-recreation");
    expect(
      findLevyAuthorityChainEntry("S SUBURBAN PARK & REC", {
        countyId: "arapahoe",
        levyLineCode: "4650",
      })?.id,
    ).toBe("south-suburban-park-recreation-authority-chain");
    expect(
      findLevyAuthorityChainEntry("South Suburban Park & Recreation District", {
        countyId: "douglas",
        levyLineCode: "4045",
      })?.id,
    ).toBe("south-suburban-park-recreation-authority-chain");
  });

  it("resolves Cherry Creek Basin Water Quality Authority levy codes and authority-chain entry", () => {
    expect(
      findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4131")?.id,
    ).toBe("cherry-creek-basin-water-quality");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("douglas", "4340")?.id,
    ).toBe("cherry-creek-basin-water-quality");
    expect(
      findLevyAuthorityChainEntry("CHERRY CREEK BASIN AUTH", {
        countyId: "arapahoe",
        levyLineCode: "4131",
      })?.id,
    ).toBe("cherry-creek-basin-water-quality-authority-chain");
    expect(
      findLevyAuthorityChainEntry("Cherry Creek Basin Water Quality Authority", {
        countyId: "douglas",
        levyLineCode: "4340",
      })?.id,
    ).toBe("cherry-creek-basin-water-quality-authority-chain");
  });

  it("resolves RTD levy codes and authority-chain entry", () => {
    expect(
      findCrossCountyAuthorityByCountyLevyCode("arapahoe", "4528")?.id,
    ).toBe("rtd");
    expect(
      findCrossCountyAuthorityByCountyLevyCode("douglas", "4010")?.id,
    ).toBe("rtd");
    expect(
      findLevyAuthorityChainEntry("REGIONAL TRANSPORTATION", {
        countyId: "arapahoe",
        levyLineCode: "4528",
      })?.id,
    ).toBe("regional-transportation-district-authority-chain");
    expect(
      findLevyAuthorityChainEntry("Regional Transportation District", {
        countyId: "douglas",
        levyLineCode: "4010",
      })?.id,
    ).toBe("regional-transportation-district-authority-chain");
  });

  it("uses Douglas resident county for mills lookup (no cross-county fallback)", () => {
    const target = resolveAuthorityMillsLookup("4014", "douglas");
    expect(target).toEqual({
      bundleCountyId: "douglas",
      authorityCode: "4014",
    });
  });

  it("does not fall back to Arapahoe when resident county is omitted", () => {
    expect(resolveAuthorityMillsLookup("0101")).toBeNull();
    expect(resolveAuthorityMillsLookup("0101", "")).toBeNull();
  });

  it("infers resident county from a registry stack code when county is omitted", () => {
    expect(resolveAuthorityMillsLookup("4014")).toEqual({
      bundleCountyId: "douglas",
      authorityCode: "4014",
    });
    expect(resolveAuthorityMillsLookup("4100")).toEqual({
      bundleCountyId: "arapahoe",
      authorityCode: "4100",
    });
  });

  it("maps Douglas SMFR stack code to reference entity mills for YoY", () => {
    expect(resolveRegistryEntityMillsLookup("4014", "douglas")).toEqual({
      bundleCountyId: "arapahoe",
      authorityCode: "4100",
    });
  });

  it("requires resident county for registry entity mills lookup", () => {
    expect(resolveRegistryEntityMillsLookup("4014")).toBeNull();
    expect(resolveRegistryEntityMillsLookup("4014", "")).toBeNull();
  });

  it("matches Douglas SMFR to the same authority-chain entry as Arapahoe", () => {
    const entry = findLevyAuthorityChainEntry(
      "South Metro Fire Rescue Fire Protection District",
      { countyId: "douglas", levyLineCode: "4014" },
    );
    expect(entry?.id).toBe("south-metro-fire-authority-chain");
  });

  it("still matches Arapahoe SMFR by levy line code alone", () => {
    const entry = findLevyAuthorityChainEntry("SMFR FIRE PROTECTION DISTRICT", {
      levyLineCode: "4100",
    });
    expect(entry?.id).toBe("south-metro-fire-authority-chain");
  });

  it("finds registry row by levy code when county is omitted", () => {
    expect(findCrossCountyAuthorityByLevyCode("4014")?.id).toBe("smfr-fire");
  });

  it("registry levyLineCodeByCounty aligns with cross-county match file", () => {
    const matchPath = join(
      process.cwd(),
      "tools/cross-county-authority-matches.json",
    );
    const matchFile = JSON.parse(readFileSync(matchPath, "utf8")) as {
      matches: Array<{
        taxEntityId: string;
        lgId: string;
        levyLineCodeByCounty: Record<string, string>;
      }>;
    };
    const byTe = new Map(
      matchFile.matches.map((row) => [row.taxEntityId, row]),
    );

    const registry = shippedRegistry();
    const authorities = registry.authorities as Array<{
      id: string;
      lgId?: string;
      levyLineCodeByCounty: Record<string, string>;
    }>;

    const expectedByRegistryId: Record<string, { teId: string; lgId: string }> = {
      "smfr-fire": { teId: "64108/1", lgId: "64108" },
      "udfcd-main": { teId: "64147/1", lgId: "64147" },
      "udfcd-south-platte": { teId: "64174/1", lgId: "64174" },
      rtd: { teId: "64116/1", lgId: "64116" },
      "cherry-creek-basin-water-quality": { teId: "64187/1", lgId: "64187" },
      "south-suburban-park-recreation": { teId: "64126/1", lgId: "64126" },
    };

    for (const row of authorities) {
      const expected = expectedByRegistryId[row.id];
      expect(expected, `missing test TE map for registry id ${row.id}`).toBeTruthy();
      expect(row.lgId).toBe(expected!.lgId);
      const matchRow = byTe.get(expected!.teId);
      expect(matchRow, `match file missing ${expected!.teId}`).toBeTruthy();
      expect(matchRow!.lgId).toBe(expected!.lgId);
      for (const [countyId, code] of Object.entries(row.levyLineCodeByCounty)) {
        expect(matchRow!.levyLineCodeByCounty[countyId]?.toUpperCase()).toBe(
          code.trim().toUpperCase(),
        );
      }
    }
  });
});
