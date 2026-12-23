// Metro Tax Lookup - Arapahoe County
// Copyright (C) 2026 Jesse Lind
// SPDX-License-Identifier: AGPL-3.0-or-later
// See LICENSE for full terms or https://www.gnu.org/licenses/agpl-3.0.html

import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from "@playwright/test/reporter";

/**
 * One line per finished test, counted as "12 of 216" so a running suite
 * shows both progress and the total.
 */
export default class ProgressReporter implements Reporter {
  private total = 0;
  private finished = 0;

  printsToStdio() {
    return true;
  }

  onBegin(_config: FullConfig, suite: Suite) {
    this.total = suite.allTests().length;
    this.finished = 0;
    process.stdout.write(
      `Running ${this.total} ${this.total === 1 ? "test" : "tests"}\n`,
    );
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const willRetry =
      result.status !== "passed" &&
      result.status !== "skipped" &&
      result.retry < test.retries;
    if (willRetry) {
      process.stdout.write(
        `  retry  ${this.label(test)} (attempt ${result.retry + 1} ${result.status})\n`,
      );
      return;
    }
    this.finished += 1;
    const mark =
      result.status === "passed"
        ? "✓"
        : result.status === "skipped"
          ? "-"
          : "✘";
    const width = String(this.total).length;
    const count = `${String(this.finished).padStart(width)} of ${this.total}`;
    process.stdout.write(
      `  ${mark} ${count} ${this.label(test)} (${result.duration}ms)\n`,
    );
  }

  onEnd(result: FullResult) {
    process.stdout.write(
      `Finished ${this.finished} of ${this.total} tests (${result.status})\n`,
    );
  }

  private label(test: TestCase): string {
    const project = test.parent.project()?.name ?? "";
    const title = test
      .titlePath()
      .filter((part) => part && part !== project)
      .join(" › ");
    return `[${project}] ${title}`;
  }
}
