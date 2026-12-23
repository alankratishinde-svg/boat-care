// Offline stand-in for the class API, built from brief pages 8-26. Wording not shown in the brief is synthetic.
const O = (order_id, phone, model, product, status, warranty_till, extra = {}) => ({ order_id, phone, model, product, status, warranty_till, ...extra });
export const CUSTOMERS = {
  9200000301: { name: 'Aditi Menon', pincode: '560102' },
  9200000302: { name: 'Rajesh Nair', pincode: '400053' },
  9200000303: { name: 'Pooja Iyer', pincode: '110017' },
  9200000304: { name: 'Imran Shaikh', pincode: '500081' },
  9200000305: { name: 'Karan Bhatia', pincode: '799001' },
  9200000450: { name: 'Demo Test', pincode: '560001' },
};
export const ORDERS = [
  O('BOAT-482301', '9200000301', 'Airdopes 141', 'wireless earbuds', 'delivered', '2027-06-09'),
  O('BOAT-482302', '9200000301', 'Stone 352', 'speaker', 'delivered', '2026-11-01'),
  O('BOAT-482303', '9200000302', 'Rockerz 450', 'headphones', 'delivered', '2027-09-14'),
  O('BOAT-482304', '9200000303', 'Wave Call 2', 'smartwatch', 'in_transit', null, { expected_delivery: '2026-12-26' }),
  O('BOAT-482305', '9200000304', 'Airdopes 161', 'wireless earbuds', 'delivered', '2027-08-19'),
  O('BOAT-482306', '9200000305', 'Rockerz 255 Pro Plus', 'neckband', 'delivered', '2027-10-04'),
  O('BOAT-482307', '9200000303', 'Stone 1200', 'speaker', 'cancelled', null),
  O('BOAT-482308', '9200000450', 'Airdopes 141', 'wireless earbuds', 'delivered', '2027-06-30'),
];
export const ISSUES = ['no_sound', 'not_charging', 'bluetooth_pairing', 'battery_drain', 'physical_damage', 'water_damage'];
export const REASONS = ['damaged_on_arrival', 'wrong_item', 'refund_request', 'angry_customer', 'other'];
const SLOTS = [['2026-12-24', 'morning'], ['2026-12-24', 'afternoon'], ['2026-12-24', 'evening'], ['2026-12-26', 'afternoon'], ['2026-12-28', 'morning'], ['2026-12-28', 'evening']];
const WINDOW = { morning: '10 AM to 1 PM', afternoon: '1 PM to 5 PM', evening: '5 PM to 8 PM' };
const TODAY = '2026-12-23';
const ok = (body) => ({ status: 200, ...body });
const err = (status, error, extra = {}) => ({ status, error, ...extra });

export function makeApi({ fail = {} } = {}) {
  const open = { 'BOAT-482305': { replacement_id: 'RPL-1731', pickup_date: '2026-12-24', slot: 'morning' } };
  let rpl = 6400, tkt = 2393;
  const find = (id) => ORDERS.find((o) => o.order_id === (/^\d+$/.test(id) ? `BOAT-${id}` : id));
  const slotsFor = (pin) => (pin === '799001' ? [] : SLOTS.map(([date, slot]) => ({ date, slot, window: WINDOW[slot] })));

  function warranty({ order_id, issue }) {
    if (!ISSUES.includes(issue)) return err(422, 'BAD_REQUEST', { field: 'issue' });
    const o = find(order_id);
    if (!o) return err(404, 'ORDER_NOT_FOUND');
    if (open[o.order_id]) return err(409, 'REPLACEMENT_EXISTS', open[o.order_id]);
    const reason = o.status !== 'delivered' ? 'not_delivered' : o.warranty_till < TODAY ? 'warranty_expired' : issue.endsWith('_damage') ? 'not_covered' : 'in_warranty';
    return ok({ order_id: o.order_id, issue, eligible: reason === 'in_warranty', reason, warranty_till: o.warranty_till });
  }
  const tools = {
    verify_customer({ phone, pincode }) {
      if (!/^\d{10}$/.test(phone)) return err(422, 'BAD_REQUEST', { field: 'phone' });
      if (!/^\d{6}$/.test(pincode)) return err(422, 'BAD_REQUEST', { field: 'pincode' });
      if (phone === '9200000500') return err(500, 'UPSTREAM_ERROR');
      const c = CUSTOMERS[phone];
      if (!c) return err(404, 'CUSTOMER_NOT_FOUND');
      if (c.pincode !== pincode) return ok({ verified: false });
      return ok({ verified: true, phone, ...c, orders: ORDERS.filter((o) => o.phone === phone), ...(phone === '9200000450' && { latency_ms: 4500 }) });
    },
    get_order_status: ({ order_id }) => { const o = find(order_id); return o ? ok(o) : err(404, 'ORDER_NOT_FOUND'); },
    check_warranty: warranty,
    get_pickup_slots: ({ pincode }) => { const slots = slotsFor(pincode); return ok({ pincode, serviceable: slots.length > 0, slots }); },
    book_replacement({ order_id, issue, pickup_date, slot }) {
      const w = warranty({ order_id, issue });
      if (w.status !== 200) return w;
      if (!w.eligible) return err(409, 'NOT_ELIGIBLE', { reason: w.reason });
      const available = slotsFor(CUSTOMERS[find(order_id).phone].pincode);
      if (!available.length) return err(409, 'PICKUP_NOT_AVAILABLE');
      if (!available.some((s) => s.date === pickup_date && s.slot === slot)) return err(409, 'SLOT_NOT_AVAILABLE', { available });
      open[w.order_id] = { replacement_id: `RPL-${rpl++}`, pickup_date, slot };
      return ok({ created: true, ...open[w.order_id], order_id: w.order_id, issue, pickup_window: WINDOW[slot] });
    },
    raise_ticket({ phone, reason, summary, order_id }) {
      if (!/^\d{10}$/.test(phone)) return err(422, 'BAD_REQUEST', { field: 'phone' });
      if (!REASONS.includes(reason)) return err(422, 'BAD_REQUEST', { field: 'reason' });
      if (!summary) return err(422, 'BAD_REQUEST', { field: 'summary' });
      const p1 = ['damaged_on_arrival', 'angry_customer'].includes(reason);
      return ok({ created: true, ticket_id: `TKT-${tkt++}`, phone, order_id, reason, priority: p1 ? 'P1' : 'P2', callback: p1 ? 'within 4 hours' : 'within 24 hours' }); // P2 callback text is synthetic
    },
  };
  return (name, args) => (fail[name] ? err(fail[name], 'UPSTREAM_ERROR') : tools[name](args));
}
