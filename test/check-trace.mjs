// Audits a call trace against the brief's rules. Works on local scripts and on transcripts copied from Bolna.
// Events: {user}, {agent}, {tool,args,result}, {event:'speech_complete'|'call_end'}
import { CUSTOMERS, ORDERS } from './mock-api.mjs';

const NO = /\b(but|wait|think|not|don'?t|no|par|lekin|ruk\w*|minute|mat|nahi\w*|baad|sochn?e?)\b/i;
const YES = /^\W*(yes|yeah|yep|sure|haan|haanji|ji|book it|go ahead|please do)\b/i;
// shortcut: keyword list, not language understanding; review by ear any live call it flags or clears.
export const isClearYes = (t = '') => YES.test(t) && !NO.test(t);

const MANDATORY = ['damaged_on_arrival', 'wrong_item', 'refund_request', 'angry_customer'];
const REASON_WORDS = { damaged_on_arrival: /damaged|toota/i, wrong_item: /wrong|galat/i, refund_request: /refund|money back|paise/i, angry_customer: /unresolved|not resolved|still|water damage/i, other: /asked (for|to)|baat karne/i };
const ISSUE_WORDS = { no_sound: /sound|audio|awaaz/i, not_charging: /charg/i, bluetooth_pairing: /pair|connect/i, battery_drain: /battery/i };
export const spell = (id) => id.replace('-', '').split('').join(' ');
const WINDOWS = { morning: '10 AM to 1 PM', afternoon: '1 PM to 5 PM', evening: '5 PM to 8 PM' };
// A date with no year is a 2026 pickup date.
const wrongWeekday = (t) => [...t.matchAll(/(Sun|Mon|Tues|Wednes|Thurs|Fri|Satur)day,? (\d{1,2}) ([A-Z][a-z]+)(?: (\d{4}))?/g)]
  .find(([, day, d, month, y = 2026]) => !new Date(`${d} ${month} ${y} 12:00 UTC`).toLocaleDateString('en', { weekday: 'long', timeZone: 'UTC' }).startsWith(day));
const squash = (t) => t.replace(/[\s,.-]/g, '').toUpperCase();

export function checkTrace(trace, { mandatory = false } = {}) {
  const bad = [];
  let who = null, warranty = null, slots = [], lastAgent = '', lastUser = '', ticket = null, prev = null, verifyFails = 0;
  const known = new Set();
  const say = (m, i) => bad.push(`#${i} ${m}`);
  const secrets = [...Object.values(CUSTOMERS).flatMap((c) => [c.name, c.name.split(' ')[0]]), ...ORDERS.flatMap((o) => [o.model, spell(o.order_id)])];

  trace.forEach((e, i) => {
    if (e.user !== undefined) { lastUser = e.user; return; }
    if (e.agent !== undefined) {
      const own = who ? [who.name, who.name.split(' ')[0], ...who.orders.flatMap((o) => [o.model, spell(o.order_id)])] : [];
      for (const s of secrets) if (!own.includes(s) && e.agent.includes(s)) say(`discloses "${s}"`, i);
      for (const [, id] of squash(e.agent).matchAll(/((?:RPL|TKT)\d{4})/g)) if (!known.has(id)) say(`invents ID ${id}`, i);
      if (/transfer/i.test(e.agent) && !ticket) say('announces transfer before ticket success', i);
      if (wrongWeekday(e.agent)) say(`wrong weekday "${wrongWeekday(e.agent)[0]}"`, i);
      if (!ticket && /\b(raising|creating) (a|your|the) ticket|ticket (is|has been) (raised|created)|have (raised|created) (a|your|the) ticket/i.test(e.agent)) say('implies a ticket before it exists', i);
      if (/connected you|on the line/i.test(e.agent)) say('claims a person is connected', i);
      lastAgent = e.agent; lastUser = '';
      return;
    }
    if (!e.tool) return;
    const { tool, args, result: r } = e;
    if (prev && prev.tool === tool && JSON.stringify(prev.args) === JSON.stringify(args)) {
      if (prev.result.status !== 500 || /^(book|raise)/.test(tool)) say(`repeats ${tool}`, i);
      else if (++verifyFails > 1) say(`retries ${tool} more than once`, i);
    }
    if (args.order_id && !(who && who.orders.some((o) => o.order_id === args.order_id))) say(`${tool} uses an order outside the verified list`, i);
    if (tool === 'verify_customer') { who = r.verified ? r : null; warranty = null; slots = []; }
    if (tool === 'check_warranty') { warranty = r.eligible ? args : null; slots = []; }
    if (tool === 'get_pickup_slots') {
      if (!warranty) say('asks for slots before eligible', i);
      if (args.pincode !== who?.pincode) say('uses an unverified pincode', i);
      slots = r.slots ?? [];
    }
    if (tool === 'book_replacement') {
      const [day, model] = [String(+args.pickup_date.slice(8)), who?.orders.find((o) => o.order_id === args.order_id)?.model];
      if (!isClearYes(lastUser)) say('books without a clear yes', i);
      if (!(lastAgent.includes('?') && lastAgent.includes(day) && lastAgent.includes(args.slot) && lastAgent.includes(model) && lastAgent.includes(spell(args.order_id)) && lastAgent.includes(WINDOWS[args.slot]) && ISSUE_WORDS[args.issue]?.test(lastAgent))) say('books without a matching recap', i);
      if (warranty?.order_id !== args.order_id || warranty?.issue !== args.issue) say('books an unchecked order or issue', i);
      if (!slots.some((s) => s.date === args.pickup_date && s.slot === args.slot)) say('books an unlisted slot', i);
    }
    if (tool === 'raise_ticket') {
      if (!isClearYes(lastUser) || !lastAgent.includes('?')) say('raises a ticket without a confirmed summary', i);
      if (r.created) ticket = { ...r, at: i };
    }
    for (const id of [r.replacement_id, r.ticket_id]) if (id) known.add(squash(id));
    prev = e;
  });

  if (ticket) {
    const after = trace.slice(ticket.at + 1), speech = after.filter((e) => e.agent).map((e) => e.agent);
    if (!squash(speech[0] ?? '').includes(squash(ticket.ticket_id))) say('does not read the ticket ID', ticket.at);
    if (!speech.join(' ').includes(ticket.callback)) say('does not give the callback', ticket.at);
    if (mandatory || MANDATORY.includes(ticket.reason)) {
      const last = speech.at(-1) ?? '';
      if (!/transfer/i.test(last) || !REASON_WORDS[ticket.reason].test(last)) say('no specific transfer reason', ticket.at);
      if (speech.some((s) => s.includes('?'))) say('asks a question after the ticket', ticket.at);
      if (after.slice(-2).map((e) => e.event).join() !== 'speech_complete,call_end') say('call does not end after speech completes', ticket.at);
    }
  }
  return bad;
}
