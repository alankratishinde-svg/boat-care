// Compares the real class API with the mock. Lookup tools only, so it never writes data.
import { readFileSync, writeFileSync } from 'node:fs';
import { makeApi } from './mock-api.mjs';
if (!process.env.MESA_KEY) throw Error('Set MESA_KEY for this command');
const dir = 'bolna/tools/', report = []; let matched = 0;
const log = (line) => { console.log(line); report.push(line); };
const C = [
 ['verify_customer',{phone:'9200000301',pincode:'560102'}],['verify_customer',{phone:'9200000301',pincode:'110001'}],['verify_customer',{phone:'9200000404',pincode:'560102'}],['verify_customer',{phone:'9200000500',pincode:'560102'}],['verify_customer',{phone:'9200000450',pincode:'560001'}],
 ['verify_customer',{phone:'9200000302',pincode:'400053'}],['verify_customer',{phone:'9200000303',pincode:'110017'}],['verify_customer',{phone:'9200000304',pincode:'500081'}],['verify_customer',{phone:'9200000305',pincode:'799001'}],
 ['get_order_status',{order_id:'BOAT-482304'}],['get_order_status',{order_id:'BOAT-482307'}],['get_order_status',{order_id:'BOAT-999999'}],
 ['check_warranty',{order_id:'BOAT-482301',issue:'no_sound'}],['check_warranty',{order_id:'BOAT-482302',issue:'not_charging'}],['check_warranty',{order_id:'BOAT-482303',issue:'water_damage'}],['check_warranty',{order_id:'BOAT-482304',issue:'no_sound'}],['check_warranty',{order_id:'BOAT-482305',issue:'no_sound'}],['check_warranty',{order_id:'BOAT-482306',issue:'bluetooth_pairing'}],['check_warranty',{order_id:'BOAT-482301',issue:'broken'}],
 ['get_pickup_slots',{pincode:'560102'}],['get_pickup_slots',{pincode:'799001'}],
];
const pick = (r) => JSON.stringify([r.error, r.verified, r.eligible, r.reason, r.serviceable, r.field, r.slots?.map((s) => s.date + s.slot), r.orders?.map((o) => o.order_id + o.warranty_till), r.expected_delivery]);
for (const [name, args] of C) {
  const t = JSON.parse(readFileSync(dir + name + '.json')).value;
  if (t.method !== 'GET') throw Error('lookup only');
  const t0 = performance.now();
  try {
    const res = await fetch(t.url + '?' + new URLSearchParams(args), { headers: { Authorization: 'Bearer ' + process.env.MESA_KEY }, signal: AbortSignal.timeout(15000) });
    const body = await res.json(), mock = makeApi()(name, args);
    const same = (mock.error || body.error ? res.status === mock.status : res.ok) && pick(body) === pick(mock);
    matched += same;
    log(`${same ? 'MATCH' : 'DIFF '} ${res.status} ${Math.round(performance.now() - t0)}ms ${name} ${Object.values(args).join(' ')} | ${body.message}`);
    if (!same) log(`   real ${pick(body)}
   mock ${pick(mock)}`);
  } catch (e) { log(`FAIL ${name} ${e.message}`); }
}
log(`${matched} of ${C.length} match`);
writeFileSync('evidence/class-api-lookups.txt', `Real class API, lookup tools only. Not a Bolna call. Run ${new Date().toISOString()}\n\n${report.join('\n')}\n`);
process.exitCode = matched === C.length ? 0 : 1;
