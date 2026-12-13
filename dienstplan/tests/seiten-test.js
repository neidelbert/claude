const {chromium}=require('playwright');
const E=(d,art,typ,von,bis,k='')=>({datum:'2026-12-'+d,art,typ,von,bis,kommentar:k});
const A='Anwesenheitszeit (final)',L='Lernzeit (final)',D='Dienstreise (final)';
const mock={zeitraum:{von:'2026-12-01',bis:'2026-12-31'},eintraege:[
E('01','Block-/Hochschule','schule',null,null),E('02','Block-/Hochschule','schule',null,null),E('03','Block-/Hochschule','schule',null,null),E('04','Block-/Hochschule','schule',null,null),E('05','Block-/Hochschule','schule',null,null),
E('07',A,'arbeit','10:00','12:00'),E('07',L,'lernzeit','12:00','14:00','Kommentar A'),E('07',A,'arbeit','14:00','14:30'),
E('08','dienstfrei (final)','frei',null,null),E('09','Urlaub','urlaub',null,null),
E('10',D,'dienstreise','08:00','09:00'),E('10',L,'lernzeit','09:00','16:00','Kommentar D'),E('10',D,'dienstreise','16:00','17:00'),
E('11','Urlaub','urlaub',null,null),E('12','Urlaub','urlaub',null,null),
E('14',L,'lernzeit','09:00','11:00'),E('14',A,'arbeit','11:00','14:00'),E('15',A,'arbeit','07:45','14:00'),E('16',A,'arbeit','06:00','12:00'),E('17',A,'arbeit','09:30','15:00'),E('18',A,'arbeit','12:00','18:00'),E('19','dienstfrei (final)','frei',null,null),
E('21',A,'arbeit','10:00','12:00'),E('21',L,'lernzeit','12:00','15:00','Kommentar B'),E('22',A,'arbeit','12:00','18:00'),E('23',A,'arbeit','14:00','20:10'),E('24','dienstfrei (final)','frei',null,null),
E('25','1. Weihnachtstag','feiertag',null,null),E('26','2. Weihnachtstag','feiertag',null,null),
E('28','Urlaub','urlaub',null,null),E('29','Urlaub','urlaub',null,null),
E('30',A,'arbeit','10:00','12:00'),E('30',L,'lernzeit','12:00','14:00'),E('30',A,'arbeit','14:00','17:00'),
E('31',L,'lernzeit','10:00','11:00'),E('31',A,'arbeit','11:00','14:10','Kommentar C'),
E('31',A,'arbeit','11:00','14:10','Kommentar C') /* Duplikat aus Überlappung */
]};
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(m=>{const s=async()=>({text:''});s.json=async(pr,o)=>{window.__prompt=pr;window.__n=o.images.length;return m};s.limits=async()=>({images:{maxCount:5}});
   window.claude={use:async n=>n==='sample'?s:n==='downloads'?{save:async r=>{window.__saved=r;return{status:'saved'}}}:null}},mock);
 await p.goto('file://'+require('path').join(__dirname,'../index.html'));
 await p.fill('#optPre','Lilly');await p.setInputFiles('#file',{name:'plan.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==','base64')});
 await p.click('#read');await p.waitForSelector('#s2:not([hidden])');
 console.log(await p.textContent('#msg'),'| Bilder:',await p.evaluate(()=>window.__n));
 const pl=await p.evaluate(()=>window.__dp.payload());
 console.log(JSON.stringify(pl,null,0).slice(0,3000));
 
 // Bearbeiten: ersten Termin abwählen, Zeit ändern
 await p.evaluate(()=>{const t=document.querySelector('.ev input[type=time]');t.value='10:30';t.dispatchEvent(new Event('input',{bubbles:true}))});
 console.log('nach Edit:',(await p.evaluate(()=>window.__dp.payload())).termine[0]);
 await p.click('#file2');console.log('json',await p.evaluate(()=>window.__saved.filename),await p.textContent('#msg3'));await p.click('#ics');const ics=await p.evaluate(()=>window.__saved&&window.__saved.filename);console.log('ics',ics);
 console.log((await p.evaluate(()=>window.__dp.ics())).split('\r\n').slice(0,14).join('\n'));
 console.log('Fehler:',errs);await b.close();
})();
