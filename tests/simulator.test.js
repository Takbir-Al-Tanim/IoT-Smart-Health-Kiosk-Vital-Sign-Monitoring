const test = require('node:test');
const assert = require('node:assert/strict');
const { Simulator, makeSample, STAGES } = require('../demo/simulator');

function cycle(s) { for (let i=0; i<STAGES.length; i++) s.advance(); }
test('sample generator is deterministic and marks no person', () => {
  assert.deepEqual(makeSample(2), makeSample(2));
  assert.equal(makeSample(2).id, 2);
  assert.ok(!('name' in makeSample(2)));
});
test('local display updates in step 3, cloud history only in step 5', () => {
  const s = new Simulator();
  s.advance(); s.advance();
  assert.equal(s.snapshot().local, null);
  s.advance();
  assert.equal(s.snapshot().local.id, 1);
  assert.equal(s.snapshot().history.length, 0);
  s.advance();
  assert.equal(s.snapshot().history.length, 0);
  s.advance();
  assert.equal(s.snapshot().history.length, 1);
  assert.equal(s.snapshot().cloud.id, 1);
});
test('offline transfers are skipped while local readings continue', () => {
  const s = new Simulator();
  s.setConnected(false); cycle(s);
  assert.equal(s.snapshot().local.id, 1);
  assert.equal(s.snapshot().skipped, 1);
  assert.equal(s.snapshot().history.length, 0);
  s.setConnected(true); cycle(s);
  assert.equal(s.snapshot().cloud.id, 2);
  assert.deepEqual(s.snapshot().history.map(r=>r.id),[2]);
});
test('a test event is manual, reaches the dashboard and clears next cycle', () => {
  const s = new Simulator();
  s.triggerTestEvent(); cycle(s); cycle(s);
  assert.deepEqual(s.snapshot().history.map(r=>r.testEvent),[true,false]);
});
test('export includes only successfully delivered samples', () => {
  const s = new Simulator();
  const header = 'id,bodyTempC,spo2Percent,pulseBpm,roomTempC,humidityPercent,testEvent\n';
  assert.equal(s.csv(),header);
  s.setConnected(false); cycle(s); s.setConnected(true); cycle(s);
  assert.ok(s.csv().startsWith(header+'2,'));
  assert.equal(s.csv().trim().split('\n').length,2);
});
test('reset restores the initial state', () => {
  const s = new Simulator();
  s.setConnected(false); s.triggerTestEvent(); cycle(s); s.reset();
  assert.deepEqual(s.snapshot(),new Simulator().snapshot());
});
test('history is bounded and snapshots cannot mutate stored data', () => {
  const s = new Simulator(); for(let i=0;i<90;i++) cycle(s);
  const a=s.snapshot(); assert.equal(a.history.length,80);
  assert.equal(a.history[0].id,11);
  a.history[0].id=999; assert.equal(s.snapshot().history[0].id,11);
});
