# Bolna setup

The live agent already exists. These files match its live settings. The latest voice changes have not been tested on a call yet. Use this page to check it or to rebuild it, not to overwrite it.

| Setting | Value |
|---|---|
| Agent | boAt Care — Riya, ID ending `7151` |
| Voice engine | Cascaded |
| Speech to text | Sarvam Saaras v4 |
| Language model | OpenAI GPT-5.4 mini, reasoning effort low, verbosity low, up to 500 output tokens. Temperature is fixed at 1 for this model |
| Text to speech | Sarvam Bulbul v4 Flash. English: Simran (Conversation). Hindi: Simran (Customer) [code-mixed] |
| Languages | Starts in English. Switches when the caller asks, or when another language is detected ("requested or auto detected") |
| Hangup | By prompt, using [hangup-prompt.txt](hangup-prompt.txt) |
| Silence limit | 20 seconds |
| Call limit | 300 seconds |
| Linear delay | 1400 ms, so callers can pause while thinking or reading out a number |
| Welcome message | "Hi, welcome to Boat Care! I'm Riya, your voice assistant. How can I help you today?" with no delay. The prompt tells Riya not to greet again. "Ignore user speech before welcome message" is off, so an early hello is heard |
| Voice speed | 0.95 in both languages |
| Voice buffer | English 200, Hindi 220 |
| Transcription keywords and context | Both empty. With product names listed, noise was written down as those names |
| Noise cancellation | On, 85% |
| Ambient noise | None |
| Brand spelling | "Boat" in the prompt and welcome message. The voice reads "boAt" as "bo at" |
| Words needed to interrupt | 1. At 2, single words such as "301" were dropped when the caller spoke over Riya |

An older agent with the same name has an ID ending `e326`. Do not use it.

## To rebuild

1. Welcome message: `opening-line.txt`. Prompt: `system-prompt.md`.
2. Tools tab, Write manually: paste each file from `tools/`. In Bolna only, replace `MESA_CLASS_KEY` with the class key. Keep the single `Bearer ` prefix. Never save the filled version here.
3. Do not add Transfer Call. The handoff is simulated.
4. Apply the settings above.

## Test calls

Run cases 2 to 10, 12, 13, 14 and 16 before 1 and 15. Cases 1 and 15 book the same order, so if bookings persist the second one returns "replacement already exists". Record the first successful case 1 as the demo.

After each web call, fill `eval-set.csv`: `web_call_result` (`PASS` or `FAIL`), date and latency. Latency is caller stops speaking to first agent audio, in milliseconds. Never copy a Chat result into these columns. Then run `npm test`.

Listen to one handoff to the end. The last word must not be cut and the call must end by itself. The call limit is 300 seconds.
