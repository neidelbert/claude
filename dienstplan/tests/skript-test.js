const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'../dienstplan-scriptable.js'),'utf8');
const store=[];let alerts=[];
class CalendarEvent{constructor(){}async save(){if(!store.includes(this))store.push(this)}async remove(){store.splice(store.indexOf(this),1)}
 static async between(a,b,c){return store.filter(e=>e.calendar===c[0]&&e.startDate<=b&&e.endDate>=a)}}
const cal={title:'Dienst'},other={title:'Privat'};
const mk=(t,s,e,c=cal)=>{const x=new CalendarEvent();Object.assign(x,{title:t,startDate:s,endDate:e,calendar:c});store.push(x)};
mk('Lilly Arbeit',new Date(2026,11,7,8,0),new Date(2026,11,7,16,0));     // alt, wird ersetzt
mk('Zahnarzt',new Date(2026,11,7,17,0),new Date(2026,11,7,18,0));         // bleibt
mk('Lilly Arbeit',new Date(2026,11,6,10,0),new Date(2026,11,6,12,0));     // Tag nicht im Plan, bleibt
mk('Lilly Arbeit',new Date(2026,11,8,10,0),new Date(2026,11,8,12,0));     // dienstfrei im Plan -> weg
const payload={name:'Lilly',tage:[{von:'2026-12-07 00:00',bis:'2026-12-07 23:59'},{von:'2026-12-08 00:00',bis:'2026-12-08 23:59'},{von:'2026-12-09 00:00',bis:'2026-12-09 23:59'}],
 termine:[{titel:'Lilly Arbeit + Lernzeit',start:'2026-12-07 10:00',ende:'2026-12-07 14:30',notiz:'x'}],ganztags:[{titel:'Lilly Urlaub',start:'2026-12-09 00:00',ende:'2026-12-09 23:59',notiz:''}]};
const env={args:{},FileManager:null,Pasteboard:{paste:()=>JSON.stringify(payload)},Calendar:{forEventsByTitle:async()=>cal},CalendarEvent,
 Alert:class{addAction(){}async present(){alerts.push(this.title+': '+this.message)}},Script:{complete(){}}};
const f=new (Object.getPrototypeOf(async function(){}).constructor)(...Object.keys(env),src);
f(...Object.values(env)).then(()=>{console.log(alerts);console.log(store.map(e=>e.title+' '+e.startDate.toLocaleString('de-DE')+(e.isAllDay?' ganztägig':'')))});
