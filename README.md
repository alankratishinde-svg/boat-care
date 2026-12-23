# boAt Care: warranty replacement voice agent

Riya is an inbound voice agent for Bolna. It verifies the caller, checks the warranty and books a free replacement pickup in one call. When it cannot, it raises a ticket and explains what happens next.

> Mock Mesa School exercise with mock customers. Not affiliated with or endorsed by boAt.

## Status

| Evidence | Result |
|---|---|
| Local rule tests, scripted calls on a mock API | 27 of 27 pass |
| Real class API, lookup tools only | 21 of 21 match the mock |
| Booking and ticket tools on the real API | Not run |
| Bolna Chat, typed conversations | 7 sessions, 16 lookups, no bookings or tickets. [What we found and fixed](evidence/IMPROVEMENTS.md) |
| Bolna voice calls | One trial call failed and led to [fixes](evidence/IMPROVEMENTS.md#first-voice-call), not yet retested. Test cases pending. See [eval-set.csv](eval-set.csv). `NOT RUN` means exactly that |

These are four separate kinds of evidence. Local tests check the rules. Chat checks the hosted agent's decisions in text. Only voice calls can prove speech, speed and how a call ends. Details: [READINESS.md](READINESS.md).

## The rule that matters most

The agent books only after a clear yes to the exact product, fault, date and slot it just read back.

| Caller says | Result |
|---|---|
| "Haan, book kar do" | One booking |
| "Haan, par ek minute, abhi book mat karna" | No booking |

The hesitant reply also led to no booking in Bolna Chat. A successful booking has not been tested on the live agent yet.

## What is here

| Path | Contents |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Call flow, tools and safeguards |
| [bolna/](bolna/) | Current system prompt, opening line, hangup prompt, six tool files and [configuration](bolna/SETUP.md) |
| [eval-set.csv](eval-set.csv) | 20 test calls with pass rules, and the live log |
| [evidence/](evidence/) | Local test output, API check, Chat sessions and the [before-and-after story](evidence/IMPROVEMENTS.md) |
| [review/](review/) | Call review dashboard |
| [Pitch deck (Google Slides)](https://docs.google.com/presentation/d/1YBYIOykwunYn1XZN_Jz9hvDrCEf3El-bc35TRjQs5Jw/edit) | The 10-slide pitch, ready to view |
| [deck/](deck/) | PowerPoint copy of the deck and the script that builds it |
| [one-pager/](one-pager/) | Submission folder: prompt, tool JSON and test log |
| [SUBMISSION-CHECKLIST.md](SUBMISSION-CHECKLIST.md) | Progress against the exam guidelines and rubric |

## Run it

Needs Node 20 or later. Nothing to install.

```bash
npm test
```

This also refreshes the dashboard data and the one-pager copies. Then open `review/index.html` in a browser.

To check the real lookup tools, set the class key for that command only:

```bash
MESA_KEY=your-class-key npm run check-api
```

The tool files contain the placeholder `MESA_CLASS_KEY`. The real key belongs only in Bolna.
