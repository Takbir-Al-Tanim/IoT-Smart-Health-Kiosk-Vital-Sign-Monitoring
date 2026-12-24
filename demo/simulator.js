/* Educational data-flow model. All data are synthetic; no sensors or medical
   decision rules are used. Works in the browser and in Node.js tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.KioskSim = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const STAGES = [
    { name: 'Sense', title: 'Read the sensors', detail: 'Collect one illustrative sample from the virtual sensors.' },
    { name: 'Process', title: 'Prepare the sample', detail: 'Group the synthetic measurements into a simple data record.' },
    { name: 'Display', title: 'Show local feedback', detail: 'Update the virtual LCD and buzzer event indicator.' },
    { name: 'Transfer', title: 'Send to the cloud', detail: 'Simulate Wi-Fi delivery, or skip it while offline.' },
    { name: 'Review', title: 'Update the dashboard', detail: 'Record delivered samples in the virtual dashboard history.' }
  ];
  const round = x => Math.round(x * 10) / 10;
  function makeSample(id) {
    return {
      id,
      bodyTempC: round(36.7 + Math.sin(id * 1.2) * 0.2),
      spo2Percent: 97 + (id % 3),
      pulseBpm: 74 + ((id * 3) % 9),
      roomTempC: round(27 + Math.sin(id * 0.7) * 0.7),
      humidityPercent: 54 + ((id * 2) % 9)
    };
  }
  class Simulator {
    constructor() { this.reset(); }
    reset() {
      this.phase = -1; this.count = 0; this.connected = true;
      this.pendingEvent = false; this.sample = null; this.local = null;
      this.cloud = null; this.transmitted = false; this.event = false;
      this.history = []; this.skipped = 0;
    }
    setConnected(value) { this.connected = Boolean(value); }
    triggerTestEvent() { this.pendingEvent = true; }
    advance() {
      this.phase = (this.phase + 1) % STAGES.length;
      switch (this.phase) {
        case 0:
          this.sample = makeSample(++this.count);
          this.transmitted = false; this.event = false;
          break;
        case 1:
          this.sample = { ...this.sample };
          break;
        case 2:
          this.local = { ...this.sample };
          this.event = this.pendingEvent;
          this.pendingEvent = false;
          break;
        case 3:
          this.transmitted = this.connected;
          if (!this.transmitted) this.skipped++;
          break;
        case 4:
          if (this.transmitted) {
            this.cloud = { ...this.sample, testEvent: this.event };
            this.history.push(this.cloud);
            if (this.history.length > 80) this.history.shift();
          }
          break;
      }
      return this.snapshot();
    }
    snapshot() {
      return {
        phase: this.phase, count: this.count, connected: this.connected,
        pendingEvent: this.pendingEvent, event: this.event, transmitted: this.transmitted,
        sample: this.sample && { ...this.sample },
        local: this.local && { ...this.local },
        cloud: this.cloud && { ...this.cloud },
        skipped: this.skipped, history: this.history.map(row => ({ ...row }))
      };
    }
    csv() {
      const columns = ['id','bodyTempC','spo2Percent','pulseBpm','roomTempC','humidityPercent','testEvent'];
      return [columns.join(','), ...this.history.map(row => columns.map(k => row[k]).join(','))].join('\n') + '\n';
    }
  }
  return { Simulator, STAGES, makeSample };
});
