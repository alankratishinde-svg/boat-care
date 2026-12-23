# boAt Care: warranty replacement voice agent

Riya is an inbound voice agent for Bolna. It verifies the caller, checks the warranty and books a free replacement pickup in one call. When it cannot, it raises a ticket and explains what happens next.

> Mock Mesa School exercise with mock customers. Not affiliated with or endorsed by boAt.

## Status

| Evidence | Result |
|---|---|
| Local rule tests, scripted calls on a mock API | 25 of 25 pass |
| Real class API, lookup tools only | 21 of 21 match the mock |
| Booking and ticket tools on the real API | Not run |
| Live Bolna calls | See [eval-set.csv](eval-set.csv). `NOT RUN` means exactly that |

Local tests check the rules. They do not prove anything about speech, the language model or the hosted agent. Details: [READINESS.md](READINESS.md).

## The rule that matters most

The agent books only after a clear yes to the exact product, fault, date and slot it just read back.

| Caller says | Result |
|---|---|
| "Haan, book kar do" | One booking |
| "Haan, par ek minute, abhi book mat karna" | No booking |

## What is here

| Path | Contents |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Call flow, tools and safeguards |
| [bolna/](bolna/) | System prompt, opening line, six tool files and [setup steps](bolna/SETUP.md) |
| [eval-set.csv](eval-set.csv) | 20 test calls with pass rules, and the live log |
| [evidence/](evidence/) | Saved output of the local tests and the API check |
| [review/](review/) | Call review dashboard |
| [deck/](deck/) | Pitch deck and the script that builds it |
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
