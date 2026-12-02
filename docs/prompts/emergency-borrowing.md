# Session brief: emergency borrowing

Paste everything below the line into a new Claude Code session on the `mxtdnl/outbreak` repository.

---

## Context

OUTBREAK is a single-file browser simulation (`index.html`, no build step and no dependencies) of a 12-week public health crisis. Read `docs/TECHNICAL_GUIDE.md` in full before changing anything. The relevant sections are §1 (architecture and the pure game loop), §3 (state model), §5 (decisions and costing), §6 (the forecast and the expert consultants, a recent decision added in the same style), §8 (week lifecycle), §10 (lobby scoring, especially Treasury's Value for Money), §11 (exports) and §12 (display modes).

The weekly budget is fixed (`G.budget`, $10M × the difficulty's `budgetMult`), plus any one-week event grant (`G.eventMods.bonusBudget`). Unspent money does not carry over. This change adds **emergency borrowing**: the government can spend more than its budget this week, at the cost of repaying more than it borrowed next week. It is a decision about trading the future for the present. **It must not change the epidemic model** (`computeStep`): its only effects are on the money available in each week, on recorded spending, and therefore on the Treasury score.

## The mechanic

- **Choice.** In the Weekly Budget box, a four-button tier control, **Emergency borrowing**: None / $1M / $2M / $3M. Keep the amounts in a constant (`BORROW_LEVELS = [0, 1e6, 2e6, 3e6]`).
- **This week.** The amount borrowed is added to this week's available budget.
- **Next week.** Next week's available budget is reduced by the amount borrowed × `BORROW_RATE` (a constant, 1.2: 20% interest). The repayment is not optional and is taken before anything else is spent.
- **Rolling debt.** Borrowing again while repaying is allowed. A government can roll its debt forward week after week, paying interest each time. This debt spiral is the point of the exercise; do not block it.
- **Week 12.** Borrowing is not available in week 12, because there is no week 13 to repay it. Show the control disabled, with a short note saying why.
- **Reset.** The choice resets to None after each week (as Permanent Capacity does), so a loan is never repeated by accident. The repayment due is shown from the start of the following week.
- **Interest counts as spending.** Add the interest (amount × (`BORROW_RATE` − 1)) to `G.totalSpent` in the week it is repaid, so it lowers Treasury's Value for Money exactly as wasted spending would. The principal is not counted twice: it is counted when it is spent, through `d.total`, and repaying it only reduces what can be spent the next week.
- **No other penalties.** Borrowing has no economy or satisfaction effect, and no lobby other than Treasury is affected except through what the extra money buys.

## Implementation

1. **One source of truth for the available budget.** Today `G.budget + (G.eventMods.bonusBudget||0)` is computed separately in `onSlide`, `advanceWeek`, `updateProposalBar` and `consultRemaining`. Replace all four with one function, for example `availableBudget()` = `G.budget + bonusBudget + borrowed this week − repayment due this week`. Grep for any other copy. The consultants' dialog must use it, so that a firm cannot be paid for with money the government does not have.
2. **State.** Add the decision (for example `G.borrow`, the tier index) and the repayment due this week (`G.debtDue`) to `G`, initialised in `newGame`. Set `G.debtDue` at the end of `stepGame` from the week just run; apply it in `beginWeek`. Keep both inside the pure game loop, so `tools/calibrate.js` plays the same rules. Older saved states have neither field: default them on restore, as `restoreState` already does for `G.consults`.
3. **Decisions and costing.** Record the week's borrowing, repayment and interest in the history record's `dec` (for example `borrow`, `repay`, `interest`), and keep `decisionCost` and `d.total` meaning "money spent this week".
4. **Budget box.** Add rows for **Borrowed** (+) and **Repayment** (−), shown only when non-zero, next to the existing Event response and Consultants rows. The header's BUDGET REMAINING, the amber warning below 20% and the over-budget state must all use `availableBudget()`.
5. **Weekly report.** Add an intelligence-report line when money was borrowed ("$2M borrowed; $2.4M will be repaid from next week's budget") and when a repayment was made. The existing under-spending note compares `d.total` with half of `G.budget`; decide whether it should compare with the available budget instead, and state the choice.
6. **Current Proposal bar (Debate view).** Show the borrowing choice and any repayment due, so the room can see the debt while it argues.
7. **Debrief.** Add total borrowed and total interest paid to the Final Outcomes paragraph, only if any money was borrowed. Keep the Classroom-mode debrief on one screen at 1920×1080 (an earlier change made it fit; see `.db-col.has-consult` for how the consultants' block made room).
8. **Exports.** Add `borrow`, `repay` and `interest` to the week-by-week CSV columns (`dk`) and `weeks_detail`, and `totalBorrowed` and `totalInterest` to `raw`.
9. **Classroom mode.** The left column must still fit every control without scrolling at 1920×1080 and 1280×800. If the borrowing control does not fit, make it compact (for example a single row of four small buttons), or hide it behind a toggle in the Budget box. Measure `scrollHeight` against `clientHeight` of `.p-left` before and after.
10. **Lobby scoring.** No new formula is needed: the interest enters `G.totalSpent`. Confirm in `computeLobbyScores` that the Treasury index falls when money is borrowed and that no other index changes for the same plan. Add a short note to the Treasury lobby's `raw` text when interest was paid (for example "· $1.2M interest").
11. **Treasury briefing.** `docs/briefings/TREASURY.md` describes what Treasury is judged on, without explaining mechanics. Add one sentence saying that interest on emergency borrowing counts against Value for Money.

## Checks

- **Calibration unchanged.** `tools/calibrate.js` never borrows, so its output must be byte-identical before and after (run `node tools/calibrate.js --n 4000 --seeds 8` on both versions and diff). If it differs, find out why before continuing.
- **Consultants unchanged.** `node tools/consult_check.js` must give the same table before and after.
- **Accounting.** With a scripted game in the headless browser (Playwright is installed; `require('playwright')` works with no install step), borrow $3M in week 3 and nothing else. Check that week 3's available budget is base + $3M, week 4's is base − $3.6M, `G.totalSpent` rises by exactly $0.6M of interest relative to the same game without the loan (if the same plan is affordable in both), and that the epidemic outcome is identical when the plan is identical.
- **Rolling debt.** Borrow $3M every week from 1 to 11 and check that the repayment and interest are taken every week, and that week 12 offers no borrowing.
- **Edge cases.** A repayment due in a week with an aid grant; a repayment that, together with an event response cost, leaves the plan over budget (RUN WEEK must stay disabled until the plan is cut); a page reload in the middle of a week with a loan and with a repayment due; the consultants' dialog with a repayment due.
- **No console errors** across a full game in Solo and Classroom mode, and every screen renders.

## Documentation

- `docs/TECHNICAL_GUIDE.md`: §3 (new `G` fields and history fields), §5 (`availableBudget()` and the costing), §8 (lifecycle), §10 (the Treasury effect), §11 (exports), and a new subsection describing the mechanic and its constants.
- `docs/FACILITATOR_GUIDE.md`: §8 (the weekly budget: new rows and rules), §13 (the report lines), §14 (debrief), §15 (exports), §16 (Classroom mode, if the control changes there), §19 if participants are likely to be surprised by anything, and a short note in §11 or §8 on teaching uses (the cost of present spending to future capacity, debt spirals, the timing of interest against the timing of benefit).
- `docs/USER_GUIDE.md`: the Weekly Budget box in §6, in plain English.
- Add glossary entries for any new term (for example **Interest**, **Repayment**), in each guide that uses it.
- Re-capture `docs/images/budget.png` and `budget-over.png` if the Budget box changes, using Playwright at `deviceScaleFactor: 2`, and add a capture showing a loan and a repayment.
- After all guide edits, run `python3 tools/link_glossary.py`, then `python3 tools/build_docx.py`, which must report 0 unresolved links. The Word versions of briefings whose text did not change are rebuilt with new timestamps only: restore them with `git checkout` so the commit holds only real changes.

## Constraints

- Work on a new branch. Commit in logical steps (mechanic, interface, docs). Do not open a pull request unless asked.
- Keep `computeStep` pure and unchanged.
- The app must remain a single `index.html` that opens directly in a browser with no build step or network dependency, other than the optional Google Fonts.
- Report anything you could not achieve, such as a layout that does not fit in Classroom mode, instead of working around the check.
