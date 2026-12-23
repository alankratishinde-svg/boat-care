# Submission checklist

Deadline: 2:00 PM, Wednesday 23 December 2026. Last updated 11:30 AM. "Pending" means not done or not proven.

## What the exam guidelines ask for

| Item | Status | Still to do |
|---|---|---|
| Use case | Ready | boAt, warranty replacement |
| Bolna agent ID | Pending | Copy from the agent page |
| Bolna API key | Pending | Create with 30-day expiry. Paste only in the form |
| Call link | Pending | Open it in a private window to check |
| Pitch deck | Draft | Fill every `[ADD ...]` and `NOT RUN`. Upload and share with view access |
| Eval set | Ready | `eval-set.csv`, 20 calls. Live results still to be filled |
| Public GitHub repo | Ready | https://github.com/alankratishinde-svg/boat-care |
| One pager folder | Ready, log unfilled | `one-pager/` has the prompt, tool JSON and test log. Run `npm test` after editing `eval-set.csv` to refresh the copy |
| Claude history link | Pending | Create and check in a private window |

Submit the deck and eval set before asking for a testing visit. Testing visits run 11:20 AM to 1:30 PM.

## Grading rubric

| Area | Points | Proven now | Not proven yet |
|---|---|---|---|
| Working agent: link opens, call completes | 25 | Nothing live | The whole area |
| Right tool, right details, action only after a clear yes | 20 | Tool files match the brief. Rules pass in scripted calls. Lookups work on the real API | Tool choice by the live agent. Booking and ticket calls on the real API |
| Conversation quality and edge cases | 15 | Prompt covers all 13 cases | How it sounds, interruptions, Hindi and Hinglish |
| Latency and reliability | 10 | The API's slow record took about 4.6 s. The error record returns 500 | Live reply times and recovery |
| Pitch: problem, why voice, business case | 20 | Draft with sources and marked estimates | Opening each source. Call link and recording |
| Proof, risks and pilot plan | 10 | Risks and pilot are written | Ten or more live results, median and worst latency |

## Live test order

1. Cases 2 to 10, 12, 13, 14 and 16.
2. The five case 11 calls. Listen to the end of each one.
3. Case 1, recorded for the demo. Then case 15.

Cases 1 and 15 book the same order. If bookings persist, the second returns "replacement already exists".

## Open question

The brief asks for Transfer Call in case 11. This build simulates the handoff after a class clarification. Confirm this with the exam team.
