/*
 * UI smoke test of event handlers using a small DOM/canvas stand-in.
 * This is not a visual browser test.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const KioskSim = require('../demo/simulator');
const root = path.resolve(__dirname,'..');
class Element {
  constructor() {
    this.children = []; this.events = {}; this.attrs = {};
    this.textContent = ''; this.disabled = false;
    const members = new Set();
    this.classList = {toggle: (key,on)=>on ? members.add(key):members.delete(key), contains:key=>members.has(key)};
  }
  get firstElementChild() { return this.children[0]; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) {this.children=items;}
  setAttribute(key,value){this.attrs[key]=String(value);}
  removeAttribute(key){delete this.attrs[key];}
  addEventListener(event,fn){this.events[event]=fn;}
  click(){if(!this.disabled)this.events.click?.();}
  remove(){}
  getBoundingClientRect(){return {width:600,height:140};}
  getContext(){
    return Object.fromEntries(['scale','beginPath','moveTo','lineTo','stroke','fillText','arc','fill'].map(key=>[key,()=>{}]));
  }
}
test('UI handlers run against all HTML element IDs and update visible state', () => {
  const html=fs.readFileSync(path.join(root,'demo','index.html'),'utf8');
  const ids=Object.fromEntries(Array.from(html.matchAll(/\bid="([^"]+)"/g),r=>[r[1],new Element()]));
  ids.wifi.append(new Element());
  const stageEls=Array.from({length:5},()=>new Element());
  const connectors=Array.from({length:4},()=>new Element());
  const document={
    getElementById:id=>ids[id],
    querySelectorAll:s=>s==='.stage'?stageEls:connectors,
    createElement:()=>new Element(), body:new Element()
  };
  let tick=null; let csv=null;
  const context={
    document,window:{KioskSim,devicePixelRatio:1,addEventListener(){}},
    URL:{createObjectURL(blob){csv=blob;return 'blob:demo';},revokeObjectURL(){}},Blob,
    setTimeout:fn=>fn(),clearInterval:()=>{tick=null;},setInterval:fn=>{tick=fn;return 1;}
  };
  vm.runInNewContext(fs.readFileSync(path.join(root,'demo','app.js'),'utf8'),context);
  assert.equal(ids['stage-title'].textContent,'Ready when you are');
  assert.equal(ids.download.disabled,true);
  const cycle=()=>{for(let i=0;i<5;i++)ids.step.click();};
  cycle();
  assert.equal(ids.delivered.textContent,'1');
  assert.equal(ids['cloud-id'].textContent,'#1');
  assert.equal(ids.download.disabled,false);
  assert.equal(stageEls[4].attrs['aria-current'],'step');
  ids.event.click(); cycle();
  assert.equal(ids['history-rows'].children[0].children.at(-1).textContent,'Yes');
  ids.wifi.click();cycle();
  assert.equal(ids.wifi.attrs['aria-checked'],'false');
  assert.equal(ids.skipped.textContent,'1');
  assert.equal(ids.delivered.textContent,'2');
  ids.download.click();assert.ok(csv instanceof Blob);
  ids.reset.click();assert.equal(ids.delivered.textContent,'0');
  assert.equal(ids.download.disabled,true);
  ids.play.click();assert.ok(tick);assert.ok(ids.play.textContent.includes('Pause'));
  tick();ids.play.click();assert.equal(tick,null);
});
