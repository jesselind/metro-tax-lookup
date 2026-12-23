// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

"use client";

/**
 * Two published accounts of Arapahoe County's public 2020 cast vote record:
 * county Clerk first, then Solomon and Daugherity. Attribute each side in
 * their own terms; do not conclude.
 */

import {
  ARAPAHOE_2020_CVR_COUNTY_STATEMENT_URL,
  DAUGHERITY_ARAPAHOE_2020_CVR_REPORT_URL,
  SOLOMON_NEVADA_COURT_EXHIBITS_URL,
} from "@/lib/arapahoeCountyUrls";
import { COUNTY_EXTERNAL_LINK_CLASS } from "@/lib/toolFlowStyles";

const BODY =
  "text-base leading-relaxed text-slate-800 sm:text-lg";

const ACCOUNT_HEADING_CLASS =
  "text-sm font-extrabold uppercase tracking-wide text-slate-700 sm:text-base";

/** County Clerk account. Shared with the Gallagher Amendment glossary brief. */
export function Arapahoe2020CvrClerkAccount() {
  return (
    <>
      The{" "}
      <a
        href={ARAPAHOE_2020_CVR_COUNTY_STATEMENT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={COUNTY_EXTERNAL_LINK_CLASS}
      >
        county Clerk<span className="sr-only"> (opens in a new tab)</span>
      </a>
      {" "}
      said, &quot;There was no tampering, no fraud, and no conspiracy,&quot;
      that a staff formatting error hit only the public copy, and that
      certified results were not changed.
    </>
  );
}

/** Solomon and Daugherity accounts. Shared with the Gallagher Amendment glossary brief. */
export function Arapahoe2020CvrResearchersAccount() {
  return (
    <>
      <a
        href={SOLOMON_NEVADA_COURT_EXHIBITS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={COUNTY_EXTERNAL_LINK_CLASS}
      >
        Ed Solomon<span className="sr-only"> (opens in a new tab)</span>
      </a>, in a 2024 analysis submitted in a Nevada lawsuit (Andy Thompson v.
      Nevada Secretary of State), said Arapahoe County&apos;s publicly posted
      2020 spreadsheet showed that among ballots recorded as voting for
      Trump for president, the share that voted No on Amendment B matched
      the share among ballots recorded as voting for Biden, and that the
      match held in every consecutive stretch of 10,628 ballots listed in
      the file. He said other Colorado counties&apos; public files showed a
      large gap between those two shares on the same measure. He wrote that
      the 2020 Arapahoe results were &quot;artificially synthesized.&quot;{" "}
      <a
        href={DAUGHERITY_ARAPAHOE_2020_CVR_REPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={COUNTY_EXTERNAL_LINK_CLASS}
      >
        Walter C. Daugherity<span className="sr-only"> (opens in a new tab)</span>
      </a>, in a May 2025 report, said equal shares of No votes on Amendment B
      between ballots recorded as voting for Trump for president and ballots
      recorded as voting for Biden were &quot;statistically
      impossible.&quot; He said a 2025 replacement file &quot;altered votes
      on 354,242&quot; of 354,247 ballot records, that the two files
      &quot;cannot both be correct,&quot; and that &quot;Altering votes in
      election records is a crime.&quot;
    </>
  );
}

type Props = {
  className?: string;
  /** Optional lead before the two accounts (home section uses a Nov 2026 frame). */
  lead?: string;
};

export function Arapahoe2020CvrDisputeBothSides({
  className = "",
  lead,
}: Props) {
  return (
    <div className={className ? `${className} space-y-6` : "space-y-6"}>
      {lead ? <p className={BODY}>{lead}</p> : null}
      <div>
        <p className={ACCOUNT_HEADING_CLASS}>What the county published</p>
        <p className={`mt-2 ${BODY}`}>
          <Arapahoe2020CvrClerkAccount />
        </p>
      </div>
      <div>
        <p className={ACCOUNT_HEADING_CLASS}>What researchers published</p>
        <p className={`mt-2 ${BODY}`}>
          <Arapahoe2020CvrResearchersAccount />
        </p>
      </div>
    </div>
  );
}
