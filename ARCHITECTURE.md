# Architecture

```mermaid
flowchart LR
  Caller <-->|web call| Bolna
  subgraph Bolna[Bolna agent]
    STT[Sarvam Saaras v4] --> LLM[GPT-5.4 mini + system prompt] --> TTS[Sarvam Bulbul v4 Flash, Amelia / Simran]
  end
  LLM -->|six tools over HTTPS| API[Class mock API]
```

The language model follows one [system prompt](bolna/system-prompt.md) and calls the class API directly. Nothing in this repository sits in the live call path. The dashboard and tests only review calls.

The agent uses Bolna's cascaded voice engine: speech to text, then the language model, then text to speech. Temperature is 0.2. The call ends by prompt, after 20 seconds of silence, or at 300 seconds. All settings are in [bolna/SETUP.md](bolna/SETUP.md).

## Call flow

Specialist cases are checked first. They skip verification and need only a mobile number.

```mermaid
flowchart TD
  Z[Listen to the whole message] -->|specialist case| Q
  Z -->|order or warranty| A
  A[Phone and pincode] --> B[verify_customer]
  B -->|no match| A
  B -->|verified| C{What does the caller need?}
  C -->|Where is my order| D[get_order_status]
  C -->|Faulty product| E[check_warranty]
  E -->|not eligible| T[Offer a ticket]
  E -->|already open| X[Read the existing replacement]
  E -->|eligible| F[get_pickup_slots]
  F -->|no pickup here| T
  F --> G[Read back model, order number, fault, date, slot and time]
  G -->|clear yes| H[book_replacement]
  G -->|anything else| N[No booking]
  H --> R[Read the replacement number and pickup window]
  T -->|clear yes| K[raise_ticket]
  Q[Arrived damaged, wrong item, refund, upset caller or asks for a person: confirm a short summary]
  Q -->|clear yes| K
  K --> L[Read the ticket number and callback time]
  L -->|specialist cases| M[Say the transfer reason, then the call ends]
```

## Tools

| Tool | Request | Runs when |
|---|---|---|
| `verify_customer` | GET `/d2c/customers` | Phone and pincode are both known |
| `get_order_status` | GET `/d2c/orders` | A verified caller asks about an order |
| `check_warranty` | GET `/d2c/warranty` | The order and the fault are known |
| `get_pickup_slots` | GET `/d2c/pickup-slots` | The API says the order is eligible |
| `book_replacement` | POST `/d2c/replacements` | Clear yes to the read-back |
| `raise_ticket` | POST `/d2c/tickets` | Clear yes to the summary |

## Safeguards

| Risk | Rule | Enforced by |
|---|---|---|
| Sharing data with the wrong person | Nothing is shared before verification. Only that caller's orders are used | Prompt; checked in tests |
| Booking without consent | An earlier yes, a slot choice or a hesitant yes does not count | Prompt; checked in tests |
| Inventing facts | Only facts returned by tools are spoken | Prompt; checked in tests |
| Duplicate actions | Bookings and tickets are never retried. A failed lookup is retried once | Prompt; the API also rejects a second replacement |

The hosted agent relies on its prompt for these rules. The local checker finds violations in a call record. It cannot block a live call.

## Handoff

The handoff is simulated, as the exam team specified. The agent creates a ticket, says why the case is being transferred, and the call ends. It never dials anyone. The written brief mentions Transfer Call in case 11. The exam team's clarification replaces that.
