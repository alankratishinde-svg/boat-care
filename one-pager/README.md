# One pager: boAt warranty replacement agent

**Use case.** A boAt customer calls about a faulty product. Riya, a Bolna voice agent, verifies them, checks the warranty and books a free pickup in the same call. If that is not possible, it raises a ticket and gives a callback time.

**Safety.** No order details before phone and pincode match. No booking or ticket without a clear yes. No invented facts. Damaged on arrival, wrong item, refund, upset callers and requests for a person go to a specialist ticket.

| File | Contents |
|---|---|
| [system-prompt.md](system-prompt.md) | The agent prompt |
| [opening-line.txt](opening-line.txt) | The first line the caller hears |
| [tools/](tools/) | Six tool definitions. The class key is replaced by `MESA_CLASS_KEY` |
| [test-log.csv](test-log.csv) | 20 test calls. `NOT RUN` rows have not been tested live |

**Tested so far.** Local rule tests: 25 of 25 pass on a mock API. Real class API lookups: 21 of 21 match. These are not live calls. Live Bolna results appear only in the test log.

Mock Mesa School exercise. Not affiliated with or endorsed by boAt.
