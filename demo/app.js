'use strict';
const {Simulator, STAGES} = window.KioskSim;
const model=new Simulator();
const $=id=>document.getElementById(id);
const stages=Array.from(document.querySelectorAll('.stage'));
const connectors=Array.from(document.querySelectorAll('.connector'));
let timer=null;

function drawChart(canvas, series, kind) {
  const r=canvas.getBoundingClientRect(), ratio=window.devicePixelRatio||1;
  if (!r.width || !r.height) return;
  canvas.width=Math.round(r.width*ratio); canvas.height=Math.round(r.height*ratio);
  const ctx=canvas.getContext('2d'); ctx.scale(ratio,ratio);
  const w=r.width,h=r.height, pad={left:kind==='trend'?43:9,right:12,top:12,bottom:kind==='trend'?23:10};
  const x0=pad.left,x1=w-pad.right,y0=pad.top,y1=h-pad.bottom;
  ctx.strokeStyle='#dce8ed';ctx.lineWidth=1;
  for(let i=0;i<=4;i++){const y=y0+(y1-y0)*i/4;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();}
  for(let i=0;i<=12;i++){const x=x0+(x1-x0)*i/12;ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y1);ctx.stroke();}
  ctx.fillStyle='#5a7183';ctx.font='11px system-ui';ctx.textBaseline='middle';
  if(kind==='trend') {
    const min=70,max=86;
    for(let i=0;i<=4;i++){ctx.fillText(String(max-i*4),10,y0+(y1-y0)*i/4);}
    if(series.length) {
      const points=series.map((v,i)=>[x0+(x1-x0)*(series.length===1?.5:i/(series.length-1)),y1-(v.pulseBpm-min)/(max-min)*(y1-y0)]);
      ctx.strokeStyle='#087e77';ctx.lineWidth=2.4;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
      ctx.fillStyle='#087e77';points.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();});
      ctx.fillStyle='#5a7183';ctx.fillText('#'+series[0].id,x0,y1+13); if(series.length>1){ctx.textAlign='right';ctx.fillText('#'+series.at(-1).id,x1,y1+13);}
    } else {ctx.textAlign='center';ctx.fillText('Deliver a sample to see the trend.',w/2,h/2);}
  } else if(series) {
    // Stylized periodic marks: deliberately not real or clinically interpretable ECG data.
    const waveform=p=>Math.exp(-(((p-.19)/.045)**2))*.12 - Math.exp(-(((p-.39)/.026)**2))*.13 + Math.exp(-(((p-.43)/.025)**2))*.7 - Math.exp(-(((p-.47)/.028)**2))*.22 + Math.exp(-(((p-.7)/.08)**2))*.17;
    ctx.strokeStyle='#087e77';ctx.lineWidth=2;ctx.beginPath();
    for(let x=0;x<=x1-x0;x++){const p=(x/(x1-x0)*5)%1;const y=y0+(y1-y0)*.58-waveform(p)*(y1-y0)*.67; x?ctx.lineTo(x+x0,y):ctx.moveTo(x0,y);}
    ctx.stroke();
  } else {ctx.textAlign='center';ctx.fillText('Waiting for a virtual sensor sample.',w/2,h/2);}
}

function render() {
  const s=model.snapshot();
  stages.forEach((el,i)=>{el.classList.toggle('active',s.phase===i);el.classList.toggle('done',i<s.phase);if(s.phase===i) el.setAttribute('aria-current','step'); else el.removeAttribute('aria-current');});
  connectors.forEach((el,i)=>el.classList.toggle('active',i===s.phase-1));
  $('progress-label').textContent=s.phase<0?'Ready to start':`Cycle ${s.count} · Step ${s.phase+1}/5`;
  $('stage-title').textContent=s.phase<0?'Ready when you are':STAGES[s.phase].title;
  $('stage-detail').textContent=s.phase<0?'Press Play or Next step to begin a synthetic measurement cycle.':STAGES[s.phase].detail;
  if(s.phase===3) $('stage-detail').textContent=s.transmitted?'Virtual Wi-Fi transfer succeeded.':'Wi-Fi is off. This upload is skipped; local readings remain available.';
  if(s.phase===4) $('stage-detail').textContent=s.transmitted?'The sample is now in the virtual dashboard history.':'No cloud update this cycle. Reconnect for a future sample.';
  const local=s.local;
  for(const [id,key,fixed] of [['temp','bodyTempC',1],['spo2','spo2Percent',0],['pulse','pulseBpm',0],['room','roomTempC',1],['humidity','humidityPercent',0]]){
    $(id).textContent=local?local[key].toFixed(fixed):'—';
  }
  $('local-sample').textContent=local?`Local sample #${local.id}`:'No local sample yet';
  $('lcd1').textContent=local?`Temp ${local.bodyTempC.toFixed(1)}C`:'Ready';
  $('lcd2').textContent=local?`O2 ${local.spo2Percent}% HR ${local.pulseBpm}`:'No sample';
  $('wifi').setAttribute('aria-checked',String(s.connected));$('wifi').firstElementChild.textContent=s.connected?'On':'Off';
  $('event').disabled=s.pendingEvent;
  $('event-status').textContent=s.pendingEvent?'Manual event queued for the next Display step.':s.event?'Virtual buzzer event active for this cycle.':'No demo event queued.';
  $('event-status').classList.toggle('triggered',s.pendingEvent||s.event);
  $('delivered').textContent=s.history.length===80?'80 retained':String(s.history.length);
  $('skipped').textContent=String(s.skipped);$('cloud-id').textContent=s.cloud?'#'+s.cloud.id:'—';
  $('cloud-note').textContent=s.connected?(s.cloud?'Dashboard displays the most recent delivered sample.':'Ready to send a simulated sample.'):'Offline — the local display can still update.';
  $('trend-count').textContent=s.history.length+' points';$('download').disabled=!s.history.length;
  const tbody=$('history-rows');tbody.replaceChildren();
  if(!s.history.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=7;td.className='empty';td.textContent='No samples delivered.';tr.append(td);tbody.append(tr);}
  else {for(const row of s.history.slice(-8).reverse()){const tr=document.createElement('tr');for(const v of [`#${row.id}`,row.bodyTempC.toFixed(1),row.spo2Percent,row.pulseBpm,row.roomTempC.toFixed(1),row.humidityPercent,row.testEvent?'Yes':'No']){const td=document.createElement('td');td.textContent=v;tr.append(td);}tbody.append(tr);}}
  drawChart($('ecg'),!!local,'ecg');drawChart($('trend'),s.history,'trend');
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='▶ Play demo';}
function advance(){model.advance();render();}
$('play').addEventListener('click',()=>{if(timer!==null){stop();return;}advance();timer=setInterval(advance,1050);$('play').textContent='Ⅱ Pause demo';});
$('step').addEventListener('click',()=>{stop();advance();});
$('reset').addEventListener('click',()=>{stop();model.reset();render();});
$('wifi').addEventListener('click',()=>{model.setConnected(!model.connected);render();});
$('event').addEventListener('click',()=>{model.triggerTestEvent();render();});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([model.csv()],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='synthetic-kiosk-history.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
window.addEventListener('resize',render);
render();
