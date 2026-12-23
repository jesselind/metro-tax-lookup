// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Single source for glossary copy: brief (popovers + levy modal) + full (`/glossary` asides).
 * Popovers define county/state jargon for residents, not how this app or its data files work.
 * Methodology and pipeline detail belong on `/sources` and in the README.
 */

import type { FC } from "react";
import type { LevyModalTermId } from "@/lib/levyModalTermIds";
import {
  ARAPAHOE_2020_CVR_CLERK_STATEMENT_URL,
  ARAPAHOE_2020_CVR_COUNTY_STATEMENT_URL,
  COLORADO_2020_BLUE_BOOK_AMENDMENT_B_ANALYSIS_URL,
  COLORADO_DLG_55_PROPERTY_TAX_REVENUE_LIMIT_URL,
  DAUGHERITY_ARAPAHOE_2020_CVR_REPORT_URL,
  SOLOMON_NEVADA_COURT_EXHIBITS_URL,
  COLORADO_DOR_TABOR_URL,
  COLORADO_DPT_ASSESSED_VALUE_SECTION_URL,
  COLORADO_LEG_HB24B_1001_URL,
  COLORADO_LEG_TABOR_URL,
  COLORADO_SOS_2020_AMENDMENT_B_RESULTS_URL,
} from "@/lib/arapahoeCountyUrls";
import type { PropertyTaxEstimateMode } from "@/lib/propertyTaxEstimate";
import {
  COUNTY_EXTERNAL_LINK_CLASS,
  TERM_LINK_CLASS,
} from "@/lib/toolFlowStyles";
import {
  debtFreeSchoolsMillLevyExamplesFromRecords,
  type DebtFreeSchoolsMillLevyExample,
} from "@/content/debtFreeSchoolsMillLevy";
import { millLevyAssessedExampleText } from "@/content/millLevySummaryCopy";
import { LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS } from "@/lib/levyAuthorityChain";
import { AmendmentBForAgainstBar } from "@/components/AmendmentBForAgainstBar";
import {
  Arapahoe2020CvrClerkAccount,
  Arapahoe2020CvrResearchersAccount,
} from "@/components/Arapahoe2020CvrDisputeBothSides";
import { BondTaxDollarBars } from "@/components/BondTaxDollarBars";
import { TaborSupportOpposeBar } from "@/components/TaborSupportOpposeBar";
import { GlossaryTermPopover } from "@/components/GlossaryTermPopover";

const BRIEF_P =
  "text-base leading-relaxed text-slate-800 sm:text-lg";
const FULL_P =
  "mt-3 text-base leading-relaxed text-slate-700 sm:text-lg";

export function TermLevyBriefBody() {
  return (
    <p className={BRIEF_P}>
      A <strong className="font-semibold text-slate-900">mill levy</strong>
      {" "}
      is the tax rate for one district on your bill (school, county, fire, and so on). One mill is
      $1 of tax for every $1,000 of your assessed value.
    </p>
  );
}

/**
 * Home teaching bar (total rate): everyone on the bill, not one district line.
 * Do not reuse {@link TermLevyBriefBody} there — that brief is one-district.
 */
export function TermMillLevyTotalBriefBody() {
  return (
    <p className={BRIEF_P}>
      Your{" "}
      <strong className="font-semibold text-slate-900">mill levy</strong>
      {" "}
      total is everyone on your tax bill, added up: school, county, city, fire, metro districts, and
      others. Each sets its own rate. Those rates become one number. One mill is $1 of tax for every
      $1,000 of assessed value.
    </p>
  );
}

export function TermLevyPropertyExampleBody({
  mills,
  assessed,
}: {
  mills: number;
  assessed: number;
}) {
  const text = millLevyAssessedExampleText(mills, assessed);
  if (text == null) return null;
  return <p className={BRIEF_P}>{text}</p>;
}

export function TermPinBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">PIN</strong>
      {" "}
      (property identification number) is the county&apos;s ID for your property, usually nine
      digits. Think of it as the county&apos;s account number for that place.
    </p>
  );
}

export function TermTagBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">TAG</strong>
      {" "}
      (tax authority group) is the county&apos;s nickname for a shared tax package: many homes pay
      the same set of districts. The TAG ID is that package&apos;s number. It is not your PIN.
    </p>
  );
}

export function TermMillsBriefBody() {
  return <TermLevyBriefBody />;
}

export function TermMillLevyFullBody() {
  return (
    <>
      <p className={FULL_P}>
        Your property tax bill is a stack of rows from many districts (schools, county, city, fire,
        metro districts, and others). Each row is a{" "}
        <dfn className="font-semibold not-italic text-slate-900">levy</dfn>
        {": "}
        that district&apos;s tax rate for the year, usually written in{" "}
        <strong className="font-semibold text-slate-900">mills</strong>.
      </p>
      <p className={FULL_P}>
        One mill is $1 of tax per $1,000 of assessed value for that row. The{" "}
        <strong className="font-semibold text-slate-900">mill levy</strong>
        {" "}
        total is every district that taxes your place, added together.
      </p>
    </>
  );
}

export function TermMillsFullBody() {
  return <TermMillLevyFullBody />;
}

export function TermLevyFullBody() {
  return <TermMillLevyFullBody />;
}

export function TermSpecialDistrictsBriefBody() {
  return (
    <p className={BRIEF_P}>
      A{" "}
      <strong className="font-semibold text-slate-900">special district</strong>
      {" "}
      is a small local government with one main job: fire, library, water, parks, and the like.
      It can put a tax on homes inside its area. It is not the county and not the city, even when
      the maps overlap.
    </p>
  );
}

export function TermSpecialDistrictsFullBody() {
  return (
    <>
      <p className={FULL_P}>
        In Colorado, a{" "}
        <dfn className="font-semibold not-italic text-slate-900">special district</dfn>
        {" "}
        is a local government built for a focused service (libraries, fire protection, recreation,
        and others). It often has its own tax line on your bill for homes inside its boundaries. It
        is not the county or the city, though the maps can overlap. State law for these districts is
        mostly in{" "}
        <a
          href="https://leg.colorado.gov/sites/default/files/images/olls/crs2024-title-32.pdf"
          className={COUNTY_EXTERNAL_LINK_CLASS}
          target="_blank"
          rel="noopener noreferrer"
        >
          Colorado Revised Statutes, Title 32
        </a>.
      </p>
      <p className={FULL_P}>
        The name on your bill may not say &quot;special district.&quot; A fire, library, metro, or
        water-and-sanitation district is still usually this kind of government.
      </p>
    </>
  );
}

export function TermLgIdBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">LG ID</strong>
      {" "}
      (local government ID) is Colorado&apos;s filing number for a district or local government, so
      the state can tell one agency from another on tax lists.
    </p>
  );
}

export function TermLgIdFullBody() {
  return (
    <p className={FULL_P}>
      Colorado&apos;s filing number for a local government or taxing district. You may see the same
      number on the county levy table and in state property-tax listings (Colorado Department of
      Local Affairs, often shortened to DOLA).
    </p>
  );
}

export function TermTaxEntityBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Tax entity</strong>
      {" "}
      is the state&apos;s ID for the district on that tax row: Colorado&apos;s label for who is
      charging this part of the bill (used in DOLA, the Colorado Department of Local Affairs,
      property-tax listings).
    </p>
  );
}

export function TermTaxEntityFullBody() {
  return (
    <p className={FULL_P}>
      The state&apos;s ID for the district on a tax row. DOLA (Colorado Department of Local Affairs)
      uses it so each taxing body can be told apart in its listings.
    </p>
  );
}

export function TermGeneralOperatingBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">General operating</strong>
      {" "}
      is the day-to-day money for the district: things like upkeep, staff, and
      regular services. It is not the part that pays back borrowed money.
    </p>
  );
}

export function TermEligibleElectorsBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Eligible electors</strong>
      {" "}
      are the people who met the legal rules to vote in that district election.
      In a new metro district that group can be small: people who own property
      inside the district, plus registered voters who live there. Early on, it
      may not include most of the people living there today.
    </p>
  );
}

export function TermAggregateDebtBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Aggregate debt</strong>
      {" "}
      is the combined borrowing ceiling for the districts named in the service
      plan. It is one shared cap, not a separate max for each district alone.
    </p>
  );
}

export function TermOmDeficitBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">O&amp;M deficit</strong>
      {" "}
      means a shortfall in day-to-day running costs. State law calls that an
      annual deficit in operation and maintenance expenses, such as keeping
      buses and trains running and facilities in repair. It is not money for a
      new rail line or other big capital project.
    </p>
  );
}

export function TermBondsBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">Bonds</strong>
        {" "}
        are loans. The government borrows money now for a big project (such as a
        building), then uses tax money over many years to pay that loan back.
        That is not free money for the project.
      </p>
      <p className={BRIEF_P}>
        Tax dollars on a bond do two jobs. Some pay for the project. Some pay
        interest and related costs to the banks or investors who loaned the
        money. Over time, taxpayers usually repay more than the amount
        borrowed, much like a home loan costs more than the purchase price.
      </p>
      <BondTaxDollarBars />
      <p className={BRIEF_P}>
        A yes vote usually sets two upper limits: how much the district may
        borrow, and how much tax may go each year to pay it back. It does not
        lock in one fixed bond tax on today&apos;s bill. The district may borrow
        in pieces over several years. The bond part of the tax can go up when
        new loans are sold, and down as old loans are paid off.
      </p>
    </div>
  );
}

/** Full `/glossary` aside; same takeaways as {@link TermBondsBriefBody}. */
export function TermBondsFullBody() {
  return (
    <>
      <p className={FULL_P}>
        <dfn className="font-semibold not-italic text-slate-900">Bonds</dfn>
        {" "}
        are loans. A local government borrows money now for a big project such
        as a school or fire station, then uses tax money over many years to pay
        that loan back. Borrowing is not free money for the project.
      </p>
      <p className={FULL_P}>
        Tax dollars on a bond do two jobs. Some pay for the project itself. Some
        pay interest and related costs to the banks or investors who loaned the
        money. Over time, taxpayers usually repay more than the amount borrowed,
        much like a home loan costs more than the purchase price. That financing
        cost is normal. It still matters on the ballot: wording often highlights
        the project and the amount borrowed, while the higher total repayment
        cost (principal plus interest) is easier to miss.
      </p>
      <BondTaxDollarBars className="mt-3" />
      <p className={FULL_P}>
        A yes vote usually sets two upper limits: how much the district may
        borrow, and how much tax may go each year to pay it back. It does not
        lock in one fixed bond tax on today&apos;s bill. The district may borrow
        in pieces over several years. The bond part of the tax can go up when
        new loans are sold, and down as old loans are paid off.
      </p>
    </>
  );
}

/**
 * Ballot notice fact labels: bond principal (amount borrowed) vs total
 * repayment cost (principal + interest and other costs, often a maximum).
 */
export function TermBondRepaymentBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Bond repayment</strong>
      {" "}
      is what it costs to pay the loan back over time. The county Clerk&apos;s
      election notice often shows two ceilings:{" "}
      <strong className="font-semibold text-slate-900">bond principal</strong>
      {" "}
      (how much may be borrowed) and a higher{" "}
      <strong className="font-semibold text-slate-900">
        total bond repayment cost
      </strong>
      {" "}
      (principal plus interest and related costs, usually a maximum). Those are
      district- or city-wide caps, not a dollar amount for one property.
    </p>
  );
}

/**
 * Popover brief for debt-free schools mill levy.
 * Shared statute takeaway; district ballot/budget facts come from
 * {@link DebtFreeSchoolsMillLevyExample} (authority-chain `termBriefExamples`).
 */
export function TermDebtFreeSchoolsMillLevyBriefBody({
  example,
}: {
  example?: DebtFreeSchoolsMillLevyExample;
}) {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">
          Debt-free schools mill levy
        </strong>
        {" "}
        is school-finance wording for a property-tax mill levy under Colorado
        law (C.R.S. 22-54-108.7). The levy raises cash for capital
        construction, technology, and maintenance so the district does not
        need new bonds for those costs. It is not itself a bond. A district
        can still have separate bond debt from other elections.
      </p>
      {example ? (
        <>
          <p className={BRIEF_P}>
            {example.districtName} uses that wording for Ballot Issue{" "}
            {example.ballotIssue} ({example.electionMonthYear}).
          </p>
          <p className={BRIEF_P}>
            <a
              href={example.budgetSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className={COUNTY_EXTERNAL_LINK_CLASS}
            >
              {example.budgetSource.text}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </>
      ) : null}
    </div>
  );
}

/**
 * Full `/glossary` aside. District list comes from authority-chain
 * `termBriefExamples` so a new school entry updates this without TSX edits.
 */
export function TermDebtFreeSchoolsMillLevyFullBody() {
  const examples = debtFreeSchoolsMillLevyExamplesFromRecords(
    LEVY_AUTHORITY_CHAIN_ENTRY_RECORDS,
  );
  const spanishSampleExamples = examples.filter(
    (e) => e.usesSpanishSampleAiEnglish,
  );

  return (
    <>
      <p className={FULL_P}>
        <dfn className="font-semibold not-italic text-slate-900">
          Debt-free schools mill levy
        </dfn>
        {" "}
        is school-finance wording for a property-tax mill levy under Colorado
        law (C.R.S. 22-54-108.7). Districts use it to put voter-approved tax
        cash toward capital construction, technology, and maintenance so those
        costs do not need new bonds. That is why materials call it
        &quot;debt-free.&quot; It does not mean your tax bill has no school
        debt: the same district can still have separate bond debt from other
        elections.
      </p>
      <p className={FULL_P}>
        The Colorado General Assembly&apos;s
        {" "}
        <a
          href="https://leg.colorado.gov/bills/hb16-1354"
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Debt-free Schools Act (HB16-1354)<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}
        created this kind of mill levy.
        {examples.length > 0 ? (
          <>
            {" "}
            <strong className="font-semibold text-slate-900">
              Who authorized this?
            </strong>
            {" "}
            trails that use the phrase today:
          </>
        ) : null}
      </p>
      {examples.length > 0 ? (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 sm:text-lg">
          {examples.map((example) => (
            <li key={`${example.districtName}-${example.ballotIssue}`}>
              {example.districtName}
              {" "}
              (Ballot Issue {example.ballotIssue}, {example.electionMonthYear}).
              {" "}
              <a
                href={example.budgetSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className={COUNTY_EXTERNAL_LINK_CLASS}
              >
                {example.budgetSource.text}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {spanishSampleExamples.length > 0 ? (
        <p className={FULL_P}>
          English wording shown for
          {" "}
          {spanishSampleExamples
            .map(
              (e) =>
                `${e.districtName} Ballot Issue ${e.ballotIssue}`,
            )
            .join("; ")}
          {" "}
          in
          {" "}
          <strong className="font-semibold text-slate-900">
            Who authorized this?
          </strong>
          {" "}
          is an AI translation of a county Spanish sample ballot when that is
          the only official ballot wording we can link among published county
          files. It is not the legal English ballot text. Research details are
          under
          {" "}
          <a
            href="/sources#authority-chain-unlocated-sources"
            className={TERM_LINK_CLASS}
          >
            Official documents we could not find
          </a>
          {" "}
          on the Sources page.
        </p>
      ) : null}
    </>
  );
}

/**
 * De-Brucing (Colorado nickname for a TABOR revenue-retention vote).
 * Brief for authority-chain; full aside on `/glossary`.
 */
export function TermDeBrucingBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">De-Brucing</strong>
        {" "}
        is a nickname Coloradans use for a voter measure that lets a local
        government keep and spend tax money above{" "}
        <strong className="font-semibold text-slate-900">TABOR</strong>
        {" "}
        revenue limits. The name comes from Douglas Bruce, who helped pass
        TABOR. It is not the same as raising the maximum mill rate on your bill.
        A higher rate cap still needs its own voter approval.
      </p>
    </div>
  );
}

export function TermDeBrucingFullBody() {
  return (
    <>
      <p className={FULL_P}>
        <dfn className="font-semibold not-italic text-slate-900">De-Brucing</dfn>
        {" "}
        is a nickname for a ballot measure that lets a Colorado local government
        keep and spend revenue that{" "}
        <strong className="font-semibold text-slate-900">TABOR</strong>
        {" "}
        (the Taxpayer&apos;s Bill of Rights) would otherwise limit. People use
        the name because Douglas Bruce helped write and pass TABOR. Hearing
        &quot;de-Bruce&quot; in the news usually means this kind of revenue vote,
        not a brand-new tax by itself.
      </p>
      <p className={FULL_P}>
        On a property-tax bill, a de-Brucing measure lets the government keep
        revenue that TABOR would otherwise require returning to taxpayers. The
        government may then end a temporary tax credit that had lowered the mill
        rate on your bill so it stayed under the old keep-limit. What you pay on
        that bill line can rise even when the ballot said there was no new tax
        and no higher maximum mill rate. Raising the legal rate cap is a separate
        voter decision.
      </p>
      <p className={FULL_P}>
        Official TABOR explainers:{" "}
        <a
          href={COLORADO_DOR_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado Department of Revenue (TABOR)<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}
        and the{" "}
        <a
          href={COLORADO_LEG_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado General Assembly TABOR page<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>
    </>
  );
}

/**
 * Colorado Taxpayer's Bill of Rights (TABOR). Brief for authority-chain and
 * other flows; full aside on `/glossary`. Official state links in both.
 */
export function TermTaborBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">TABOR</strong>
        {" "}
        (Taxpayer&apos;s Bill of Rights) is a Colorado constitution rule. It
        caps how much tax money many state and local governments may keep.
      </p>
      <TaborSupportOpposeBar className="mt-2" />
      <p className={BRIEF_P}>
        Without voter permission to keep more, money collected above that limit
        must go back to taxpayers. TABOR also usually requires voter approval for
        new taxes or higher tax rates.
      </p>
      <p className={BRIEF_P}>
        Official explainers:{" "}
        <a
          href={COLORADO_DOR_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado Department of Revenue (TABOR)<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}
        and{" "}
        <a
          href={COLORADO_LEG_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado General Assembly (TABOR)<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>
    </div>
  );
}

/** Budget year the ballot-notice dollar figures apply to. */
export function TermFiscalYearBriefBody() {
  return (
    <p className={BRIEF_P}>
      A{" "}
      <strong className="font-semibold text-slate-900">fiscal year</strong>
      {" "}
      is the budget year those dollar figures apply to. When this panel says
      &quot;first full fiscal year,&quot; the proposed tax increase is the
      authority&apos;s estimate for that first full year after the measure would
      take effect. The county Clerk&apos;s election notice (the TABOR Notice PDF
      linked under Official source) sometimes labels that year as a range (for
      example 2026–2027) and sometimes as a single year (for example 2026).
    </p>
  );
}

/** Legal ceiling named in ballot text (e.g. a C.R.S. school finance cap). */
export function TermStatuteLimitBriefBody() {
  return (
    <p className={BRIEF_P}>
      A{" "}
      <strong className="font-semibold text-slate-900">statute limit</strong>
      {" "}
      is a ceiling written into Colorado law (a statute). The ballot may ask for
      tax amounts up to that legal maximum.
    </p>
  );
}

/**
 * Statutory property tax revenue growth caps (5.25% vs 5.5%), not TABOR.
 * Brief for ballot-proposal Notice copy.
 */
export function TermPropertyTaxRevenueLimitBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        A{" "}
        <strong className="font-semibold text-slate-900">
          property tax revenue limit
        </strong>
        {" "}
        is a Colorado law that caps how much a local government&apos;s total
        property-tax collections may grow from one year to the next. Local
        government here means a fire district, a metro district, and so on. It
        is not{" "}
        <strong className="font-semibold text-slate-900">TABOR</strong>
        {". "}
        The percent on the ballot is not how much your own tax bill goes up.
      </p>
      <p className={BRIEF_P}>
        Why two numbers? Colorado wrote this kind of ceiling more than once. An
        older law uses{" "}
        <strong className="font-semibold text-slate-900">5.5%</strong>
        {". "}
        A 2024 law uses{" "}
        <strong className="font-semibold text-slate-900">5.25%</strong>
        {". "}
        The ballot names which ceiling that question would remove. If voters say
        yes, the district no longer has to stay under that ceiling.
      </p>
      <p className={BRIEF_P}>
        Official sources:{" "}
        <a
          href={COLORADO_DLG_55_PROPERTY_TAX_REVENUE_LIMIT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          state page about the 5.5% limit<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", and the "}
        <a
          href={COLORADO_LEG_HB24B_1001_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          2024 state law that set the 5.25% limit<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>
    </div>
  );
}

/**
 * Gallagher Amendment (1982) and November 2020 Amendment B. Brief for
 * authority-chain and other flows; full aside on `/glossary`. Certified
 * totals sit next to the post-election Arapahoe 2020 CVR dispute. Do not
 * conclude the canvass or the statistical critique. Do not conclude whether
 * a later local mill-adjustment vote still explains this year's mill.
 */
/** Popover brief for the "above 11 sigma, about 1 in 10^28" claim. */
export function TermSigmaBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        A{" "}
        <strong className="font-semibold text-slate-900">sigma</strong>{" "}
        (short for standard deviation) is a unit for how far a result sits
        from what chance alone would usually produce. &quot;Above 11 sigma&quot;{" "}
        is Ed Solomon&apos;s way of saying he thinks that match is far beyond
        chance.
      </p>
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">10^28</strong>{" "}
        means 1 followed by 28 zeros, or{" "}
        10,<wbr />000,<wbr />000,<wbr />000,<wbr />000,<wbr />000,<wbr />000,<wbr />000,<wbr />000,<wbr />000. Solomon is saying that if
        chance alone decided this, you would expect to see that match only
        about once in that many tries.
      </p>
    </div>
  );
}

export function TermGallagherAmendmentBriefBody() {
  return (
    <div className="space-y-2">
      <p className={BRIEF_P}>
        The{" "}
        <strong className="font-semibold text-slate-900">
          Gallagher Amendment
        </strong>
        {" "}
        was a 1982 Colorado Constitution rule. It kept the statewide share of
        taxable property value from homes versus businesses and other property
        in a fixed ratio. When home values grew faster, the residential
        {" "}
        <strong className="font-semibold text-slate-900">assessment rate</strong>
        {" "}
        (the percent of a home&apos;s value that is taxed) had to drop so that
        home share stayed the same.
      </p>
      <p className={BRIEF_P}>
        In November 2020, statewide{" "}
        <strong className="font-semibold text-slate-900">Amendment B</strong>
        {" "}
        asked voters to repeal those Gallagher Amendment rules from the
        constitution. The Secretary of State certified the measure as passed.
      </p>
      <AmendmentBForAgainstBar className="mt-2" />
      <p className={BRIEF_P}>
        Statewide certified totals are on the{" "}
        <a
          href={COLORADO_SOS_2020_AMENDMENT_B_RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado Secretary of State results page<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {". "}
        After the election, people published two different accounts of Arapahoe
        County&apos;s public 2020 cast vote record.{" "}
        <Arapahoe2020CvrResearchersAccount /> <Arapahoe2020CvrClerkAccount />
      </p>
    </div>
  );
}

export function TermGallagherAmendmentFullBody() {
  return (
    <>
      <p className={FULL_P}>
        <dfn className="font-semibold not-italic text-slate-900">
          Gallagher Amendment
        </dfn>
        {" "}
        is the common name for a 1982 Colorado Constitution rule. The official
        2020 Blue Book said it required residential and nonresidential property
        to make up constant portions of total statewide taxable property. As
        home values grew faster than other property, the residential
        {" "}
        <strong className="font-semibold text-slate-900">assessment rate</strong>
        {" "}
        (the percent of a home&apos;s value that is taxed) had to fall to keep
        that ratio.
      </p>
      <p className={FULL_P}>
        In November 2020, statewide{" "}
        <strong className="font-semibold text-slate-900">Amendment B</strong>
        {" "}
        asked voters to repeal those Gallagher Amendment rules from the
        constitution. The official Blue Book said a Yes vote repeals those
        rules, and a No vote leaves them in place. The Secretary of State
        certified Amendment B as passed: Yes 1,740,395 (57.52%), No 1,285,136
        (42.48%).
      </p>
      <AmendmentBForAgainstBar />
      <p className={FULL_P}>
        After the election, Arapahoe County&apos;s publicly posted 2020{" "}
        <strong className="font-semibold text-slate-900">
          cast vote record (CVR)
        </strong>
        {" "}
        (a spreadsheet of how each ballot was recorded, without voter names)
        became a public argument. The accounts below are what each side wrote.
      </p>
      <p className={FULL_P}>
        Ed Solomon, in a 2024 analysis submitted in a Nevada lawsuit (Andy
        Thompson v. Nevada Secretary of State), said that public file showed
        that among ballots recorded as voting for Trump for president, the
        share that voted No on Amendment B matched the share among ballots
        recorded as voting for Biden, and he said that match held in every
        block of 10,628 consecutive ballots listed in the spreadsheet. He said
        other Colorado counties showed a large gap between those two shares on
        the same measure. He
        reported a simulation far beyond chance (<GlossaryTermPopover
          termId="term-sigma"
          textTrigger="above 11 sigma, about 1 in 10^28"
          textTriggerId="term-gallagher-amendment-sigma"
        />) and wrote that the 2020 Arapahoe results were &quot;artificially
        synthesized&quot; and that this was &quot;sufficient to assert mass
        algorithmic election fraud.&quot;
      </p>
      <p className={FULL_P}>
        A May 2025 report edited by computer scientist Walter C. Daugherity
        (Texas A&amp;M University, Senior Lecturer Emeritus) said the original
        public file&apos;s equal shares of No votes on Amendment B between
        ballots recorded as voting for Trump for president and ballots recorded
        as voting for Biden were &quot;statistically impossible.&quot; The report
        said a 2025 replacement file &quot;altered votes on 354,242&quot; of
        354,247 ballot records, that the two files
        &quot;cannot both be correct,&quot; that hiding a column is redaction and
        rewriting votes is not, and that &quot;Altering votes in election
        records is a crime.&quot;
      </p>
      <p className={FULL_P}>
        Arapahoe County&apos;s Clerk said that in October 2024 a Yale University
        professor reported errors in that public file that likely occurred
        during redaction. The county&apos;s statement said, &quot;There was no
        tampering, no fraud, and no conspiracy.&quot; It said a CVR is created
        after votes are counted, audited, and certified, so it cannot change
        certified results; that redaction is required by law to protect voter
        anonymity; that a staff formatting error misaligned rows in the public
        copy only, not in the official CVR used for audit and certification; and
        that it posted a corrected public file in 2025. The county says the
        official CVR was not altered and the certified 2020 results remain
        &quot;accurate, intact, and certified.&quot;
      </p>
      <p className={FULL_P}>
        The Blue Book also said that after a repeal, the legislature may still
        lower assessment rates, and that raising them would need a vote of the
        people. A later local vote that asked to adjust mills for Gallagher
        assessment-rate cuts is a separate question from Amendment B. Official
        records do not, by themselves, say which of those actions accounts for
        this year&apos;s mill rate.
      </p>
      <p className={FULL_P}>
        Sources:{" "}
        <a
          href={COLORADO_2020_BLUE_BOOK_AMENDMENT_B_ANALYSIS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          2020 Blue Book analysis of Amendment B<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", "}
        <a
          href={COLORADO_SOS_2020_AMENDMENT_B_RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Secretary of State 2020 Amendment B results<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", "}
        <a
          href={SOLOMON_NEVADA_COURT_EXHIBITS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Nevada case exhibits (Ed Solomon), including 2024 Arapahoe CVR summary<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", "}
        <a
          href={DAUGHERITY_ARAPAHOE_2020_CVR_REPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          May 2025 report on Arapahoe County 2020 CVRs<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", "}
        <a
          href={ARAPAHOE_2020_CVR_CLERK_STATEMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Clerk statement on the 2020 public CVR<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {", and "}
        <a
          href={ARAPAHOE_2020_CVR_COUNTY_STATEMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          county statement on the 2020 public CVR<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>
    </>
  );
}

export function TermTaborFullBody() {
  return (
    <>
      <p className={FULL_P}>
        <dfn className="font-semibold not-italic text-slate-900">TABOR</dfn>
        {" "}
        stands for the Taxpayer&apos;s Bill of Rights. Colorado voters added it
        to the state constitution in 1992 (Article X, Section 20). It caps how
        much tax money many state and local governments may keep.
      </p>
      <TaborSupportOpposeBar />
      <p className={FULL_P}>
        Without voter permission to keep more, money collected above that limit
        must go back to taxpayers. TABOR also usually requires voter approval
        before a government adopts a new tax or raises a tax rate.
      </p>
      <p className={FULL_P}>
        On a property-tax bill, some local governments stay under the keep-limit
        with a temporary tax credit that lowers the mill rate shown on the bill.
        That means they collect less up front. It is not the same as refunding
        money already collected over the limit. Voters can approve a measure that
        lets the government keep and spend more without raising the maximum mill
        rate. Coloradans often call that kind of vote{" "}
        <strong className="font-semibold text-slate-900">de-Brucing</strong>
        {". "}
        That is different from raising the legal mill-rate cap itself.
      </p>
      <p className={FULL_P}>
        Official state explainers:{" "}
        <a
          href={COLORADO_DOR_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado Department of Revenue (TABOR)<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}
        and the{" "}
        <a
          href={COLORADO_LEG_TABOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={COUNTY_EXTERNAL_LINK_CLASS}
        >
          Colorado General Assembly TABOR page<span className="sr-only"> (opens in a new tab)</span>
        </a>.
      </p>
    </>
  );
}

export function TermContractualObligationBriefBody() {
  return (
    <p className={BRIEF_P}>
      A{" "}
      <strong className="font-semibold text-slate-900">contractual obligation</strong>
      {" "}
      is money the district owes under a contract, often for shared costs or
      financing. It sits next to bonds as a debt-style payment, not day-to-day
      operating costs.
    </p>
  );
}

/** Home parcel summary / property details popovers. */
export function TermPropertyClassificationBriefBody() {
  return (
    <p className={BRIEF_P}>
      The county&apos;s short label for what kind of property this is for tax
      purposes, not city zoning. Records often say{" "}
      <strong className="font-semibold text-slate-900">Improvement</strong>
      {" "}
      (there is a building) even when your notice says{" "}
      <strong className="font-semibold text-slate-900">Residential</strong>
      {". "}
      Same home, different words. When the county says{" "}
      <strong className="font-semibold text-slate-900">Personal</strong>
      {", "}
      that means business personal property (equipment and similar), not a
      house-and-land parcel.
    </p>
  );
}

export function TermOwnerListBriefBody() {
  return (
    <p className={BRIEF_P}>
      Whose name the county shows as owner on the public record. Handy for checking you found the
      right place. It does not, by itself, prove who lives there or who owns the deed.
    </p>
  );
}

export function TermActualValueBriefBody() {
  return (
    <p className={BRIEF_P}>
      What the county says your property is worth for taxes: the full amount before the state
      applies an assessment rate (a percentage that shrinks the number used for billing). Close to
      &quot;what it might sell for,&quot; but not a sale price or bank appraisal. The county often
      calls this{" "}
      <strong className="font-semibold text-slate-900">Appraised</strong>.
    </p>
  );
}

export function TermAssessedValueBriefBody() {
  return (
    <p className={BRIEF_P}>
      The smaller number your tax bill is actually based on. Colorado takes the county&apos;s full
      (actual / appraised) value and applies an assessment rate (a state percentage). Districts
      charge their mill levies against this smaller number. Most homes now have two assessed
      figures: one for schools and one for other local governments. Rates and examples:{" "}
      <a
        href={COLORADO_DPT_ASSESSED_VALUE_SECTION_URL}
        className={COUNTY_EXTERNAL_LINK_CLASS}
        target="_blank"
        rel="noopener noreferrer"
      >
        DPT (Colorado&apos;s Division of Property Taxation): Assessed Value<span className="sr-only"> (opens in a new tab)</span>
      </a>.
    </p>
  );
}

export function TermCompsBriefBody() {
  return (
    <p className={BRIEF_P}>
      Nearby properties the county thinks are like yours, used when it estimates
      value. People often call them{" "}
      <strong className="font-semibold text-slate-900">comps</strong>
      {" "}
      (short for comparables). A{" "}
      <strong className="font-semibold text-slate-900">comps grid</strong>
      {" "}
      is a side-by-side table: your property in one column and those comps in
      the others, so attributes and sale prices line up for comparison.
    </p>
  );
}

export function TermNoticeOfValuationBriefBody() {
  return (
    <p className={BRIEF_P}>
      The county&apos;s letter (as a PDF) saying what it thinks your business
      equipment and other personal property are worth for tax purposes. It can
      also show how that value changed from last year and when you may appeal.
      Not a list of comparable sales.
    </p>
  );
}

export function TermAinBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">AIN</strong>
      {" "}
      (Assessor Identification Number) is Arapahoe&apos;s written form of your property ID, often
      with dashes. Same place as the{" "}
      <strong className="font-semibold text-slate-900">PIN</strong>, just written differently.
    </p>
  );
}

export function TermSitusAddressBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Situs</strong>
      {" "}
      means the address of the land itself (where the property sits). That can differ from where
      the owner gets mail.
    </p>
  );
}

export function TermPhotoSketchBriefBody() {
  return (
    <p className={BRIEF_P}>
      On the county&apos;s property page you may see an aerial photo and a simple drawing of the
      building.
    </p>
  );
}

export function TermLegalDescriptionBriefBody() {
  return (
    <p className={BRIEF_P}>
      The old-fashioned written description of the land (lot, block, subdivision name, and similar)
      used in deeds. Useful when a street address is not enough to be sure you have the right place.
    </p>
  );
}

/** Building or land share of appraised (actual) value; used for value-table column headers. */
export function TermParcelValueBuildingBriefBody() {
  return (
    <p className={BRIEF_P}>
      The part of the value that is the house and other buildings, not the bare land. The county
      often calls buildings{" "}
      <strong className="font-semibold text-slate-900">improvements</strong>.
    </p>
  );
}

/** Land share of appraised or assessed value; used for value-table column headers. */
export function TermParcelValueLandBriefBody() {
  return (
    <p className={BRIEF_P}>
      The part of the value that is the ground itself, separate from the house and other buildings.
    </p>
  );
}

/** Building or land share of assessed value when county splits are available. */
export function TermAssessedValueSplitBriefBody() {
  return (
    <p className={BRIEF_P}>
      How much of the taxable (assessed) value is buildings versus land, after the state percentage
      is applied.
    </p>
  );
}

export function TermParcelRecordBriefBody() {
  return (
    <p className={BRIEF_P}>
      Same as the county&apos;s{" "}
      <strong className="font-semibold text-slate-900">Parcel data</strong>
      {" "}
      page for one property: owners, values, and related details on the assessor site.
    </p>
  );
}

export function TermSitusCityBriefBody() {
  return (
    <p className={BRIEF_P}>
      The city listed for where the property sits on the ground, not always the same as the city
      on the owner&apos;s mailing address.
    </p>
  );
}

export function TermOwnershipTypeBriefBody() {
  return (
    <p className={BRIEF_P}>
      How the county describes the ownership, for example one person (<strong className="font-semibold text-slate-900">individual</strong>) or two people sharing ownership (<strong className="font-semibold text-slate-900">joint tenancy</strong>). For legal certainty, trust the county record and recorded deeds.
    </p>
  );
}

export function TermParcelSaleBriefBody() {
  return (
    <p className={BRIEF_P}>
      Past sales the county has on file for this property: date, price, and where the deed was
      recorded, when they have that information.
    </p>
  );
}

export function TermParcelBookPageBriefBody() {
  return (
    <p className={BRIEF_P}>
      <strong className="font-semibold text-slate-900">Book</strong>
      {" "}
      and{" "}
      <strong className="font-semibold text-slate-900">page</strong>
      {" "}
      are the filing location at the Clerk and Recorder, like a volume and page in an old bound
      book of deeds. Some older filings no longer open in the online search.
    </p>
  );
}

export function TermParcelSaleGrantorBriefBody() {
  return (
    <p className={BRIEF_P}>
      The party who transferred the property in this deed, as the county recorded it. On a typical
      home sale, this is often the seller.
    </p>
  );
}

export function TermParcelSaleGranteeBriefBody() {
  return (
    <p className={BRIEF_P}>
      The party who received the property in this deed, as the county recorded it. On a typical
      home sale, this is often the buyer.
    </p>
  );
}

export function TermParcelPermitBriefBody() {
  return (
    <p className={BRIEF_P}>
      Building permits the county has on file for this property: work that needed a permit, with
      dates and amounts when listed.
    </p>
  );
}

export function TermLandUseBriefBody() {
  return (
    <p className={BRIEF_P}>
      The county&apos;s everyday label for how the property is used (for example Traditional for a
      typical house). Not the same as city zoning.
    </p>
  );
}

export function TermStateUseBriefBody() {
  return (
    <p className={BRIEF_P}>
      How Colorado groups the property for tax rules: a short code and a plain name (for example
      Single Family Residential). Not city zoning. Not the same as the county&apos;s Land use
      wording.
    </p>
  );
}

export function TermSubdivisionBriefBody() {
  return (
    <p className={BRIEF_P}>
      The neighborhood development name on the county record (for example a named subdivision),
      when they list one. The code is just the county&apos;s shorthand for that name.
    </p>
  );
}

export function TermTaxRollBriefBody() {
  return (
    <p className={BRIEF_P}>
      Which tax roll the account sits on. Most homes and buildings are{" "}
      <strong className="font-semibold text-slate-900">Real</strong>
      .{" "}
      <strong className="font-semibold text-slate-900">Personal</strong>
      {" "}
      means business personal property (equipment and similar), taxed on a
      separate account from the land and buildings at the same address.
    </p>
  );
}

export function TermAccountTypeBriefBody() {
  return (
    <p className={BRIEF_P}>
      The Switch account type control identifies the account currently shown on
      your bill: the land and buildings (real property), or business equipment
      taxed separately at the same address (business personal property). It
      appears only when this address has both kinds of account. Use it to open
      the list and pick the row that matches the owner or account type on your
      bill.
    </p>
  );
}

export function TermRealPropertyBriefBody() {
  return (
    <p className={BRIEF_P}>
      The land and buildings at an address. This is the physical property tax
      account for the site (a home, hospital, store, vacant lot, and similar).
    </p>
  );
}

export function TermBusinessPersonalPropertyBriefBody() {
  return (
    <p className={BRIEF_P}>
      Equipment and other business property at a location (copiers, machinery,
      fixtures, and similar). The county taxes this on a separate tax account
      from the building and land at the same address.
    </p>
  );
}

export function TermRealVsBusinessPersonalBriefBody() {
  return (
    <>
      <p className={BRIEF_P}>
        <strong className="font-semibold text-slate-900">Real property</strong>
        {" "}
        is the land and buildings at an address (a home, store, vacant lot, and
        similar).
      </p>
      <p className={`${BRIEF_P} mt-3`}>
        <strong className="font-semibold text-slate-900">
          Business personal property
        </strong>
        {" "}
        is equipment and other business property at that location (machinery,
        fixtures, and similar), taxed on a separate account from the building
        and land. One street can have both.
      </p>
      <p className={`${BRIEF_P} mt-3`}>
        Pick the row that matches your bill. Compare the PIN, owner, or legal
        description on your notice or the county property search if you are not
        sure which account is yours.
      </p>
    </>
  );
}

export function TermAssessmentYearBriefBody() {
  return (
    <p className={BRIEF_P}>
      The year stamped on the county&apos;s value amounts (for example{" "}
      <strong className="font-semibold text-slate-900">2026 Appraised</strong>
      {"). "}
      It can differ from tax year. Neither one is when your payment is due.
    </p>
  );
}

export function TermTaxYearBriefBody() {
  return (
    <p className={BRIEF_P}>
      Which year&apos;s property tax these county numbers belong to. Often one
      year before the assessment year. Not when your payment is due.
    </p>
  );
}

export function TermPropertyTaxBriefBody({
  estimateMode = "levyStackDollars",
}: {
  /** Face-tile mode from the active county config. */
  estimateMode?: PropertyTaxEstimateMode;
} = {}) {
  if (estimateMode === "realwareTaxDollars") {
    return (
      <p className={BRIEF_P}>
        An estimate of yearly property tax from the county Assessor&apos;s
        published tax total for the year. It may not match your tax statement
        exactly (credits, timing, and rounding can change the bill).
      </p>
    );
  }
  return (
    <p className={BRIEF_P}>
      An estimate of yearly property tax from county assessed values and mill
      rates - the same math as the mill levy breakdown total. It may not match
      your tax statement exactly (credits, timing, and rounding can change the
      bill).
    </p>
  );
}

export function TermAssessedSchoolValueBriefBody() {
  return (
    <p className={BRIEF_P}>
      Schools use a slightly different taxable (assessed) number than the county, city, and other
      local districts. Same starting full value; Colorado applies a different assessment rate (state
      percentage) for school tax rows. Rates and examples:{" "}
      <a
        href={COLORADO_DPT_ASSESSED_VALUE_SECTION_URL}
        className={COUNTY_EXTERNAL_LINK_CLASS}
        target="_blank"
        rel="noopener noreferrer"
      >
        DPT (Colorado&apos;s Division of Property Taxation): Assessed Value<span className="sr-only"> (opens in a new tab)</span>
      </a>.
    </p>
  );
}

export function TermParcelValueTotalBriefBody() {
  return (
    <p className={BRIEF_P}>
      The whole amount for that row: buildings and land added together.
    </p>
  );
}

export function TermParcelLandLineBriefBody() {
  return (
    <p className={BRIEF_P}>
      Sometimes the county lists the land in more than one piece. Most homes have just one. Larger
      or mixed-use places can have several.
    </p>
  );
}

export function TermParcelLandUnitsBriefBody() {
  return (
    <p className={BRIEF_P}>
      How much land is in that piece, and in what unit. You may see something like{" "}
      <strong className="font-semibold text-slate-900">1 LT</strong>
      {" "}
      (
      <strong className="font-semibold text-slate-900">LT</strong>
      {" "}
      means one lot).
    </p>
  );
}

export function TermParcelLandLineLandUseBriefBody() {
  return (
    <p className={BRIEF_P}>
      How the county describes that piece of land for tax purposes (for example Single Family
      Residential). Not city zoning.
    </p>
  );
}

export function TermParcelQualityGradeBriefBody() {
  return (
    <p className={BRIEF_P}>
      The county&apos;s rough grade for how the home is built and kept up (for example Average). It
      is not a school report card.
    </p>
  );
}

export function TermParcelImprovementTypeBriefBody() {
  return (
    <p className={BRIEF_P}>
      The county&apos;s broad label for the building (for example Traditional for a typical house).
      Not city zoning.
    </p>
  );
}

export function TermParcelArchitecturalStyleBriefBody() {
  return (
    <p className={BRIEF_P}>
      The shape or layout of the home (for example ranch or multi-level). Helps the county compare
      it to similar sales.
    </p>
  );
}

export function TermParcelConstructionTypeBriefBody() {
  return (
    <p className={BRIEF_P}>
      What the main building is made of (for example wood frame or brick).
    </p>
  );
}

/**
 * Scrollable panel for glossary / flow term popovers.
 * Mobile stays tight; sm+ and lg get more width and height so briefs + charts
 * (e.g. TABOR Support/Oppose bar) can breathe.
 */
export const PARCEL_GLOSSARY_POPOVER_PANEL_CLASS =
  "max-w-[min(22rem,calc(100vw-2rem))] sm:max-w-[min(28rem,calc(100vw-2.5rem))] lg:max-w-[min(36rem,calc(100vw-3rem))] max-h-[min(18rem,60vh)] sm:max-h-[min(28rem,75vh)] lg:max-h-[min(32rem,80vh)] overflow-y-auto overscroll-contain";

export const PARCEL_GLOSSARY_TERM_IDS = [
  "term-property-classification",
  "term-owner-list",
  "term-actual-value",
  "term-assessed-value",
  "term-property-tax",
  "term-comps",
  "term-notice-of-valuation",
  "term-ain",
  "term-situs-address",
  "term-situs-city",
  "term-photo-sketch",
  "term-legal-description",
  "term-ownership-type",
  "term-land-use",
  "term-state-use",
  "term-subdivision",
  "term-tax-roll",
  "term-account-type",
  "term-real-property",
  "term-business-personal-property",
  "term-real-vs-business-personal",
  "term-assessment-year",
  "term-tax-year",
  "term-appraised-total",
  "term-appraised-building",
  "term-appraised-land",
  "term-assessed-total",
  "term-assessed-building",
  "term-assessed-land",
  "term-assessed-school-value",
  "term-parcel-value-total",
  "term-parcel-value-building",
  "term-parcel-value-land",
  "term-parcel-sale",
  "term-parcel-book-page",
  "term-parcel-sale-grantor",
  "term-parcel-sale-grantee",
  "term-parcel-permit",
  "term-parcel-land-line",
  "term-parcel-land-units",
  "term-parcel-land-line-land-use",
  "term-parcel-quality-grade",
  "term-parcel-improvement-type",
  "term-parcel-architectural-style",
  "term-parcel-construction-type",
  "term-parcel-record",
] as const;

export type ParcelGlossaryTermId = (typeof PARCEL_GLOSSARY_TERM_IDS)[number];

/**
 * Brief + title for parcel summary tiles and property details panel. Levy modal uses
 * `levyModalTermRegistry` (levy-line explainer terms only); these use the same brief body pattern.
 */
export const parcelGlossaryTermBriefRegistry: Record<
  ParcelGlossaryTermId,
  { title: string; Brief: FC }
> = {
  "term-property-classification": {
    title: "Property classification",
    Brief: TermPropertyClassificationBriefBody,
  },
  "term-owner-list": { title: "Owner of record", Brief: TermOwnerListBriefBody },
  "term-actual-value": { title: "Actual value", Brief: TermActualValueBriefBody },
  "term-assessed-value": {
    title: "Assessed value",
    Brief: TermAssessedValueBriefBody,
  },
  "term-property-tax": {
    title: "Property tax",
    Brief: TermPropertyTaxBriefBody,
  },
  "term-comps": {
    title: "Comparable properties",
    Brief: TermCompsBriefBody,
  },
  "term-notice-of-valuation": {
    title: "Notice of Valuation",
    Brief: TermNoticeOfValuationBriefBody,
  },
  "term-ain": { title: "AIN", Brief: TermAinBriefBody },
  "term-situs-address": {
    title: "Situs address",
    Brief: TermSitusAddressBriefBody,
  },
  "term-situs-city": {
    title: "Situs city",
    Brief: TermSitusCityBriefBody,
  },
  "term-photo-sketch": {
    title: "Photo / sketch",
    Brief: TermPhotoSketchBriefBody,
  },
  "term-legal-description": {
    title: "Legal description",
    Brief: TermLegalDescriptionBriefBody,
  },
  "term-ownership-type": {
    title: "Ownership type",
    Brief: TermOwnershipTypeBriefBody,
  },
  "term-land-use": {
    title: "Land use",
    Brief: TermLandUseBriefBody,
  },
  "term-state-use": {
    title: "State use",
    Brief: TermStateUseBriefBody,
  },
  "term-subdivision": {
    title: "Subdivision",
    Brief: TermSubdivisionBriefBody,
  },
  "term-tax-roll": {
    title: "Tax roll",
    Brief: TermTaxRollBriefBody,
  },
  "term-account-type": {
    title: "Account type",
    Brief: TermAccountTypeBriefBody,
  },
  "term-real-property": {
    title: "Real property",
    Brief: TermRealPropertyBriefBody,
  },
  "term-business-personal-property": {
    title: "Business personal property",
    Brief: TermBusinessPersonalPropertyBriefBody,
  },
  "term-real-vs-business-personal": {
    title: "Real property vs. business personal property",
    Brief: TermRealVsBusinessPersonalBriefBody,
  },
  "term-assessment-year": {
    title: "Assessment year",
    Brief: TermAssessmentYearBriefBody,
  },
  "term-tax-year": {
    title: "Tax year",
    Brief: TermTaxYearBriefBody,
  },
  "term-appraised-total": {
    title: "Appraised (Total)",
    Brief: TermActualValueBriefBody,
  },
  "term-appraised-building": {
    title: "Appraised (Building)",
    Brief: TermParcelValueBuildingBriefBody,
  },
  "term-appraised-land": {
    title: "Appraised (Land)",
    Brief: TermParcelValueLandBriefBody,
  },
  "term-assessed-total": {
    title: "Assessed (Total)",
    Brief: TermAssessedValueBriefBody,
  },
  "term-assessed-building": {
    title: "Assessed (Building)",
    Brief: TermAssessedValueSplitBriefBody,
  },
  "term-assessed-land": {
    title: "Assessed (Land)",
    Brief: TermAssessedValueSplitBriefBody,
  },
  "term-assessed-school-value": {
    title: "Assessed school value",
    Brief: TermAssessedSchoolValueBriefBody,
  },
  "term-parcel-value-total": {
    title: "Total",
    Brief: TermParcelValueTotalBriefBody,
  },
  "term-parcel-value-building": {
    title: "Building",
    Brief: TermParcelValueBuildingBriefBody,
  },
  "term-parcel-value-land": {
    title: "Land",
    Brief: TermParcelValueLandBriefBody,
  },
  "term-parcel-sale": {
    title: "Sale",
    Brief: TermParcelSaleBriefBody,
  },
  "term-parcel-book-page": {
    title: "Book Page",
    Brief: TermParcelBookPageBriefBody,
  },
  "term-parcel-sale-grantor": {
    title: "Grantor",
    Brief: TermParcelSaleGrantorBriefBody,
  },
  "term-parcel-sale-grantee": {
    title: "Grantee",
    Brief: TermParcelSaleGranteeBriefBody,
  },
  "term-parcel-permit": {
    title: "Permits",
    Brief: TermParcelPermitBriefBody,
  },
  "term-parcel-land-line": {
    title: "Land Line",
    Brief: TermParcelLandLineBriefBody,
  },
  "term-parcel-land-units": {
    title: "Units",
    Brief: TermParcelLandUnitsBriefBody,
  },
  "term-parcel-land-line-land-use": {
    title: "Land use (land line)",
    Brief: TermParcelLandLineLandUseBriefBody,
  },
  "term-parcel-quality-grade": {
    title: "Quality grade",
    Brief: TermParcelQualityGradeBriefBody,
  },
  "term-parcel-improvement-type": {
    title: "Improvement type",
    Brief: TermParcelImprovementTypeBriefBody,
  },
  "term-parcel-architectural-style": {
    title: "Architectural",
    Brief: TermParcelArchitecturalStyleBriefBody,
  },
  "term-parcel-construction-type": {
    title: "Construction type",
    Brief: TermParcelConstructionTypeBriefBody,
  },
  "term-parcel-record": {
    title: "Property details",
    Brief: TermParcelRecordBriefBody,
  },
};

export function ParcelTermPopoverPanel(props: {
  termId: ParcelGlossaryTermId;
  /** Required for accurate `term-property-tax` copy under `realwareTaxDollars`. */
  propertyTaxEstimateMode?: PropertyTaxEstimateMode;
}) {
  if (props.termId === "term-property-tax") {
    return (
      <TermPropertyTaxBriefBody
        estimateMode={props.propertyTaxEstimateMode ?? "levyStackDollars"}
      />
    );
  }
  const { Brief } = parcelGlossaryTermBriefRegistry[props.termId];
  return <Brief />;
}

/** Title + brief component for each levy-modal term id (single map; avoid duplicate switches). */
export const levyModalTermRegistry: Record<
  LevyModalTermId,
  { title: string; Brief: FC }
> = {
  "term-mills": { title: "Mills", Brief: TermMillsBriefBody },
  "term-special-districts": {
    title: "Special districts",
    Brief: TermSpecialDistrictsBriefBody,
  },
  "term-lg-id": { title: "LG ID", Brief: TermLgIdBriefBody },
  "term-tax-entity": { title: "Tax entity", Brief: TermTaxEntityBriefBody },
  "term-general-operating": {
    title: "General operating",
    Brief: TermGeneralOperatingBriefBody,
  },
  "term-bonds": { title: "Bonds", Brief: TermBondsBriefBody },
  "term-contractual-obligation": {
    title: "Contractual obligation",
    Brief: TermContractualObligationBriefBody,
  },
};
