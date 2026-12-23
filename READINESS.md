# Readiness

**LOCAL READY: yes. LIVE READY: no. SUBMISSION READY: no.** Last updated 23 December 2026, after Chat testing and before voice results.

| Stage | Status | Evidence | Next action |
|---|---|---|---|
| Inputs | PARTIAL | Tool files extracted from the brief text. `templates/`, `preflight.py` and `research.json` were not supplied | None needed |
| Prompt and tools | SYNCED | `bolna/` holds the tested configuration of the agent ending `7151`. Tool requests are unchanged from the brief. Only wording changed | Sync again after any live edit |
| Rules, 13 cases and extras | PASS, 27 of 27 | `evidence/local-tests.txt` | Rerun after any change |
| Language model simulation | NOT RUN | Ollama is not installed | Not needed. Bolna Chat covers it |
| Class API, four lookup tools | PASS, 21 of 21 | `evidence/class-api-lookups.txt`. Real calls on 23 December 2026, compared with the mock. First run had 4 differences, all placeholder warranty dates in the mock, now corrected. Slow record took about 4.6 s | None |
| Class API, `book_replacement` and `raise_ticket` | NOT RUN | These write data | Test through Bolna |
| Bolna Chat | PARTIAL | `evidence/chat-sessions.csv`: 7 sessions, 16 lookups, no writes. Privacy and consent checks held. Two changes have no recorded retest | See `evidence/IMPROVEMENTS.md` |
| Bolna voice calls, latency, automatic end | PENDING | One failed trial call, see `evidence/IMPROVEMENTS.md`. No test case run yet | Run, listen to the end, fill `eval-set.csv` |
| Dashboard | PASS (local) | `review/index.html`. Simulated, Chat and voice results are separate | Import real calls if wanted |
| Public repository | PUBLISHED | https://github.com/alankratishinde-svg/boat-care | Opens signed out. `.gitignore` is an allow-list. Files and history are scanned before each push | |
| Pitch deck | DRAFT | [Google Slides](https://docs.google.com/presentation/d/1YBYIOykwunYn1XZN_Jz9hvDrCEf3El-bc35TRjQs5Jw/edit) and `deck/boat-care-pitch.pptx`, 10 slides | Add the web call and recording links on slide 4. Share with view access |

## Where each case comes from

Cases 1 to 5 are on page 27 of the brief, 6 to 9 on page 28 and 10 to 13 on page 29. Expected tools, forbidden actions and pass rules are in `eval-set.csv`. The matching local tests in `test/cases.test.mjs` start with the same number.

## Choices and known limits

- The handoff is simulated, as the exam team specified. This replaces Transfer Call in case 11.
- Seven trial voice calls failed or were cut short. The agent cut in on the first two. On the third, in a noisy place, it treated noise as speech and switched to Hindi. Noise and language settings were changed and the prompt was rewritten. The fourth call had no noise problem, but the agent kept asking for the mobile number and refused a callback. The model, English voice, speed and prompt were changed. The fifth and sixth calls were short, and the tester rejected the new voice, so it was changed again. On the seventh call, digits were lost, the order lookup failed and the agent cut in. Settings and prompt were changed again. The eighth call worked from start to end: she verified the caller, raised a refund ticket after a clear yes, and closed the call. She still misheard the number once. The voice was then made steadier, and the tester confirmed this on a short ninth call. No booking has been completed by voice.
- After two failed verifications the agent stops and offers a ticket.
- Consent is a prompt rule on Bolna. The local checker cannot block a hosted call.
- The local yes/no check uses a word list. It does not understand language.
- `raise_ticket` sends an empty `order_id` when none is known. Confirm that the class API accepts it.
- The callback text for P2 tickets in the mock is invented. The agent must read what the API returns.
