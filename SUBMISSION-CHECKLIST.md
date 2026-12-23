# Submission checklist

Deadline: 2:00 PM, Wednesday 23 December 2026. Last updated after Chat testing, before voice results. "Pending" means not done or not proven.

## What the exam guidelines ask for

| Item | Status | Still to do |
|---|---|---|
| Use case | Ready | boAt, warranty replacement |
| Bolna agent ID | Ready | Use the agent ending `7151`, not `e326` |
| Bolna API key | Pending | Create with 30-day expiry. Paste only in the form |
| Call link | Pending | Use a public web call link. The editor and Share, Import links are not call links. Open it in a private window |
| Pitch deck | Draft | Add the web call and recording links on slide 4 of the [Google Slides deck](https://docs.google.com/presentation/d/1YBYIOykwunYn1XZN_Jz9hvDrCEf3El-bc35TRjQs5Jw/edit). Share with view access |
| Eval set | Ready | `eval-set.csv`, 20 calls. Live results still to be filled |
| Public GitHub repo | Ready | https://github.com/alankratishinde-svg/boat-care |
| One pager folder | Ready, log unfilled | `one-pager/` has the prompt, tool JSON and test log. Run `npm test` after editing `eval-set.csv` to refresh the copy |
| Claude history link | Pending | Create and check in a private window |

Submit the deck and eval set before asking for a testing visit. Testing visits run 11:20 AM to 1:30 PM.

## Grading rubric

| Area | Points | Proven now | Not proven yet |
|---|---|---|---|
| Working agent: link opens, call completes | 25 | The agent answers in Chat | Public link and a completed voice call |
| Right tool, right details, action only after a clear yes | 20 | Tool files match the brief. Rules pass in scripted calls. The agent chose the right lookups in Chat and did not book on hesitation | A successful booking and a successful ticket |
| Conversation quality and edge cases | 15 | Chat covered wrong pincode, unknown phone, unlisted slot, hesitation, a changed slot and a refused ticket. Seven problems led to prompt changes | How it sounds, interruptions, spoken Hindi and Hinglish, two changes with no recorded retest |
| Latency and reliability | 10 | The API's slow record took about 4.6 s. The error record returns 500 | Live reply times and recovery |
| Pitch: problem, why voice, business case | 20 | Draft with sources and marked estimates | Opening each source. Call link and recording |
| Proof, risks and pilot plan | 10 | Risks and pilot are written | Ten or more live results, median and worst latency |

## Live test order

1. Cases 2 to 10, 12, 13, 14 and 16.
2. The five case 11 calls. Listen to the end of each one.
3. Case 1, recorded for the demo. Then case 15.

Cases 1 and 15 book the same order. If bookings persist, the second returns "replacement already exists".

## Settled

The exam team specified a simulated escalation for case 11. The agent gives the transfer reason, thanks the caller and ends the call. No one is dialled.
