// Needs pptxgenjs. Usage: node build.cjs <apply_theme.js> <out.pptx>
const P = require('pptxgenjs'); const { applyTheme } = require(process.argv[2]); const out = process.argv[3];
const THEME = { name: 'boAt Care', headFontFace: 'Arial', bodyFontFace: 'Arial', colors: { dk1: '24262B', lt1: 'FFFFFF', dk2: '5D626C', lt2: 'F4F1F1', accent1: 'C4161C', accent2: '24262B', accent3: '8A8F99', accent4: '2F7D4F', accent5: 'B36B00', accent6: 'DEDFE3', hlink: 'C4161C', folHlink: '5D626C' } };
// Inputs for slide 8. Change here and rebuild.
const base = { N: 20000, H: 67, A: 26, e: 0.25, E: 67, F: 50000 }, low = { ...base, H: 40, E: 40, e: 0.5 }, SETUP = 400000;
const save = (x) => x.N * (x.H - x.A - x.e * x.E) - x.F;
const inr = (n) => (n < 0 ? '-' : '') + '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN');
const S = save(base), L = save(low), breakEven = (base.H - base.A - base.F / base.N) / base.E;
console.assert(S === 435000 && L === -170000, S, L);

const p = new P(); p.layout = 'LAYOUT_WIDE'; p.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' }; p.title = 'boAt Care pitch';
const C = p.SchemeColor;
const foot = { text: { text: 'Mock Mesa School exercise. Not affiliated with or endorsed by boAt.', options: { x: 0.6, y: 7.0, w: 9, h: 0.3, fontSize: 10, color: C.text2, margin: 0 } } };
p.defineSlideMaster({ title: 'COVER', background: { color: C.text1 }, objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 2.1, w: 11.5, h: 1.7, fontSize: 48, bold: true, color: C.background1, margin: 0, valign: 'top', align: 'left' }, text: '' } }] });
p.defineSlideMaster({ title: 'CONTENT', background: { color: C.background1 }, slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.text2 }, objects: [foot, { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.45, w: 12.1, h: 1.1, fontSize: 32, bold: true, color: C.text1, margin: 0, valign: 'top', align: 'left' }, text: '' } }] });
const slide = (title, notes) => { const s = p.addSlide({ masterName: 'CONTENT' }); s.addText(title, { placeholder: 'title' }); s.addNotes(notes); return s; };
const T = (s, t, x, y, w, h, o = {}) => s.addText(t, { isTextBox: true, x, y, w, h, fontSize: 15, color: C.text1, margin: 0, valign: 'top', ...o });
const card = (s, x, y, w, h, head, body, o = {}) => { s.addShape('rect', { x, y, w, h, fill: { color: o.fill ?? C.background2 } }); T(s, head, x + 0.2, y + 0.18, w - 0.4, 0.4, { fontSize: 18, bold: true, color: o.color ?? C.text1 }); T(s, body, x + 0.2, y + 0.68, w - 0.4, h - 0.8, { fontSize: o.fs ?? 15, color: o.color ?? C.text1 }); };
const source = (s, t) => T(s, t, 0.6, 6.5, 12.1, 0.42, { fontSize: 10, color: C.text2 });
const table = (s, rows, y, colW, o = {}) => s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: i ? {} : { bold: true, color: C.background1, fill: { color: C.text1 } } }))), { x: 0.6, y, w: 12.1, colW, fontSize: 14, color: C.text1, border: { type: 'solid', pt: 0.75, color: C.accent6 }, margin: 0.09, ...o });

let s = p.addSlide({ masterName: 'COVER' });
s.addText('One call to replace a faulty boAt product', { placeholder: 'title' });
T(s, 'Riya, a voice agent for warranty replacements', 0.6, 4.0, 11, 0.5, { fontSize: 22, color: C.background1 });
T(s, 'For the Head of Customer Support\nAlankrati Shinde  |  Section [ADD SECTION]', 0.6, 5.0, 11, 0.8, { fontSize: 16, color: C.background1 });
T(s, 'Mock Mesa School exercise. Not affiliated with or endorsed by boAt.', 0.6, 6.8, 11, 0.3, { fontSize: 11, color: C.accent6 });
s.addNotes('Riya verifies the caller, checks warranty and books a free pickup in one call. When it cannot, it raises a ticket and says why.');

s = slide('Warranty help is a cost and a public complaint', 'The helpline numbers are complaints, not call volume. The volume and cost per call are our estimates and need boAt data.');
[['₹57.5 Cr', 'warranty expense in FY26, down from ₹82.6 Cr in FY25 [1]'], ['867', 'helpline complaints about repair delays, 1 Jan to 27 Aug 2025 [2]'], ['20,000', 'warranty calls a month (estimate)'], ['₹67', 'cost of one human call (estimate)']].forEach(([n, t], i) => { const x = 0.6 + i * 3.1; s.addShape('rect', { x, y: 1.8, w: 2.8, h: 2.3, fill: { color: C.background2 } }); T(s, n, x + 0.2, 2.0, 2.5, 0.7, { fontSize: 32, bold: true, color: C.accent1 }); T(s, t, x + 0.2, 2.8, 2.4, 1.2, { fontSize: 14 }); });
T(s, [{ text: 'Who calls: ', options: { bold: true } }, { text: 'a buyer whose product has no sound, will not charge, will not pair or drains fast.', options: { breakLine: true } }, { text: 'What they complain about: ', options: { bold: true } }, { text: 'the same helpline page lists 486 defective or damaged deliveries and 414 repair charges or refusals under warranty. [2]', options: { breakLine: true } }, { text: 'What they bought: ', options: { bold: true } }, { text: 'products seen on sale from ₹1,299 earbuds to a ₹10,499 party speaker. [3]' }], 0.6, 4.4, 12.1, 1.6, { paraSpaceAfter: 6 });
source(s, '[1] Inc42, boAt FY26 results. [2] National Consumer Helpline, company 2029. [3] boat-lifestyle.com sale prices, not a full range. Volume estimate: about 0.7% of monthly units, from 34 million units sold in FY25 (Outlook Business). Cost estimate: see slide 8.');

s = slide('The checks are fixed, so a voice agent can do them', 'Calls work for people who would rather speak than type. Hindi and Hinglish support matters here. Humans keep the judgement calls.');
card(s, 0.6, 1.8, 5.85, 4.2, 'Riya handles', [['Verifies phone and pincode'], ['Finds the order and its status'], ['Checks warranty for the exact fault'], ['Offers real pickup slots and books one'], ['Speaks English, Hindi and Hinglish']].map(([t], i) => ({ text: t, options: { bullet: true, breakLine: i < 4, paraSpaceAfter: 12 } })), { fs: 20 });
card(s, 6.85, 1.8, 5.85, 4.2, 'People keep', ['Products that arrived damaged', 'Wrong items and refunds', 'Upset callers', 'Anyone who asks for a person', 'Exceptions to warranty policy'].map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < 4, paraSpaceAfter: 12 } })), { fs: 20, fill: C.text1, color: C.background1 });
T(s, 'Why now: Bolna lists voice agents from ₹3.68 to ₹5.52 a minute, so a routine call can cost less than a human one.', 0.6, 6.12, 12.1, 0.35);
source(s, 'Source: bolna.ai/pricing, pay-as-you-go rates for Value and Standard models.');

s = slide('Hear it: a full call, and a caller who hesitates', 'Play the 60-second recording. Then show the consent pair. Same order, fault and slot. Only the answer differs.');
card(s, 0.6, 1.8, 5.85, 1.9, 'Call Riya', '[ADD WEB CALL LINK]\nTest caller: 9200000301, pincode 560102');
card(s, 6.85, 1.8, 5.85, 1.9, '60-second recording', '[ADD RECORDING LINK]\nHappy path, first successful live call');
card(s, 0.6, 4.0, 5.85, 2.2, '“Haan, book kar do”', 'A clear yes to the summary.\nOne booking. The replacement number is read out.');
card(s, 6.85, 4.0, 5.85, 2.2, '“Haan, par ek minute, abhi book mat karna”', 'Starts with yes, but is not a yes.\nNo booking.', { fill: C.text1, color: C.background1 });
source(s, 'Hesitation led to no booking in local tests and in Bolna Chat. The booking itself has passed only in local tests. Voice result: [ADD CASES 1 AND 14].');

s = slide('One path to a booking, three safe exits', 'Walk the top row first. Each exit below leaves the caller with a clear next step.');
const step = (t, x, y, w, o = {}) => s.addText(t, { shape: 'rect', x, y, w, h: 0.95, fill: { color: o.fill ?? C.background2 }, color: o.color ?? C.text1, fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 4 });
const line = (x, y, w, h) => s.addShape('line', { x, y, w, h, line: { color: C.text2, width: 1.5, endArrowType: 'triangle' } });
['Verify phone and pincode', 'Ask product and fault', 'Check warranty', 'Offer pickup slots', 'Read back, get a yes', 'Book, read number'].forEach((t, i) => { const x = 0.6 + i * 2.06; step(t, x, 2.1, 1.75, i === 5 ? { fill: C.accent1, color: C.background1 } : {}); if (i < 5) line(x + 1.75, 2.575, 0.31, 0); });
[[0, 'Wrong pincode', 'Ask again. Share nothing.'], [2, 'Expired, not covered or already open', 'Explain why. Book nothing. Offer a ticket if needed.'], [4, 'Hesitates or changes slot', 'No booking. Read back again.']].forEach(([i, h, b]) => { const x = 0.6 + i * 2.06; line(x + 0.875, 3.05, 0, 0.75); s.addShape('rect', { x, y: 3.8, w: 3.8, h: 1.3, fill: { color: C.background2 } }); T(s, h, x + 0.15, 3.92, 3.5, 0.35, { bold: true, fontSize: 14 }); T(s, b, x + 0.15, 4.3, 3.5, 0.7, { fontSize: 14 }); });
T(s, [{ text: 'At any point: ', options: { bold: true } }, { text: 'damaged on arrival, wrong item, refund, upset caller or a request for a person goes to a confirmed ticket, the ticket number, a callback time and the reason for the transfer.' }], 0.6, 5.5, 12.1, 0.8);

s = slide('Six tools act, and the prompt decides when', 'The class key sits only in the Bolna tool settings. The handoff is simulated for this exercise: no call is dialled.');
table(s, [['Layer', 'What is used', 'Job'], ['Speech to text', 'Sarvam Saaras v4', 'Hears English, Hindi and Hinglish'], ['Language model', 'OpenAI GPT-5.4 mini, low reasoning', 'Follows one prompt and picks the tool'], ['Text to speech', 'Sarvam Bulbul v4 Flash, voice Simran', 'Reads IDs one character at a time'], ['Lookup tools', 'verify_customer, get_order_status, check_warranty, get_pickup_slots', 'Read facts from the class API'], ['Action tools', 'book_replacement, raise_ticket', 'Run only after a clear yes'], ['Handoff', 'Ticket, callback time, spoken reason, automatic end', 'Simulated in class. A pilot would connect a real queue']], 1.8, [2.3, 5.4, 4.4]);
T(s, 'Runs on Bolna’s cascaded voice engine. Starts in English and follows the caller into Hindi. Calls end by prompt, after 20 seconds of silence, or at 300 seconds.', 0.6, 5.75, 12.1, 0.6);

s = slide('Chat tests fixed the summary; voice calls decide', 'Chat found that the booking summary lacked the order number and fault. After a prompt change, both summaries in the final session had all five details. Replace every NOT RUN cell with the result from Call History. Do not present local tests or Chat as voice calls.');
const live = ['1 Happy path', '2 Wrong pincode', '3 Unknown phone', '4 Expired', '5 Not covered', '6 Not delivered', '7 Already open', '8 No pickup', '9 Unlisted slot', '10 No clear yes', '11 Handoff (5 types)', '12 Slow reply', '13 Server error'];
const cells = [...live, 'Voice calls passed', 'Median latency', 'Worst latency']; const res = [...live.map(() => 'NOT RUN'), '[ADD] of 13', '[ADD] ms', '[ADD] ms'];
table(s, [['Voice call', 'Result', 'Voice call', 'Result'], ...Array.from({ length: 8 }, (_, i) => [cells[i], res[i], cells[i + 8], res[i + 8]])], 1.8, [3.9, 2.15, 3.9, 2.15], { fontSize: 14, margin: 0.07 });
T(s, [{ text: 'Bolna Chat, typed: ', options: { bold: true } }, { text: '7 sessions, 16 lookups, no bookings or tickets. Privacy and consent checks held.', options: { breakLine: true } }, { text: 'Found and fixed in Chat: ', options: { bold: true } }, { text: 'the summary lacked order number and fault. The final session had both, twice.', options: { breakLine: true } }, { text: 'Local rule tests: ', options: { bold: true } }, { text: '27 of 27 pass with scripted callers and a mock API.' }], 0.6, 5.25, 12.1, 1.1, { paraSpaceAfter: 4 });
source(s, 'Latency: caller stops speaking to first agent audio. Sample size: [ADD]. Full log: eval-set.csv. Chat log: evidence/chat-sessions.csv.');

s = slide(`Saves about ${inr(S)} a month if 1 in 4 calls escalate`, `Savings = N x (H - A - e x E) - F. An escalated call pays for the agent and a human. Base: 20,000 x (67 - 26 - 0.25 x 67) - 50,000. Downside: 20,000 x (40 - 26 - 0.5 x 40) - 50,000.`);
table(s, [['All inputs are estimates', 'Base case', 'Downside'], ['Calls a month', '20,000', '20,000'], ['Human cost per call', inr(base.H), inr(low.H)], ['Agent cost per call, 4 minutes', inr(base.A), inr(low.A)], ['Calls escalated to a human', '25%', '50%'], ['Monthly fixed cost', inr(base.F), inr(low.F)], ['Net monthly saving', inr(S), inr(L)], ['Payback on ' + inr(SETUP) + ' setup', (SETUP / S).toFixed(1) + ' months', 'None']], 1.8, [5.5, 3.3, 3.3]);
T(s, `The saving disappears above about ${Math.floor(breakEven * 100)}% escalation in the base case. That is the number the pilot must watch.`, 0.6, 5.55, 12.1, 0.6, { bold: true, fontSize: 16 });
source(s, 'Human: ₹500 an hour (IndiaMART inbound listing, unverified), 6 minutes a call, 75% occupancy. Agent: ₹5.52 a minute (bolna.ai/pricing; Bolna shows $0.06 a minute for this agent) plus ₹1 telephony (estimate). Fixed and setup costs are estimates.');

s = slide('Three risks, each with a rule that stops it', 'The local checker is given bad calls on purpose and flags each one. On Bolna the prompt is the control, so live evidence matters.');
table(s, [['Risk', 'What the agent does', 'Evidence so far'], ['Books without real consent', 'Reads back product, order number, fault, date and slot. Books only on a clear yes to that summary.', 'Local pass. Chat: no booking on hesitation. Voice: [ADD]'], ['Shares data with the wrong person', 'Says no name or order until phone and pincode match. Uses only that caller’s orders.', 'Local pass. Chat: nothing shared on a wrong pincode. Voice: [ADD]'], ['Invents an answer when a system fails', 'Uses only tool facts. Retries a lookup once, never a booking. Then offers a ticket.', 'Local pass. Not covered in Chat. Voice: [ADD]']], 1.8, [3.1, 5.4, 3.6], { fontSize: 15, margin: 0.13 });
T(s, 'Remaining gap: the prompt controls consent on the hosted agent. Before launch, boAt’s booking API should also require a confirmation token.', 0.6, 5.5, 12.1, 0.7, { bold: true });

s = slide('Approve a four-week pilot on 5% of warranty calls', 'Targets are proposals. Escalation is excluded from the correct-outcome failure count when a handoff was the right result.');
[['Week 1', 'Connect a boAt test system. Staff listen to every call.'], ['Week 2', 'Open to 1% of calls in working hours.'], ['Week 3', 'Grow to 5%. Fix failures daily.'], ['Week 4', 'Hold steady. Measure and decide.']].forEach(([h, b], i) => card(s, 0.6 + i * 3.1, 1.8, 2.8, 1.75, h, b));
table(s, [['Measure (proposed)', 'Go', 'Stop'], ['Correct outcome: right result confirmed by the API, out of all completed calls', '90% or more', 'Below 80%'], ['Escalated to a human', '40% or less', 'Above 57%'], ['Bookings without consent or data shared before verification', 'Zero', 'Any one case']], 3.85, [7.3, 2.4, 2.4]);
T(s, 'Sample: at least 400 completed calls. Excluded: dropped calls under 10 seconds. Owners: support lead (decision), engineering (API), QA (call review).', 0.6, 5.65, 12.1, 0.5, { fontSize: 14 });
T(s, 'Decision needed: a pilot owner and test API access.', 0.6, 6.3, 12.1, 0.4, { bold: true, fontSize: 18, color: C.accent1 });

p.writeFile({ fileName: out }).then(() => applyTheme(out, THEME)).then(() => console.log('ok'));
