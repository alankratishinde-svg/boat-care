# One pager: boAt warranty replacement agent

**Use case.** A boAt customer calls about a faulty product. Riya, a Bolna voice agent, verifies them, checks the warranty and books a free pickup in the same call. If that is not possible, it raises a ticket and gives a callback time.

**Safety.** No order details before phone and pincode match. No booking or ticket without a clear yes. No invented facts. Damaged on arrival, wrong item, refund, upset callers and requests for a person go to a specialist ticket.

| File | Contents |
|---|---|
| [system-prompt.md](system-prompt.md) | The agent prompt |
| [opening-line.txt](opening-line.txt) | The first line the caller hears |
| [tools/](tools/) | Six tool definitions. The class key is replaced by `MESA_CLASS_KEY` |
| [test-log.csv](test-log.csv) | 20 test calls. `NOT RUN` rows have not been tested by voice |

**Built with.** Bolna, Sarvam Saaras v4 (speech to text), OpenAI GPT-5.4 mini, Sarvam Bulbul v4 Flash with the Simran voice, and six API tools. English, Hindi and Hinglish.

**Tested so far.**

| Evidence | Result |
|---|---|
| Local rule tests on a mock API | 27 of 27 pass |
| Real class API, lookups only | 21 of 21 match |
| Bolna Chat, typed | 7 sessions, 16 lookups, no bookings or tickets |
| Bolna voice calls | Seven trial calls failed or were cut short and led to fixes. The eighth verified the caller and raised a refund ticket. No booking by voice yet. Test cases pending. Results appear only in the test log |

**Improved through testing.** In Chat, the booking summary first left out the order number and fault. After a prompt change, both summaries in the final session had all five details. The [full story](../evidence/IMPROVEMENTS.md) also lists the changes not yet retested.

Mock Mesa School exercise. Not affiliated with or endorsed by boAt.
