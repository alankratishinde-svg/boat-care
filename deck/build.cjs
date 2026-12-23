// Needs pptxgenjs. Usage: node build.cjs <apply_theme.js> <out.pptx>
const P = require('pptxgenjs'); const { applyTheme } = require(process.argv[2]); const out = process.argv[3];
const path = require('path');
const THEME = { name: 'boAt Care', headFontFace: 'Impact', bodyFontFace: 'Arial', colors: { dk1: '141417', lt1: 'F3F3F4', dk2: '25252B', lt2: 'B9BBC2', accent1: '8C2A31', accent2: 'E58A8E', accent3: '8A8F99', accent4: '2F7D4F', accent5: 'B36B00', accent6: '3A3A42', hlink: 'E58A8E', folHlink: 'B9BBC2' } };
// Inputs for slide 8. Change here and rebuild.
const base = { N: 20000, H: 67, A: 26, e: 0.25, E: 67, F: 50000 }, low = { ...base, H: 40, E: 40, e: 0.5 }, SETUP = 400000;
const save = (x) => x.N * (x.H - x.A - x.e * x.E) - x.F;
const inr = (n) => (n < 0 ? '-' : '') + '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN');
const S = save(base), L = save(low), breakEven = (base.H - base.A - base.F / base.N) / base.E;
console.assert(S === 435000 && L === -170000, S, L);

const p = new P(); p.layout = 'LAYOUT_WIDE'; p.theme = { headFontFace: 'Impact', bodyFontFace: 'Arial' }; p.title = 'boAt Care pitch';
const C = p.SchemeColor, INK = C.text1, WHITE = C.background1, PANEL = C.text2, MUTED = C.background2, RED = C.accent1, HOT = C.accent2;
const legal = 'Mock Mesa School exercise. Not affiliated with or endorsed by boAt.';
p.defineSlideMaster({ title: 'COVER', background: { color: INK }, objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 1.35, w: 7.4, h: 2.9, fontSize: 66, color: WHITE, margin: 0, valign: 'top', align: 'left' }, text: '' } }] });
p.defineSlideMaster({ title: 'CONTENT', background: { color: INK }, slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: MUTED }, objects: [{ text: { text: legal, options: { x: 0.6, y: 7.0, w: 9, h: 0.3, fontSize: 10, color: MUTED, margin: 0 } } }, { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.5, w: 10.4, h: 0.9, fontSize: 36, color: WHITE, margin: 0, valign: 'middle', align: 'left' }, text: '' } }] });
const box = (s, x, y, w, h, fill = PANEL) => s.addShape('roundRect', { x, y, w, h, rectRadius: 0.1, fill: { color: fill } });
// Sound wave: the one motif on every slide.
const wave = (s, x, y, w, h, n, reds = 3) => { const step = w / n; for (let i = 0; i < n; i++) { const k = 0.22 + 0.78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)); s.addShape('roundRect', { x: x + i * step, y: y + (h * (1 - k)) / 2, w: step * 0.5, h: h * k, rectRadius: step * 0.25, fill: { color: i % reds === 0 ? RED : C.accent6 }, objectName: 'Sound wave' }); } };
const T = (s, t, x, y, w, h, o = {}) => s.addText(t, { isTextBox: true, x, y, w, h, fontSize: 15, color: WHITE, margin: 0, valign: 'top', ...o });
const big = (s, t, x, y, w, h, o = {}) => T(s, t, x, y, w, h, { fontFace: '+mj-lt', fontSize: 40, color: HOT, ...o });
const slide = (title, notes) => { const s = p.addSlide({ masterName: 'CONTENT' }); s.addText(title, { placeholder: 'title' }); wave(s, 11.25, 0.55, 1.45, 0.75, 9); s.addNotes(notes); return s; };
const card = (s, x, y, w, h, head, text, o = {}) => { box(s, x, y, w, h, o.fill); T(s, head, x + 0.25, y + 0.2, w - 0.5, 0.45, { fontFace: '+mj-lt', fontSize: o.hs ?? 20 }); T(s, text, x + 0.25, y + 0.75, w - 0.5, h - 0.9, { fontSize: o.fs ?? 15 }); };
const source = (s, t) => T(s, t, 0.6, 6.45, 12.1, 0.45, { fontSize: 10, color: MUTED });
const table = (s, rows, y, colW, o = {}) => s.addTable(rows.map((r, i) => r.map((c, j) => ({ text: c, options: i ? { fill: { color: i % 2 ? PANEL : INK }, bold: j === 0 } : { bold: true, fill: { color: RED } } }))), { x: 0.6, y, w: 12.1, colW, fontSize: 14, color: WHITE, border: { type: 'solid', pt: 0.75, color: C.accent6 }, margin: 0.09, ...o });
const list = (items) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 12 } }));

let s = p.addSlide({ masterName: 'COVER' });
s.addImage({ path: path.join(__dirname, 'img/cover.jpg'), x: 8.333, y: 0, w: 5, h: 7.5, altText: 'Support agent wearing a headset, working on a laptop' });
s.addShape('roundRect', { x: 0.6, y: 0.6, w: 2.75, h: 0.42, rectRadius: 0.2, fill: { color: RED } });
s.addText('LIVE ON THE LINE', { isTextBox: true, x: 0.6, y: 0.6, w: 2.75, h: 0.42, fontSize: 13, bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
s.addText([{ text: 'FAULTY SOUND?', options: { breakLine: true } }, { text: 'ONE CALL', options: { color: HOT } }, { text: ' FIXES IT.' }], { placeholder: 'title' });
T(s, 'Meet Riya, the AI voice agent for boAt warranty replacements', 0.6, 3.75, 7.2, 0.4, { fontSize: 19 });
wave(s, 0.6, 4.4, 7.1, 1.0, 38);
T(s, 'For the Head of Customer Support\nAlankrati Shinde  |  Section B', 0.6, 5.7, 7.2, 0.7, { fontSize: 16 });
T(s, legal + ' Photo is illustrative: Riya is an AI.', 0.6, 6.95, 7.4, 0.3, { fontSize: 10, color: MUTED });
s.addNotes('Riya verifies the caller, checks warranty and is built to book a free pickup in one call. When it cannot, it raises a ticket and says why.');

s = slide('WARRANTY HELP COSTS CRORES AND STILL HURTS', 'The helpline numbers are complaints, not call volume. The volume and cost per call are our estimates and need boAt data.');
box(s, 0.6, 1.75, 5.2, 4.45, RED); big(s, '₹57.5 Cr', 0.95, 2.15, 4.6, 1.3, { fontSize: 72, color: WHITE }); T(s, 'warranty expense in FY26, down from ₹82.6 Cr in FY25 [1]', 0.95, 3.65, 4.4, 0.8, { fontSize: 18 }); wave(s, 0.95, 5.0, 4.4, 0.8, 24, 99);
[['867', 'helpline complaints about repair delays, 1 Jan to 27 Aug 2025 [2]'], ['20,000', 'warranty calls a month (estimate)'], ['₹67', 'cost of one human call (estimate)']].forEach(([n, t], i) => { const x = 6.05 + i * 2.25; box(s, x, 1.75, 2.15, 2.15); big(s, n, x + 0.2, 1.92, 1.85, 0.7, { fontSize: 34 }); T(s, t, x + 0.2, 2.7, 1.8, 1.15, { fontSize: 12 }); });
T(s, [{ text: 'Who calls: ', options: { bold: true, color: HOT } }, { text: 'a buyer whose product has no sound, will not charge, will not pair or drains fast.', options: { breakLine: true } }, { text: 'What they complain about: ', options: { bold: true, color: HOT } }, { text: '486 defective or damaged deliveries, and 414 repair charges or refusals under warranty. [2]', options: { breakLine: true } }, { text: 'What they bought: ', options: { bold: true, color: HOT } }, { text: 'products seen on sale from ₹1,299 earbuds to a ₹10,499 party speaker. [3]' }], 6.05, 4.15, 6.65, 2.05, { paraSpaceAfter: 6, fontSize: 14 });
source(s, '[1] Inc42, boAt FY26 results. [2] National Consumer Helpline, company 2029. [3] boat-lifestyle.com sale prices, not a full range. Volume estimate: about 0.7% of monthly units, from 34 million units sold in FY25 (Outlook Business). Cost estimate: see slide 8.');

s = slide('RIYA RUNS THE CHECKS. PEOPLE MAKE THE CALLS.', 'Calls work for people who would rather speak than type. Hindi and Hinglish support matters here. Humans keep the judgement calls.');
card(s, 0.6, 1.75, 5.95, 3.9, 'RIYA HANDLES', list(['Verifies phone and pincode', 'Finds the order and its status', 'Checks warranty for the exact fault', 'Offers real pickup slots and books one', 'Speaks English, Hindi and Hinglish']), { fs: 18, fill: RED, hs: 24 });
card(s, 6.75, 1.75, 5.95, 3.9, 'PEOPLE KEEP', list(['Products that arrived damaged', 'Wrong items and refunds', 'Upset callers', 'Anyone who asks for a person', 'Exceptions to warranty policy']), { fs: 18, hs: 24 });
T(s, [{ text: 'Why now: ', options: { bold: true, color: HOT } }, { text: 'Bolna lists voice agents from ₹3.68 to ₹5.52 a minute, so a routine call can cost less than a human one.' }], 0.6, 5.9, 12.1, 0.4);
source(s, 'Source: bolna.ai/pricing, pay-as-you-go rates for Value and Standard models.');

s = slide('HEAR HER: A REAL CALL, 1:26 PM TODAY', 'Play the recording. The quotes are excerpts from the Bolna transcript of the eighth trial call. Then show the consent pair.');
[['Can you help me with my kitchen pan?', 0], ['Boat makes great sound, not great omelettes, so a pan is beyond me.', 1], ['You should also give me like a refund.', 0], ['You’d like a refund because both the earbuds and the speaker stopped working. Is that right, and may I raise the ticket?', 1], ['Yeah', 0], ['Your ticket ID is T K T 6 1 4 7. A specialist will call you within 4 hours.', 1]].reduce((y, [t, riya]) => { const h = t.length > 90 ? 0.98 : t.length > 45 ? 0.72 : 0.46, w = t.length < 10 ? 1.1 : t.length < 45 ? 4.3 : 5.3, x = riya ? 0.6 : 7.1 - w; s.addText(t, { shape: 'roundRect', rectRadius: 0.15, x, y, w, h, fill: { color: riya ? RED : PANEL }, color: WHITE, fontSize: 14, valign: 'middle', align: 'left', margin: 8 }); return y + h + 0.08; }, 1.7);
T(s, 'Riya in red. Excerpts from the call transcript, lightly trimmed.', 0.6, 6.1, 6.5, 0.3, { fontSize: 11, color: MUTED });
card(s, 7.45, 1.7, 2.55, 1.55, 'CALL RIYA', '[ADD WEB CALL LINK]', { fs: 12 }); card(s, 10.15, 1.7, 2.55, 1.55, 'RECORDING', '[ADD RECORDING LINK]', { fs: 12 });
card(s, 7.45, 3.4, 5.25, 1.2, '“HAAN, BOOK KAR DO”', 'A clear yes to the summary. One booking.', { fs: 14 });
card(s, 7.45, 4.75, 5.25, 1.35, '“HAAN, PAR EK MINUTE…”', 'Starts with yes, but is not a yes. No booking.', { fs: 14 });
source(s, 'Hesitation led to no booking in local tests and in Bolna Chat. A completed booking has passed only in local tests, not yet by voice. Test caller: 9200000301, pincode 560102.');

s = slide('ONE PATH TO A BOOKING, THREE SAFE EXITS', 'Walk the top row first. Each exit below leaves the caller with a clear next step.');
const line = (x, y, w, h) => s.addShape('line', { x, y, w, h, line: { color: MUTED, width: 1.5, endArrowType: 'triangle' } });
['Verify phone and pincode', 'Ask product and fault', 'Check warranty', 'Offer pickup slots', 'Read back, get a yes', 'Book, read number'].forEach((t, i) => { const x = 0.6 + i * 2.06; box(s, x, 1.8, 1.75, 1.5, i === 5 ? RED : PANEL); big(s, String(i + 1), x + 0.15, 1.88, 0.6, 0.55, { fontSize: 26, color: i === 5 ? WHITE : HOT }); T(s, t, x + 0.15, 2.48, 1.5, 0.7, { fontSize: 14, bold: true }); if (i < 5) line(x + 1.75, 2.55, 0.31, 0); });
[[0, 'Wrong pincode', 'Ask again. Share nothing.'], [2, 'Expired, not covered or open', 'Explain why. Book nothing. Offer a ticket if needed.'], [4, 'Hesitates or changes slot', 'No booking. Read back again.']].forEach(([i, h, b]) => { const x = 0.6 + i * 2.06; line(x + 0.875, 3.3, 0, 0.6); box(s, x, 3.9, 3.81, 1.3); T(s, h, x + 0.2, 4.05, 3.5, 0.35, { bold: true, color: HOT }); T(s, b, x + 0.2, 4.45, 3.45, 0.65, { fontSize: 14 }); });
T(s, [{ text: 'At any point: ', options: { bold: true, color: HOT } }, { text: 'damaged on arrival, wrong item, refund, upset caller or a request for a person goes to a confirmed ticket, the ticket number, a callback time and the reason for the transfer.' }], 0.6, 5.6, 12.1, 0.8);

s = slide('SIX TOOLS ACT. ONE PROMPT DECIDES WHEN.', 'The class key sits only in the Bolna tool settings. The handoff is simulated for this exercise: no call is dialled.');
table(s, [['Layer', 'What is used', 'Job'], ['Speech to text', 'Sarvam Saaras v4', 'Hears English, Hindi and Hinglish'], ['Language model', 'OpenAI GPT-5.4 mini, low reasoning', 'Follows one prompt and picks the tool'], ['Text to speech', 'Sarvam Bulbul v4 Flash, voice Simran', 'Reads IDs one character at a time'], ['Lookup tools', 'verify_customer, get_order_status, check_warranty, get_pickup_slots', 'Read facts from the class API'], ['Action tools', 'book_replacement, raise_ticket', 'Run only after a clear yes'], ['Handoff', 'Ticket, callback time, spoken reason, automatic end', 'Simulated in class. A pilot would connect a real queue']], 1.75, [2.3, 5.4, 4.4]);
T(s, 'Runs on Bolna’s cascaded voice engine. Starts in English and follows the caller into Hindi. Calls end by prompt, after 20 seconds of silence, or at 300 seconds.', 0.6, 5.85, 12.1, 0.6, { color: MUTED });

s = slide('NINE LIVE CALLS TRAINED HER', 'Do not present local tests, Chat or trial calls as passed test cases. Update the last line if numbered cases are run by voice.');
[['9', 'live trial calls, read one by one to fix her'], ['1', 'full success: caller verified, refund ticket raised after a yes'], ['27/27', 'local rule tests pass, with a mock API'], ['7', 'typed Chat sessions. Privacy and consent checks held']].forEach(([n, t], i) => { const x = 0.6 + i * 3.07; box(s, x, 1.7, 2.9, 1.65, i === 1 ? RED : PANEL); big(s, n, x + 0.2, 1.8, 2.5, 0.7, { fontSize: 38, color: i === 1 ? WHITE : HOT }); T(s, t, x + 0.2, 2.55, 2.5, 0.75, { fontSize: 13 }); });
table(s, [['What went wrong on a call', 'What changed'], ['Lost digits and asked for the number again and again', 'One spoken word is now enough to be heard. Digits are joined, never restarted'], ['Cut callers off mid-sentence', 'Pause before replying raised from 0.9 to 1.4 seconds'], ['Heard noise as a product name and drifted into Hindi', 'Keyword hints removed, noise cancellation on, clear noise rules'], ['Offered a ticket for a kitchen pan', 'Taught what boAt sells, what it does not, and how to say so with warmth']], 3.6, [5.2, 6.9], { fontSize: 13, margin: 0.08 });
T(s, [{ text: 'Not proven yet: ', options: { bold: true, color: HOT } }, { text: 'the 13 required cases have not been run by voice, no booking has been completed by voice, and reply time is not measured.' }], 0.6, 5.72, 12.1, 0.55, { fontSize: 14 });
source(s, 'Logs: evidence/IMPROVEMENTS.md, evidence/chat-sessions.csv and eval-set.csv in github.com/alankratishinde-svg/boat-care');

s = slide(`SAVES ABOUT ${inr(S)} A MONTH`, `Savings = N x (H - A - e x E) - F. An escalated call pays for the agent and a human. Base: 20,000 x (67 - 26 - 0.25 x 67) - 50,000. Downside: 20,000 x (40 - 26 - 0.5 x 40) - 50,000.`);
table(s, [['All inputs are estimates', 'Base case', 'Downside'], ['Calls a month', '20,000', '20,000'], ['Human cost per call', inr(base.H), inr(low.H)], ['Agent cost per call, 4 minutes', inr(base.A), inr(low.A)], ['Calls escalated to a human', '25%', '50%'], ['Monthly fixed cost', inr(base.F), inr(low.F)], ['Net monthly saving', inr(S), inr(L)], ['Payback on ' + inr(SETUP) + ' setup', (SETUP / S).toFixed(1) + ' months', 'None']], 1.75, [4.2, 2.1, 2.1], { w: 8.4 });
box(s, 9.25, 1.75, 3.45, 3.9, RED); big(s, `${Math.floor(breakEven * 100)}%`, 9.55, 2.0, 2.9, 1.3, { fontSize: 72, color: WHITE }); T(s, 'escalation is the break-even point in the base case. Above it, the saving disappears. This is the number the pilot must watch.', 9.55, 3.5, 2.9, 1.9, { fontSize: 16 });
T(s, 'Base case assumes 1 in 4 calls still goes to a person.', 0.6, 5.85, 12.1, 0.4, { bold: true, fontSize: 16 });
source(s, 'Human: ₹500 an hour (IndiaMART inbound listing, unverified), 6 minutes a call, 75% occupancy. Agent: ₹5.52 a minute (bolna.ai/pricing; Bolna shows $0.06 a minute for this agent) plus ₹1 telephony (estimate). Fixed and setup costs are estimates.');

s = slide('THREE RISKS, EACH WITH A RULE TO STOP IT', 'The local checker is given bad calls on purpose and flags each one. On Bolna the prompt is the control, so live evidence matters. In the seventh call she did call a lookup with an incomplete pincode; that rule was then tightened.');
table(s, [['Risk', 'What the agent does', 'Evidence so far'], ['Books without real consent', 'Reads back product, order number, fault, date and slot. Books only on a clear yes to that summary.', 'Local pass. Chat: no booking on hesitation. Voice: ticket raised only after a yes; booking not tested'], ['Shares data with the wrong person', 'Says no name or order until phone and pincode match. Uses only that caller’s orders.', 'Local pass. Chat: nothing shared on a wrong pincode. Voice: products named only after verification'], ['Invents an answer when a system fails', 'Uses only tool facts. Retries a lookup once, never a booking. Then offers a ticket.', 'Local pass. Voice: invented no order when the number was not found. Server error not tested']], 1.75, [2.9, 4.8, 4.4], { fontSize: 14, margin: 0.13 });
box(s, 0.6, 5.35, 12.1, 0.95); T(s, [{ text: 'Remaining gap: ', options: { bold: true, color: HOT } }, { text: 'the prompt controls consent on the hosted agent. Before launch, boAt’s booking API should also require a confirmation token.' }], 0.85, 5.5, 11.6, 0.7);

s = slide('GIVE HER FOUR WEEKS AND 5% OF CALLS', 'Targets are proposals. Escalation is excluded from the correct-outcome failure count when a handoff was the right result.');
[['WEEK 1', 'Connect a boAt test system. Staff listen to every call.'], ['WEEK 2', 'Open to 1% of calls in working hours.'], ['WEEK 3', 'Grow to 5%. Fix failures daily.'], ['WEEK 4', 'Hold steady. Measure and decide.']].forEach(([h, b], i) => card(s, 0.6 + i * 3.07, 1.7, 2.9, 1.6, h, b, { fs: 14, fill: i === 3 ? RED : PANEL }));
table(s, [['Measure (proposed)', 'Go', 'Stop'], ['Correct outcome: right result confirmed by the API, out of all completed calls', '90% or more', 'Below 80%'], ['Escalated to a human', '40% or less', 'Above 57%'], ['Bookings without consent or data shared before verification', 'Zero', 'Any one case']], 3.55, [7.3, 2.4, 2.4]);
T(s, 'Sample: at least 400 completed calls. Excluded: dropped calls under 10 seconds. Owners: support lead (decision), engineering (API), QA (call review).', 0.6, 5.4, 12.1, 0.5, { fontSize: 13, color: MUTED });
box(s, 0.6, 6.0, 12.1, 0.75, RED); T(s, 'DECISION NEEDED: A PILOT OWNER AND TEST API ACCESS', 0.85, 6.0, 11.6, 0.75, { fontFace: '+mj-lt', fontSize: 24, valign: 'middle' });

p.writeFile({ fileName: out }).then(() => applyTheme(out, THEME)).then(() => console.log('ok'));
