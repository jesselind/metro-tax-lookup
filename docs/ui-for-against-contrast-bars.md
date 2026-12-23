# For / Against contrast bars

House UI for equal-weight two-column For/Against (or Support/Oppose) contrasts. Do not invent a third layout (white cards, bordered tiles, proportional vote charts) for the same job.

## Shared component

`src/components/ForAgainstContrastBar.tsx`

- Two equal columns (header row + body row)
- Colored fills + white type
- `role="img"` with a full `aria-label`
- **Not** a proportional Yes/No vote-share chart (column widths stay 50/50 even when counts differ)

Named tones on that module:

| Constant | Use |
| --- | --- |
| `FOR_AGAINST_TONE_FOR_CLASS` / `FOR_AGAINST_TONE_AGAINST_CLASS` | Ballot Yes/For vs No/Against; Amendment B For/Against |
| `FOR_AGAINST_TONE_SUPPORT_TABOR_CLASS` / `FOR_AGAINST_TONE_OPPOSE_TABOR_CLASS` | TABOR Support/Oppose only |

## Shipped wrappers (prefer these)

| Wrapper | Surface |
| --- | --- |
| `TaborSupportOpposeBar` | TABOR glossary brief / full |
| `AmendmentBForAgainstBar` | Gallagher / Amendment B glossary brief / full |
| `BallotProposalPublishedResultPanel` | Nov 2026 Notice published Yes/No (home archive + levy detail) via `ForAgainstContrastBar`. Embeds **inside** the same `BallotProposalNoticeSection` card as "What voters were asked" (top border divider only; not a second outer box). |

## Do not

- New white-on-slate Yes/For card pairs for election tallies
- Live-election red urgency chrome for archive / published figures
- Proportional bar widths from yes%/no% unless product explicitly asks for a new chart type (that would be a different component)
- Treat this chrome as Blue Book For/Against for the Arapahoe 2020 CVR dispute (that controversy stays attributed prose; see `docs/locked-decisions.md` 2026-10-28)

## Related but different

| Pattern | Role |
| --- | --- |
| Authority-chain **How people voted** | Plain text via `formatVoteTotals` (historical trail facts) |
| `BondTaxDollarBars` | Teaching example widths, not elections |
| `WhyTaxesGoUpTwoSegmentBar` / mill share bars | Property-tax teaching, not Yes/No |

When adding another For/Against or Support/Oppose face, extend `ForAgainstContrastBar` (or a thin wrapper) instead of copying grid classes.
