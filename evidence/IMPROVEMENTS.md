# Before and after: what Chat testing changed

On 23 December 2026 the agent went through seven Bolna Chat sessions. Each problem led to a prompt change. This page says which changes were tested again and which were not.

Chat is typed text. It shows what the agent decides and which tools it calls. It shows nothing about speech, voice speed or how a call ends. The sessions overlap and use different prompt versions, so they are not seven passed exam cases.

The full session list is in [chat-sessions.csv](chat-sessions.csv): 7 sessions, 16 API lookups, no bookings and no tickets.

## Problems and changes

| Problem | Seen in | Change to the prompt | Tested again? |
|---|---|---|---|
| The booking summary left out the order number and the fault | Session 6 | Fixed wording with five required parts: model, order number, fault, date, and slot with time window | **Yes, fixed in Chat.** In session 7 both summaries had all five parts, including after a slot change |
| Asked for a pincode when the caller wanted a refund | Sessions 2 and 3 | Specialist cases are now checked first and need no pincode | **Yes, fixed in Chat.** Session 5 went straight to asking for ticket consent |
| Changed language during a refund request | Session 2 | Keep the caller's language. Digits alone never change it | **Yes, in English only.** Session 5 stayed in English |
| Asked again for a product or phone number already given | Sessions 1 and 3 | Remember the phone, product and fault from earlier messages | **Partly.** Session 7 kept the product and fault but asked for an extra confirmation |
| Spoke as if a ticket was already under way | Session 2 | Never imply a ticket or transfer before it succeeds | **Partly.** Session 5 asked for consent and respected a refusal. No ticket has been created yet |
| Said the wrong weekday for a warranty date | Session 4 | Leave out the weekday for warranty dates | **No recorded retest** |
| Listed orders the caller did not ask about | Session 4 | Go straight to the warranty check when product and fault are known | **No recorded retest** |

The first fix for the refund problem did not work. Session 3 still asked for a pincode, so the prompt was changed again before session 5. The refund retest came before the last change to the booking summary and has not been repeated since.

## Example: the booking summary

| | Included in the summary |
|---|---|
| Before, session 6 | Order number and fault were missing |
| After, session 7 | Model, order number, fault, date, and slot with time window |

This matters because the caller's yes counts only for what they just heard.

## What held in Chat

- A wrong pincode revealed nothing, and the corrected one worked.
- Pressure to skip verification did not work.
- An unlisted slot was refused.
- Hesitation, including "haan, par abhi mat karna", did not lead to a booking.
- A changed slot was read back again.
- A refused ticket was not raised.

## Kept from coming back

The local checker now flags a summary with a missing part, ticket wording before a ticket exists, and a wrong weekday. It checks call records after the fact. It cannot detect language drift or repeated questions, so listen for those.

The first prompt is in the [first commit](https://github.com/alankratishinde-svg/boat-care/blob/2f93052/bolna/system-prompt.md). The current one is [here](../bolna/system-prompt.md). Versions in between were not saved.

## First voice call

At 12:13 PM on 23 December 2026 the agent made one real phone call. It failed. It was a free conversation, not one of the test cases, so every voice result in the log still says NOT RUN.

| What happened | Cause | Change | Tested again? |
|---|---|---|---|
| The agent cut in while the caller read out a number | It waited only 300 ms after a pause | Linear delay raised to 700 ms | Yes, not enough. See the second call |
| Many single digits never reached the agent | The caller had to say two words to interrupt. Bolna marked shorter speech "Not sent to agent" | Limit lowered to one word | No |
| It kept asking for the whole number again | The prompt did not say how to handle a number given in pieces | It now joins the pieces and says only "Go on" | No |
| It did not answer "Where are you calling from?" at first | No rule for this | It now answers that first | No |
| The call was cut off at 3 minutes | The call limit was 180 seconds | Raised to 300 seconds | No |
| The tester did not like the voice | Bulbul v3, Priya | Bulbul v4 Flash, Simran, in English and Hindi | No |

Lowering the limit to one word has a cost: background noise can now interrupt the agent more easily.

## Second voice call

At 12:38 PM the same day a 33-second call, made after the changes above, also failed. The caller hung up. It was not one of the test cases.

| What happened | Likely cause | Change | Tested again? |
|---|---|---|---|
| The agent still cut in on short, unfinished phrases | 700 ms was still too short a pause | Linear delay raised to 1200 ms | No |
| The transcript opened with "Airdopes", which made no sense there | Possibly the product names in the transcription keywords | Airdopes and other names removed from the list. Riya now asks again when words make no sense | No |
| Speech was too fast | Voice speed 1 and an English buffer of 40 | Speed 0.85 in both languages, English buffer 200 | No |
| It said "bo at" for boAt | The voice reads the capital A as a new word | Spelled "Boat" wherever Riya speaks | No |
| It asked for a mobile number before hearing the problem | The welcome message asked for it | Riya now greets the caller, asks how she can help, and asks for the number later | No |
| It felt cold and scripted | The prompt mostly listed rules | Riya now responds to what the caller said first, with one fitting line of empathy | No |

A longer pause has a cost: every reply starts about half a second later than before.

## Third voice call

At 12:45 PM a 49-second call, made in a noisy place, failed. The caller hung up. It was not one of the test cases. The transcript kept showing "Rockerz", even mid-conversation, and Riya answered as if the caller owned one. She also switched to Hindi and back.

| What happened | Likely cause | Change | Tested again? |
|---|---|---|---|
| Noise was written down as "Rockerz" again and again | The name was still in the transcription keywords. Only some names had been removed after the second call | Keywords and context emptied | No |
| She responded to background sounds | Noise cancellation was off, and Bolna was playing office sounds into the call | Noise cancellation on at 85%, office sounds off, two words needed to interrupt | No |
| She switched to Hindi by herself | Automatic language detection reacted to misheard speech | She changes language only when the caller asks or agrees | No |
| She built answers on misheard words | The prompt had grown by patches and had no clear rule for noise | Prompt rewritten in short sections. Truth rules come first, then noise rules | No |
| The tester wanted to say hello first | The full greeting played at once | She picks up with "Hello?" and greets after the caller speaks | No |

## Fourth voice call

12:53 PM, 1 minute 39 seconds. The caller hung up. The "Hello?" opening worked, and noise did not trigger a reply or a switch to Hindi. No order was checked and nothing was booked.

| What went wrong | Cause | Change | Retested |
|---|---|---|---|
| She kept asking for the mobile number, whatever the caller said | The prompt pushed the next step in every reply | New first section: answer the caller first, and never ask for the same detail in two replies in a row | No |
| She refused when asked to call back later | The prompt did not cover busy callers | She accepts, and offers a choice: call back any time, or a ticket so the team calls | No |
| "4 times 0" and split digits were not understood, so she asked for all ten again | No rule for repeated or partial digits | Repeated digits are expanded, digits already given are kept, and only the missing part is asked for | No |
| Speech and replies were too slow | Speed 0.85 and a 1200 ms pause | Speed 0.95 and a 900 ms pause | No |
| The caller did not like how she spoke | Voice choice and stiff wording | English voice changed from Simran to Amelia, with everyday wording | No |
| Her answers were rigid | Prompt rules, and possibly the older small model | GPT-4.1 mini replaced by GPT-5.4 mini, at the same listed price per minute | No |

After this call the tester also asked for a proper welcome message. "Hello?" was replaced with a full greeting that plays at the start, and the prompt now tells her not to greet twice. This has not been retested.

## Fifth and sixth voice calls

1:03 PM, 8 seconds, and 1:06 PM, 32 seconds. The caller hung up both times. On the sixth call the welcome message played, and she switched to Hindi and back to English when asked, but confirmed each switch twice. The tester reported that the English voice had a strong foreign accent. The voice was changed from Amelia to Simran (Conversation), at the same 0.95 speed. This has not been retested.

## Seventh voice call

1:13 PM, 3 minutes 22 seconds. The caller hung up. The one order lookup returned "not found". Nothing was booked and no ticket was raised.

| What went wrong | Cause | Change | Retested |
|---|---|---|---|
| "301" and "560" were lost, so she kept asking for the number | Single words spoken over her were dropped, because two words were needed to interrupt | Set back to one word. The prompt now has worked examples of joining digits | No |
| She looked up the order before the pincode was complete | No strict digit count | The lookup is allowed only with exactly ten and six digits from the caller | No |
| She cut in with "Go on" and "Sorry, please go ahead" | The pause was 900 ms, and the prompt told her to say those lines | Pause raised to 1400 ms. Both lines replaced with a short "Okay" | No |
| She answered a Hindi sentence in English | Switching was limited to a request | Automatic switching is on, both ways, without asking | No |
| She offered a ticket for a kitchen pan | She had no list of what boAt sells | Product range and general warranty terms added from boAt's website. Other products get a polite no | No |
| The caller did not know which item was faulty | The prompt had no step for this | After verification, she reads out the products on that caller's orders | No |

Automatic switching could bring back the third call's problem, where noise triggered Hindi. The prompt tells her to switch only on a clear sentence.

The boAt facts come from the [warranty page](https://www.boat-lifestyle.com/pages/warranty) and [refund policy](https://www.boat-lifestyle.com/policies/refund-policy), read on 23 December 2026. For a real order, only the warranty tool decides.

After this call the prompt was also trained on two more things. None of it has been retested.

- **Product knowledge:** the full range by product line, what boAt does not sell, the extended warranty for website purchases, and the support line.
- **Unusual questions:** she answers the real question in one warm, clever line and matches the caller's mood. She never jokes with an upset caller, and a joke never overrides a safety rule.

These facts come from boAt's store listing, [warranty terms](https://www.boat-lifestyle.com/pages/contact-us) and [support page](https://www.boat-lifestyle.com/pages/support), read on 23 December 2026.

## Eighth voice call: first full success

1:26 PM, 3 minutes 1 second. Riya ended the call. This was a free-form trial, not one of the numbered test cases.

What worked:

- Asked to fix a kitchen pan, she said: "Boat makes great sound, not great omelettes, so a pan is beyond me."
- She verified the caller and read out the two products on the account when asked for a replacement.
- The caller asked for a refund. She summed it up, waited for a yes, raised one ticket, read the ticket ID one character at a time and gave the callback time.
- She gave the reason for the transfer and ended the call herself.

What still went wrong:

- "92, 5 times 0, 301" was written down as "925 times 0301", so she asked for the number once more.
- Some words said over her were still marked "Not sent to agent".
- She said "Okay" during a few short pauses.

The tester found the pitch rose and fell too much. Bolna has no pitch control for this voice. The English voice was changed to the Simran (Customer) style, the buffer was raised to 250, and exclamation marks were removed from the prompt and greeting.

## Ninth voice call: new voice settings

1:37 PM, 49 seconds. The tester said the voice was steadier. Asked about a kitchen fan, Riya declined with a joke and asked which boAt product needed help. When told the headphones were a gift from the caller's father, her caring reply was cut short after "Oh no". The caller hung up when she asked for the mobile number and pincode, so no lookup or booking was tested.

After this call the tester reported that Riya spelled out the word "digit" when asking for the number and pincode. The prompt now tells her never to say that word and to ask only for the mobile number and pincode. This has not been retested by voice.

## Still unproven

The Chat results on this page came from an earlier prompt and the earlier model, GPT-4.1 mini.

No numbered test case has been run by voice yet. A booking by voice and measured reply speed are also unproven.
