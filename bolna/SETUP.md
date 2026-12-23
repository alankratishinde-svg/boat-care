# Bolna setup

1. Create an inbound agent in Agent Studio.
2. Paste `opening-line.txt` as the welcome message and `system-prompt.md` as the prompt.
3. Tools tab, Write manually: paste each file from `tools/`. In Bolna only, replace `MESA_CLASS_KEY` with the class key from page 5 of the brief. Keep the single `Bearer ` prefix. Never save the filled version here.
4. Do not add Transfer Call. The class handoff is simulated.
5. Agent tab, turn on "Hangup using a prompt" and paste:

   > End the call only when the assistant has finished its final goodbye, or has finished stating the specific reason for transferring the case and thanked the caller. Do not end while a question is open, a tool is running or an ID is being read.

6. Choose a multilingual speech-to-text and an Indian English/Hindi female voice. Use a low LLM temperature. Write the exact models on slide 6 of the deck.
7. Run cases in Chat first, then Web Call. Check tool order in Call History.
8. Listen to one handoff recording to the end. The last word must not be cut and the call must end itself.

## Test order

Run cases 2 to 10, 12, 13, 14 and 16 before 1 and 15. Cases 1 and 15 book the same order, so if bookings persist the second one returns "replacement already exists". Record the first successful case 1 as the demo.

After each Web Call, fill the result columns in `eval-set.csv`. Latency is caller stops speaking to first agent audio, in milliseconds.
