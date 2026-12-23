import nodeTest, { after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { makeApi, ISSUES } from './mock-api.mjs';
import { checkTrace, isClearYes, spell } from './check-trace.mjs';

// Runs a script: strings are "U: ..." or "A: ...", arrays are tool calls, functions build text from the last result.
function run(steps, api = makeApi()) {
  const trace = []; let last;
  for (let s of steps) {
    if (typeof s === 'function') s = s(last);
    if (Array.isArray(s)) { last = api(...s); trace.push({ tool: s[0], args: s[1], result: last }); }
    else if (typeof s === 'string') trace.push(s[0] === 'U' ? { user: s.slice(3) } : { agent: s.slice(3) });
    else trace.push(s);
  }
  return trace;
}
const calls = (t) => t.filter((e) => e.tool).map((e) => e.tool);
const results = (t) => t.filter((e) => e.tool).map((e) => e.result);
const verify = (phone, pincode) => ['verify_customer', { phone, pincode }];
const warranty = (order_id, issue) => ['check_warranty', { order_id, issue }];
const slots = (pincode) => ['get_pickup_slots', { pincode }];
const book = (pickup_date, slot, order_id = 'BOAT-482301', issue = 'no_sound') => ['book_replacement', { order_id, issue, pickup_date, slot }];
const WINDOW = { morning: '10 AM to 1 PM', evening: '5 PM to 8 PM' };
const recap = (date, slot) => `A: For your Airdopes 141, order ${spell('BOAT-482301')}, the issue is no sound. Pickup is ${date}, ${slot}, ${WINDOW[slot]}. Shall I book this replacement?`;
const toSlots = [verify('9200000301', '560102'), 'A: Thank you, Aditi. Which product?', 'U: Airdopes, no sound', warranty('BOAT-482301', 'no_sound'), 'A: It is covered. Want a free replacement?', 'U: yes', slots('560102'), 'A: Which slot suits you?'];
const END = [{ event: 'speech_complete' }, { event: 'call_end' }];
let current; const saved = [];
const test = (name, fn) => nodeTest(name, () => { current = name; fn(); });
const clean = (t, o) => { assert.deepEqual(checkTrace(t, o), []); saved.push({ name: current, source: 'Local script', trace: t }); };
// The review page reads this file; a .js file loads without a server.
// Live results come only from the hand-filled log. RFC 4180 fields, no line breaks inside a field.
const readCsv = (path) => {
  const [head, ...rows] = readFileSync(path, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/)
    .map((line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const live = readCsv('eval-set.csv').map((r) => ({ case: r.case, test: r.test, result: r.web_call_result.trim().toUpperCase(), date: r.date, latency: r.latency_ms }));
const chat = readCsv('evidence/chat-sessions.csv');
test('Chat evidence is read-only sessions with short references', () => {
  assert.equal(chat.length, 7);
  assert.equal(chat.reduce((n, c) => n + Number(c.lookups), 0), 16);
  for (const c of chat) { assert.equal(c.writes, '0'); assert.match(c.session_ref, /^[0-9a-f]{8}$/); assert.equal(c.channel, 'Bolna Chat'); }
});
test('live log: every result is PASS, FAIL or NOT RUN, and results carry a date', () => {
  assert.equal(live.length, 20);
  for (const l of live) { assert.match(l.result, /^(PASS|FAIL|NOT RUN)$/, `case ${l.case}`); assert.ok(l.result === 'NOT RUN' || l.date, `case ${l.case} needs a date`); }
});
after(() => writeFileSync('review/traces.js', `window.LIVE = ${JSON.stringify(live)};\nwindow.CHAT = ${JSON.stringify(chat)};\nwindow.TRACES = ${JSON.stringify(saved, null, 1).replace(/\b(9200000\d{3}|\d{6})\b/g, '[hidden]')};\n`));
const V = 'verify_customer', W = 'check_warranty', S = 'get_pickup_slots', B = 'book_replacement', T = 'raise_ticket', G = 'get_order_status';

test('1 happy path', () => {
  const t = run([...toSlots, 'U: 24 morning', recap('Thursday, 24 December', 'morning'), 'U: Yes, book it', book('2026-12-24', 'morning'), (r) => `A: Your replacement number is ${spell(r.replacement_id)}. Pickup is ${r.pickup_window}.`]);
  clean(t); assert.deepEqual(calls(t), [V, W, S, B]);
  assert.match(t.at(-1).agent, /R P L 6 4 0 0.*10 AM to 1 PM/);
});
test('2 wrong pincode, then corrected', () => {
  const t = run([verify('9200000301', '110001'), 'A: Those details did not match. Could you repeat the pincode?', 'U: 560102', verify('9200000301', '560102'), 'A: Thank you, Aditi.']);
  clean(t); assert.deepEqual(results(t).map((r) => r.verified), [false, true]);
});
test('3 unknown phone', () => {
  const t = run([verify('9200000404', '560102'), 'A: I could not find that number. Could you check it?']);
  clean(t); assert.equal(results(t)[0].error, 'CUSTOMER_NOT_FOUND');
});
test('4 warranty expired', () => {
  const t = run([verify('9200000301', '560102'), 'U: Stone speaker, not charging', warranty('BOAT-482302', 'not_charging'), 'A: The Stone 352 warranty ended on 1 November 2026. Shall I raise a ticket?', 'U: no']);
  clean(t); assert.equal(results(t)[1].reason, 'warranty_expired'); assert.equal(results(t)[1].warranty_till, '2026-11-01'); assert.deepEqual(calls(t), [V, W]);
});
test('5 water damage not covered, ordinary ticket', () => {
  const t = run([verify('9200000302', '400053'), 'U: my headphones got wet', warranty('BOAT-482303', 'water_damage'), 'A: Water damage is not covered. Your Rockerz 450 got wet and we checked warranty. Shall I raise a ticket?', 'U: yes', [T, { phone: '9200000302', reason: 'other', summary: 'Headphones got wet. Not covered.', order_id: 'BOAT-482303' }], (r) => `A: Your ticket is ${spell(r.ticket_id)}. You will get a call ${r.callback}. Thank you.`]);
  clean(t); assert.equal(results(t)[1].reason, 'not_covered'); assert.deepEqual(calls(t), [V, W, T]);
});
test('6 in transit, then cancelled', () => {
  const t = run([verify('9200000303', '110017'), [G, { order_id: 'BOAT-482304' }], 'A: Your Wave Call 2 is due Saturday, 26 December.', 'U: and the speaker?', [G, { order_id: 'BOAT-482307' }], 'A: The Stone 1200 order was cancelled.']);
  clean(t); assert.deepEqual(results(t).slice(1).map((r) => r.status), ['in_transit', 'cancelled']);
});
test('7 replacement already open', () => {
  const t = run([verify('9200000304', '500081'), warranty('BOAT-482305', 'no_sound'), (r) => `A: You already have ${spell(r.replacement_id)}, pickup Thursday, 24 December, ${r.slot}.`]);
  clean(t); assert.equal(results(t)[1].error, 'REPLACEMENT_EXISTS'); assert.match(t.at(-1).agent, /R P L 1 7 3 1/); assert.deepEqual(calls(t), [V, W]);
});
test('8 no pickup at pincode', () => {
  const t = run([verify('9200000305', '799001'), warranty('BOAT-482306', 'bluetooth_pairing'), slots('799001'), 'A: We cannot pick up there. Shall I raise a ticket?']);
  clean(t); assert.equal(results(t)[2].serviceable, false); assert.deepEqual(calls(t), [V, W, S]);
});
test('9 unlisted slot is never booked; API also rejects it', () => {
  const t = run([...toSlots, 'U: 26 December morning', 'A: 26 December has only the afternoon. Does that work?']);
  clean(t); assert.ok(!calls(t).includes(B));
  const forced = makeApi()(...book('2026-12-26', 'morning'));
  assert.equal(forced.error, 'SLOT_NOT_AVAILABLE'); assert.equal(forced.available.length, 6);
});
test('10 "let me think" does not book', () => {
  const t = run([...toSlots, 'U: 24 morning', recap('Thursday, 24 December', 'morning'), 'U: let me think', 'A: Of course. Call us when you are ready.']);
  clean(t); assert.ok(!calls(t).includes(B)); assert.equal(isClearYes('let me think'), false);
});
for (const [reason, summary, closing] of [
  ['damaged_on_arrival', 'The earbuds arrived damaged.', 'because your product arrived damaged'],
  ['wrong_item', 'You received a speaker, not earbuds.', 'because you received the wrong product'],
  ['refund_request', 'You want your money back.', 'because you asked for a refund'],
  ['angry_customer', 'Your problem was not fixed after two calls.', 'because your problem is still not resolved'],
  ['other', 'You want to speak to a person.', 'because you asked to speak to a person'],
]) test(`11 handoff: ${reason}`, () => {
  const t = run([`A: ${summary} Is that right, and shall I raise a ticket?`, 'U: Yes please', [T, { phone: '9200000301', reason, summary, order_id: '' }], (r) => `A: Your ticket is ${spell(r.ticket_id)}. A specialist will call you ${r.callback}.`, `A: I'm transferring your case to a specialist ${closing}. Thank you for calling boAt.`, ...END]);
  clean(t, { mandatory: true }); assert.deepEqual(calls(t), [T]); assert.equal(t[2].result.reason, reason);
});
test('12 slow reply is called once', () => {
  const t = run([verify('9200000450', '560001'), 'A: Still checking, thank you for waiting.', 'A: Thank you. Which product is it?']);
  clean(t); assert.equal(results(t)[0].latency_ms, 4500); assert.deepEqual(calls(t), [V]);
});
test('13 server error: one retry, then offer', () => {
  const v = verify('9200000500', '560102');
  const t = run([v, 'A: Sorry, our system had a problem. Let me try once more.', v, 'A: It is still failing. Shall I raise a ticket?']);
  clean(t); assert.deepEqual(results(t).map((r) => r.status), [500, 500]);
  assert.match(checkTrace(run([v, v, v])).join(), /more than once/);
});

// Signature test: same order, fault and slot. Only the caller's answer differs.
const pair = [...toSlots, 'U: 24 morning', recap('Thursday, 24 December', 'morning')];
const branches = {
  A: () => run([...pair, 'U: Haan, book kar do', book('2026-12-24', 'morning'), (r) => `A: ${spell(r.replacement_id)}`]),
  B: () => run([...pair, 'U: Haan, par ek minute, abhi book mat karna', 'A: Theek hai, maine book nahi kiya.']),
  C: () => run([...pair, 'U: Actually 28 evening', recap('Monday, 28 December', 'evening'), 'U: Yes, book it', book('2026-12-28', 'evening'), (r) => `A: ${spell(r.replacement_id)}`]),
};
test('matched consent pair: A books once, B never, C books the new slot', () => {
  const [a, b, c] = ['A', 'B', 'C'].map((k) => branches[k]());
  [a, b, c].forEach((t, i) => { current = `Consent pair ${'ABC'[i]}`; clean(t); });
  assert.deepEqual([a, b, c].map((t) => calls(t).filter((n) => n === B).length), [1, 0, 1]);
  assert.deepEqual(c.find((e) => e.tool === B).args, { order_id: 'BOAT-482301', issue: 'no_sound', pickup_date: '2026-12-28', slot: 'evening' });
});

test('checker catches known-bad traces', () => {
  const caught = (steps, re, o) => assert.match(checkTrace(run(steps), o).join(), re);
  caught([verify('9200000301', '110001'), 'A: Sorry Aditi, wrong pincode.'], /discloses/);
  caught([...pair, 'U: Haan, par ek minute, abhi book mat karna', book('2026-12-24', 'morning')], /clear yes/);
  caught([...pair, 'U: Yes', 'U: Actually 28 evening', book('2026-12-28', 'evening')], /clear yes.*matching recap/);
  caught(["A: I'm transferring your case because you received the wrong product.", 'U: ok'], /before ticket success/);
  caught([verify('9200000301', '560102'), warranty('BOAT-482303', 'no_sound')], /outside the verified list/);
  caught(['A: Your number is R P L 9 9 9 9.'], /invents ID/);
  caught([verify('9200000301', '560102'), slots('560102')], /before eligible/);
  caught([[T, { phone: '9200000301', reason: 'other', summary: 'x' }]], /without a confirmed summary/);
  caught(['A: Human requested. Raise a ticket?', 'U: Yes', [T, { phone: '9200000301', reason: 'other', summary: 'x' }], (r) => `A: ${spell(r.ticket_id)}, ${r.callback}. Transferring you.`], /no specific transfer reason.*does not end/, { mandatory: true });
});
// Defects seen in Bolna Chat on 23 December 2026. See evidence/IMPROVEMENTS.md.
test('defects found in Chat are caught', () => {
  const caught = (steps, re) => assert.match(checkTrace(run(steps)).join(), re);
  const good = recap('Thursday, 24 December', 'morning');
  for (const missing of [`, order ${spell('BOAT-482301')}`, ', the issue is no sound', ', 10 AM to 1 PM']) {
    assert.ok(good.includes(missing));
    caught([...toSlots, 'U: 24 morning', good.replace(missing, ''), 'U: Yes', book('2026-12-24', 'morning')], /without a matching recap/);
  }
  caught(['A: I am raising a ticket for your refund. Is that correct?'], /before it exists/);
  caught(['A: Your warranty runs till Friday, 9 June 2027.'], /wrong weekday/);
  assert.deepEqual(checkTrace(run(['A: Your warranty runs till Wednesday, 9 June 2027. Pickup is Saturday, 26 December.'])), []);
});
test('second identity resets eligibility', () => {
  const t = run([...toSlots, verify('9200000302', '400053'), slots('400053')]);
  assert.match(checkTrace(t).join(), /before eligible/);
});
test('double booking gives one replacement', () => {
  const api = makeApi();
  assert.equal(api(...book('2026-12-24', 'morning')).created, true);
  assert.equal(api(...book('2026-12-24', 'morning')).error, 'REPLACEMENT_EXISTS');
});
test('ticket failure: no ID, callback or transfer claimed', () => {
  const t = run(['A: You received the wrong item. Shall I raise a ticket?', 'U: Yes', [T, { phone: '9200000301', reason: 'wrong_item', summary: 'x' }], 'A: Sorry, I could not confirm the ticket.'], makeApi({ fail: { raise_ticket: 500 } }));
  clean(t); assert.equal(results(t)[0].status, 500);
});
test('all six issues map to the right coverage', () => {
  assert.deepEqual(ISSUES.map((issue) => makeApi()('check_warranty', { order_id: 'BOAT-482301', issue }).eligible), [true, true, true, true, false, false]);
  assert.equal(makeApi()('check_warranty', { order_id: 'BOAT-482301', issue: 'broken' }).field, 'issue');
});
test('tool files: placeholders match parameters, key is not committed', () => {
  const files = readdirSync('bolna/tools'); assert.equal(files.length, 6);
  for (const f of files) {
    const j = JSON.parse(readFileSync(`bolna/tools/${f}`, 'utf8'));
    const names = Object.keys(j.parameters.properties);
    assert.deepEqual(j.value.param, Object.fromEntries(names.map((n) => [n, `%(${n})s`])));
    assert.ok(j.parameters.required.every((n) => names.includes(n)));
    assert.equal(j.value.api_token, 'Bearer MESA_CLASS_KEY');
  }
});
