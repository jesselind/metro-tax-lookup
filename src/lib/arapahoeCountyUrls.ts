// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

/**
 * Canonical Arapahoe County / Assessor URLs used in the app and Sources page.
 * Single place to update when county links change.
 */

/** Colorado DPT plain-language guide to property tax (actual value, assessed value, mills). */
export const COLORADO_DPT_PROPERTY_TAX_GUIDE_URL =
  "https://dpt.colorado.gov/understanding-property-taxes-in-colorado";

/** DPT page: Assessed Value section with 2026 local vs school rate examples. */
export const COLORADO_DPT_ASSESSED_VALUE_SECTION_URL =
  "https://dpt.colorado.gov/understanding-property-taxes-in-colorado#:~:text=Assessment%20Rates%20chart.-,Assessed%20Value,-Multiplying%20the%20actual";

/**
 * DPT Understanding guide: 2026 Assessment Rates chart (vacant / commercial /
 * industrial / agricultural / state assessed). Prefer this for non-residential
 * Real teaching; not a personal-property row.
 */
export const COLORADO_DPT_2026_ASSESSMENT_RATES_SECTION_URL =
  "https://dpt.colorado.gov/understanding-property-taxes-in-colorado#:~:text=on%20adjusted%20dates.-,2026%20Assessment%20Rates%C2%A0,-Classification";

/**
 * DPT brochure: commercial and industrial real + personal property valuation
 * and 2026 assessment rates (Commercial Improved 25%, Commercial Other /
 * Industrial 26%). Best resident cite for business personal property.
 */
export const COLORADO_DPT_BUSINESS_AND_INDUSTRY_URL =
  "https://dpt.colorado.gov/property-valuation-and-taxation-for-business-and-industry-in-colorado";

/** Deep link to the Assessed Value block on the business-and-industry brochure. */
export const COLORADO_DPT_BUSINESS_AND_INDUSTRY_ASSESSED_VALUE_SECTION_URL =
  "https://dpt.colorado.gov/property-valuation-and-taxation-for-business-and-industry-in-colorado#:~:text=Assessed%20Value";

/**
 * DPT note on the 2026 residential local-government rate (6.8% after the
 * temporary reduction on the first $700,000 of actual value).
 */
export const COLORADO_DPT_RESIDENTIAL_LOCAL_ASSESSMENT_RATE_URL =
  "https://dpt.colorado.gov/residential-local-government-assessment-rate";

/** Real property: residential, commercial, agricultural, and vacant land parcels (Main Parcel / PIN). */
export const ARAPAHOE_ASSESSOR_PROPERTY_SEARCH =
  "https://www.arapahoeco.gov/your_county/county_departments/assessor/property_search/search_residential_commercial_ag_and_vacant.php";

/** Business personal property accounts (different search form: From / To / Street name / Unit). */
export const ARAPAHOE_ASSESSOR_BUSINESS_PERSONAL_PROPERTY_SEARCH =
  "https://www.arapahoeco.gov/your_county/county_departments/assessor/property_search/business_personal_property_search.php";

/** Assessor Data Mart: weekly exports (e.g. Main Parcel Table, Tax Authority Groups and Tax Authorities). */
export const ARAPAHOE_ASSESSOR_DATA_MART_EXPORT =
  "https://gis.arapahoegov.com/assessordataexport/";

/**
 * Assessor Open GIS Data download (Parcels layer → e.g. Assessor_Parcels_SP.gdb).
 * Portal also offers Stateplane / UTM / WGS84 projections of the same layer.
 */
export const ARAPAHOE_ASSESSOR_GIS_DATA_DOWNLOAD_PAGE =
  "https://gis.arapahoegov.com/datadownload/";

export const ARAPAHOE_MILL_LEVY_PUBLIC_INFO_FORM_PDF =
  "https://files.arapahoeco.gov/Assessor/Certification%20of%20Levies%20and%20Revenues/Mill%20Levy%20Public%20Information%20Form.pdf";

/** County comps sheet layout explainer PDF (NOV comps grid column context). */
export const ARAPAHOE_COMP_SHEET_PDF_URL =
  "https://files.arapahoeco.gov/Assessor/Sales%20Reports/Compsheet%20Layout%20and%20Time%20Adjusted%20Sales%20Prices.pdf";

export const ARAPAHOE_ASSESSOR_MILL_LEVIES_HUB =
  "https://www.arapahoeco.gov/your_county/county_departments/assessor/mill_levies_and_tax_districts.php#outer-96";

/** Clerk Past Elections File Library (year folders / Official Summary hubs). */
export const ARAPAHOE_PAST_ELECTIONS_FILE_LIBRARY =
  "https://www.arapahoeco.gov/your_county/arapahoevotes/records_data/past_elections_file_library.php";

import { levyPercentageResidentUrlForTaxYear } from "@/lib/authorityMillsHistory";

/**
 * Tax Year 2025 Levy % PDF (files.arapahoeco.gov). Sourced from the AUTH mills
 * bundle so cites stay aligned with chart and authority-chain mill blocks.
 */
export const ARAPAHOE_2025_TAXING_DISTRICT_LEVY_PERCENTAGE_PDF =
  levyPercentageResidentUrlForTaxYear(2025, "arapahoe");

export const ARAPAHOE_2025_CERTIFICATION_LEVIES_PDF =
  "https://files.arapahoeco.gov/Assessor/Certification%20of%20Levies%20and%20Revenues/2025%20Certification%20of%20Levies%20and%20Revenues.pdf?t=202412301249070";

/** Colorado Department of Revenue: plain explainer for TABOR (state revenue limits). */
export const COLORADO_DOR_TABOR_URL = "https://tax.colorado.gov/tabor";

/** Colorado General Assembly / Legislative Council handbook page on TABOR. */
export const COLORADO_LEG_TABOR_URL =
  "https://content.leg.colorado.gov/content/tabor";

/** 2020 Blue Book (Legislative Council Research Publication No. 748-1). */
export const COLORADO_2020_BLUE_BOOK_URL =
  "https://content.leg.colorado.gov/sites/default/files/blue_book_english_for_web_2020_1.pdf";

/** Amendment B summary and analysis (viewer page 14; printed page 8). */
export const COLORADO_2020_BLUE_BOOK_AMENDMENT_B_ANALYSIS_URL = `${COLORADO_2020_BLUE_BOOK_URL}#page=14`;

/** Secretary of State 2020 general abstract: Amendment B county and statewide totals. */
export const COLORADO_SOS_2020_AMENDMENT_B_RESULTS_URL =
  "https://www.coloradosos.gov/pubs/elections/Results/Abstract/2020/general/amendProp.html";

/** Arapahoe Clerk 2020 Official Summary: Amendment B yes/no (viewer page 12). */
export const ARAPAHOE_2020_OFFICIAL_SUMMARY_AMENDMENT_B_URL =
  "https://files.arapahoeco.gov/Your%20County/Arapahoe%20Votes/Documents/Records%20And%20data/Past%20Elections%20File%20Library/2020/2020%20General%20Official%20Summary%20Report.pdf#page=12";

/** Clerk: Yale professor reported public 2020 CVR redaction errors (Oct 2024 / Feb 2025). */
export const ARAPAHOE_2020_CVR_CLERK_STATEMENT_URL =
  "https://www.arapahoeco.gov/news_detail_votes_T90_R1077.php";

/** County: public 2020 CVR row-misalignment; official CVR and certified results unchanged. */
export const ARAPAHOE_2020_CVR_COUNTY_STATEMENT_URL =
  "https://www.arapahoeco.gov/news_detail_votes_T90_R1078.php";

/**
 * Ed Solomon Nevada case materials (2024 Arapahoe 2020 CVR summary, court
 * exhibits, later Arapahoe file write-ups). Public Google Drive folder.
 * The former operationsunlight.com PDF URL redirects to a non-election
 * placeholder site (verified Dec 2026); do not link that host.
 */
export const SOLOMON_NEVADA_COURT_EXHIBITS_URL =
  "https://drive.google.com/drive/folders/1yfHcPYe-jvdKzFdUImfwx3AsVphlefOI";
/**
 * May 2025 report (Walter C. Daugherity, ed.) on Arapahoe 2020 public CVR
 * Amendment B crosstabs and the 2025 replacement file.
 * Hosted by former Sen. Kevin Lundberg (press-conference co-host). The
 * mycoloradogop.org copy 404s.
 */
export const DAUGHERITY_ARAPAHOE_2020_CVR_REPORT_URL =
  "https://kevinlundberg.com/wp-content/uploads/2025/05/2025-0526-Daugherity-Report.Final_.pdf";

/**
 * Colorado Division of Local Government: statutory 5.5% property tax revenue
 * limit (Annual Levy Law). States this is not a TABOR limit.
 */
export const COLORADO_DLG_55_PROPERTY_TAX_REVENUE_LIMIT_URL =
  "https://dlg.colorado.gov/55-property-tax-revenue-limit";

/**
 * Colorado General Assembly bill that set the newer 5.25% local-government
 * property tax revenue limit (HB24B-1001; related to SB24-233 / C.R.S. 29-1-1702).
 */
export const COLORADO_LEG_HB24B_1001_URL =
  "https://leg.colorado.gov/bills/hb24b-1001";
