(function(){if(window.__jzlLeadsInit)return;window.__jzlLeadsInit=1;try{
(function(){
/* ===== Store links: paste your real URLs here and every button on the page updates ===== */
const APP_STORE_URL='https://apps.apple.com/us/app/jz-smart-media/id6838912138';   /* e.g. https://apps.apple.com/app/idXXXXXXXXX */
const PLAY_STORE_URL='';  /* e.g. https://play.google.com/store/apps/details?id=com.example */
document.querySelectorAll('.jzl [data-store]').forEach(a=>{
const u=a.dataset.store==='ios'?APP_STORE_URL:PLAY_STORE_URL;
if(u){a.href=u;a.target='_blank';a.rel='noopener';}
});
const root=document.getElementById('jzl-root');
root.classList.add('jzl-js');
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ===== Phone app demo ===== */
const $=id=>document.getElementById('jzl-'+id);
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const STAGES=['New','Attempted','Contacted','Qualified','Estimate Scheduled','Estimate Sent','Follow Up','Booked','Completed','Lost'];
const CLS={New:'jzl-c-new',Attempted:'jzl-c-con',Contacted:'jzl-c-con',Qualified:'jzl-c-con','Follow Up':'jzl-c-con','Estimate Scheduled':'jzl-c-est','Estimate Sent':'jzl-c-est',Booked:'jzl-c-booked',Completed:'jzl-c-booked',Lost:'jzl-c-lost'};
const cls=s=>CLS[s]||'';
const grp=s=>s==='New'?'New':(s==='Estimate Scheduled'||s==='Estimate Sent')?'Estimate':(s==='Booked'||s==='Completed')?'Booked':s==='Lost'?'Lost':'Contacted';
const SRC={'Google Ads':['#7C9BFF','A'],'Local Services':['#A5B8FF','L'],'Google Business':['#F5A524','G'],'Yelp':['#FF7B7B','Y'],'Website':['#69E2DF','W']};
const SPEND={'Google Ads':736,'Local Services':276,'Google Business':0,'Yelp':180,'Website':0};
const TOTAL_SPEND=Object.values(SPEND).reduce((a,b)=>a+b,0);
const IPH='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 01-2.2 2A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7l.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4l2.7.7a2 2 0 011.7 2z"/></svg>';
const IIN='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M17 7L7 17M7 9v8h8"/></svg>';
const IOUT='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const IMISS='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 3l18 18M17 7l-6 6M17 7v5M17 7h-5"/></svg>';
const IDOC='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H5v18h14V8zM14 3v5h5M8 13h8M8 17h5"/></svg>';
const seedLeads=()=>[
{id:1,area:'Northside',best:'Anytime today',notes:'Water coming through the ceiling under the kitchen sink. Wants someone out today.',name:'Marcus Bell',desc:'Water leak, kitchen',type:'Call',via:'Phone call',phone:'(555) 014-2290',date:'Nov 25',when:'Today at 2:14 PM',ago:'now',src:'Local Services',svc:'Water damage',status:'New',value:0,av:'#7C9BFF'},
{id:2,area:'Westfield',best:'Mornings',notes:"Stain spreading over the bedroom after last week's rain. Two-story home.",name:'Priya Nair',desc:'Roof leak over the bedroom',type:'Form',via:'Website form',phone:'(555) 014-7781',date:'Nov 25',when:'Today at 11:02 AM',ago:'3h ago',src:'Website',svc:'Roof leak',status:'Contacted',value:0,av:'#69E2DF'},
{id:3,area:'Downtown',best:'Weekdays, 9 to 5',notes:'Supply line burst in a rental unit. Tenant is out, needs drying started today.',name:'Oakridge Property Group',desc:'Flooded unit, second floor',type:'Form',via:'Website form',phone:'(555) 014-6631',date:'Nov 24',when:'Yesterday at 4:40 PM',ago:'1d ago',src:'Google Ads',svc:'Water extraction',status:'Contacted',value:0,av:'#F5A524'},
{id:4,area:'Maple Grove',best:'After 4 PM',notes:'Basement took on about 2 inches of water. Estimate for pump replacement and drying sent Nov 22.',name:'Sofia Reyes',desc:'Sump pump failure, basement',type:'Call',via:'Phone call',phone:'(555) 014-3318',date:'Nov 22',when:'Nov 22 at 10:15 AM',ago:'3d ago',src:'Google Ads',svc:'Water damage',status:'Estimate Sent',value:0,av:'#A78BFA'},
{id:5,area:'Eastside',best:'Weekends',notes:'Musty smell in the basement. Asked about mold testing first.',name:'Leo Martins',desc:'Mold check, basement',type:'Form',via:'Yelp message',phone:'(555) 014-5520',date:'Nov 21',when:'Nov 21 at 6:20 PM',ago:'4d ago',src:'Yelp',svc:'Mold inspection',status:'New',value:0,av:'#FF7B7B'},
{id:6,area:'Riverside',best:'Not set yet',notes:'Caller asked about availability next week. No service picked yet.',name:'(555) 014-2468',desc:'Riverside',type:'Call',via:'Phone call',phone:'(555) 014-2468',date:'Nov 19',when:'Nov 19 at 9:05 AM',ago:'6d ago',src:'Google Business',svc:'General inquiry',status:'Contacted',value:0,av:'#F2555A'}
];
const seedCalls=()=>[
{id:1,who:'Marcus Bell',num:'(555) 014-2290',dir:'in',dur:184,src:'Local Services',time:'2:14 PM',first:true},
{id:2,who:'',num:'(555) 014-0193',dir:'in',dur:0,missed:true,cb:false,src:'Google Ads',time:'1:47 PM',first:true},
{id:3,who:'Sofia Reyes',num:'(555) 014-3318',dir:'in',dur:312,src:'Google Ads',time:'11:20 AM',first:false},
{id:4,who:'',num:'(555) 014-2468',dir:'in',dur:96,src:'Google Business',time:'10:05 AM',first:true},
{id:5,who:'',num:'(555) 014-5521',dir:'in',dur:7,src:'Google Ads',time:'9:41 AM',first:true,spam:true},
{id:6,who:'Priya Nair',num:'(555) 014-7781',dir:'in',dur:142,src:'Website',time:'Yesterday',first:false},
{id:7,who:'',num:'(555) 014-3302',dir:'in',dur:58,src:'Yelp',time:'Yesterday',first:true},
{id:8,who:'Oakridge Property Group',num:'(555) 014-6631',dir:'in',dur:221,src:'Google Ads',time:'Nov 23',first:true}
];
let leads,calls,reports,cur=null,tab='home',sub='leads',detailOpen=false,repId=0;
let oFilter='All',oQuery='',cFilter='All',cQuery='',cSrc='all',cHQ=false,cSpam=false,rStatus='all',rType='all';
function seedAll(){leads=seedLeads();calls=seedCalls();reports=[];cur=null;oFilter='All';oQuery='';cFilter='All';cQuery='';cSrc='all';cHQ=false;cSpam=false;rStatus='all';rType='all';
['oSearch','cSearch'].forEach(k=>$(k).value='');$('cSrc').value='all';$('rStatus').value='all';$('rType').value='all';
document.querySelectorAll('.jzl .jzl-tg').forEach(b=>b.classList.remove('on'));$('aiChat').innerHTML='';}
const isBooked=l=>l.status==='Booked'||l.status==='Completed';
const revenue=()=>leads.reduce((s,l)=>s+(isBooked(l)?l.value:0),0);
const srcRev=s=>leads.reduce((a,l)=>a+(l.src===s&&isBooked(l)?l.value:0),0);
const ini=n=>/^[(\d]/.test(n)?'':n.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const av=l=>`<span class="jzl-av" style="--c:${l.av}">${ini(l.name)||IPH}</span>`;
const sd=s=>`<span class="jzl-sd" style="background:${SRC[s][0]}">${SRC[s][1]}</span>`;
const chip=s=>`<span class="jzl-chip ${cls(s)}">${s}</span>`;
const card=l=>`<div class="jzl-lc" data-id="${l.id}">${av(l)}<div class="jzl-lcm"><p class="jzl-ln">${l.name}</p><p class="jzl-lm jzl-ell">${l.desc}</p><p class="jzl-meta">${sd(l.src)}${l.src} · ${l.date}${l.value?' · <b class="jzl-teal">'+money(l.value)+'</b>':''}</p></div>${chip(l.status)}</div>`;
/* Home */
function renderHome(){
$('hTotal').textContent=leads.length;
$('list').innerHTML=leads.slice(0,4).map(l=>`<div class="jzl-row" data-id="${l.id}">${av(l)}<div style="flex:1;min-width:0"><p class="jzl-ln">${l.name}</p><p class="jzl-lm jzl-ell">${l.desc} · ${l.src}</p></div>${chip(l.status)}<span style="width:40px;text-align:right;flex:none"><span style="display:block;font-size:11.5px;font-weight:600">${money(l.value)}</span><span class="jzl-lm" style="font-size:10px">${l.ago}</span></span></div>`).join('');
}
let shownRev=0,shownJobs=0;
function renderStats(animate){
const rev=revenue(),jobs=leads.filter(isBooked).length;
if(jobs!==shownJobs){$('jobs').textContent=jobs;flash('jobsCard');shownJobs=jobs;}
if(rev!==shownRev){const from=shownRev,t0=performance.now(),d=animate?1000:0;shownRev=rev;flash('revCard');
(function step(t){const k=d?Math.min(1,(t-t0)/d):1,e=1-Math.pow(1-k,3);$('rev').textContent=money(from+(rev-from)*e);if(k<1)requestAnimationFrame(step);})(t0);}
}
function flash(id){const el=$(id);if(!el)return;el.classList.add('jzl-glow');setTimeout(()=>el.classList.remove('jzl-glow'),1400);}
function pop(el){el.classList.add('jzl-pop');setTimeout(()=>el.classList.remove('jzl-pop'),260);}
/* Opportunities */
function renderOpps(){
const cnt={All:leads.length,New:0,Contacted:0,Estimate:0,Booked:0,Lost:0};
leads.forEach(l=>cnt[grp(l.status)]++);
const prog=cnt.Contacted+cnt.Estimate;
$('oStats').innerHTML=[['Total leads',leads.length,'This period','All'],['New',cnt.New,'Not contacted yet','New'],['In progress',prog,'Contacted or estimating','Contacted'],['Booked',cnt.Booked,money(revenue())+' revenue','Booked']].map(([t,n,s,f])=>`<button class="jzl-sc ${oFilter===f?'on':''}" data-f="${f}"><span>${t}</span><b>${n}</b><small>${s}</small></button>`).join('');
$('oPills').innerHTML=Object.keys(cnt).map(k=>`<button class="jzl-pl ${oFilter===k?'on':''}" data-f="${k}">${k}<i>${cnt[k]}</i></button>`).join('');
const q=oQuery.toLowerCase().trim();
const list=leads.filter(l=>(oFilter==='All'||grp(l.status)===oFilter)&&(!q||(l.name+' '+l.desc+' '+l.phone+' '+l.src+' '+l.svc).toLowerCase().includes(q)));
$('oList').innerHTML=list.length?list.map(card).join(''):'<p class="jzl-empty">No leads match this filter.</p>';
$('oPipe').innerHTML='<div class="jzl-kb">'+['New','Contacted','Estimate','Booked','Lost'].map(c=>{const ls=leads.filter(l=>grp(l.status)===c);
return `<div class="jzl-col"><p class="jzl-colh">${c}<i>${ls.length}</i></p>${ls.map(l=>`<div class="jzl-kc" data-id="${l.id}"><p class="jzl-ln" style="font-size:12px">${l.name}</p><p class="jzl-lm jzl-ell">${l.desc}</p><p class="jzl-meta">${sd(l.src)}${l.value?'<b class="jzl-teal">'+money(l.value)+'</b>':l.date}</p></div>`).join('')||'<p class="jzl-lm" style="padding:8px 3px">No leads here</p>'}</div>`;}).join('')+'</div><p class="jzl-lm" style="padding:0 16px 8px">Swipe across the stages. Tap a card to move it forward.</p>';
const lsa=leads.filter(l=>l.src==='Local Services');
$('oLsa').innerHTML=`<div class="jzl-box"><p class="jzl-h2" style="margin-bottom:4px">Local Services ads</p><div class="jzl-kv"><span>Leads</span><b>${lsa.length}</b></div><div class="jzl-kv"><span>Spend</span><b>${money(SPEND['Local Services'])}</b></div><div class="jzl-kv"><span>Cost per lead</span><b>${money(SPEND['Local Services']/Math.max(1,lsa.length))}</b></div><div class="jzl-kv"><span>Booked revenue</span><b class="jzl-teal">${money(srcRev('Local Services'))}</b></div></div>`+lsa.map(card).join('');
}
/* Calls */
const dur=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const spark=(pts,c)=>`<svg class="jzl-spark" viewBox="0 0 100 22" preserveAspectRatio="none"><path d="M${pts}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
function renderCalls(){
const inb=calls.filter(c=>c.dir==='in'),out=calls.filter(c=>c.dir==='out'),missed=calls.filter(c=>c.missed),notcb=missed.filter(c=>!c.cb),first=calls.filter(c=>c.first),ab=calls.filter(c=>c.dir==='in'&&!c.missed&&c.dur<10),cbd=missed.filter(c=>c.cb);
$('callBadge').style.display=notcb.length?'':'none';
$('cGrid').innerHTML=
`<div class="jzl-cc"><p>Total calls</p><span class="jzl-ci" style="--c:#9DB5FF">${IPH}</span><b>${calls.length}</b>${spark('0 20 L12 20 L18 12 L24 20 L38 20 L46 9 L54 20 L64 20 L70 14 L76 20 L100 20','#8EA6FF')}</div>`+
`<div class="jzl-cc"><p>Inbound</p><span class="jzl-ci" style="--c:#9DB5FF">${IIN}</span><b>${inb.length}</b></div>`+
`<div class="jzl-cc" id="jzl-outCard"><p>Outbound</p><span class="jzl-ci" style="--c:#C4B5FD">${IOUT}</span><b>${out.length}</b>${out.length?'<small>Callbacks from your team</small>':''}</div>`+
`<div class="jzl-cc ${notcb.length?'jzl-bad':''}" id="jzl-missCard"><p>Missed</p><span class="jzl-ci" style="--c:#FF7B7B">${IMISS}</span><b>${missed.length}</b><small>${Math.round(missed.length/Math.max(1,inb.length)*100)}% of inbound</small>${notcb.length?`<em class="jzl-red">${notcb.length} not called back</em>`:'<em class="jzl-teal">All called back</em>'}${notcb.length?spark('0 20 L8 20 L12 8 L16 20 L100 20','#FF7B7B'):''}</div>`+
`<div class="jzl-cc"><p>Avg callback time</p><span class="jzl-ci" style="--c:#F5A524"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><b>${cbd.length?'4m':'—'}</b><small>Missed calls</small></div>`+
`<div class="jzl-cc"><p>First-time callers</p><span class="jzl-ci" style="--c:#69E2DF"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0114 0M19 8v6M16 11h6"/></svg></span><b>${first.length}</b></div>`;
const P={All:calls,Inbound:inb,Outbound:out,Missed:missed,'Abandoned < 10s':ab,'Missed, not called back':notcb,'First-time callers':first};
if(!P[cFilter])cFilter='All';
$('cPills').innerHTML=Object.keys(P).map(k=>`<button class="jzl-pl ${cFilter===k?'on':''}" data-f="${k}">${k}<i>${P[k].length}</i></button>`).join('');
const q=cQuery.toLowerCase().trim();
const list=P[cFilter].filter(c=>(cSrc==='all'||c.src===cSrc)&&(!cHQ||c.missed||c.dur>=60)&&(!cSpam||!c.spam)&&(!q||(c.who+' '+c.num).toLowerCase().includes(q)));
$('cList').innerHTML=list.length?list.map(c=>{const col=c.missed?'#FF7B7B':c.dir==='out'?'#C4B5FD':'#9DB5FF';
const right=c.missed&&!c.cb?`<button class="jzl-cbk" data-cb="${c.id}">Call back</button>`:`<span class="jzl-dur">${c.missed?'Called back':dur(c.dur)}</span>`;
return `<div class="jzl-cr ${c.missed&&!c.cb?'jzl-miss':''}"><span class="jzl-ci" style="--c:${col}">${c.missed?IMISS:c.dir==='out'?IOUT:IIN}</span><div class="jzl-lcm"><p class="jzl-ln">${c.who||c.num}</p><p class="jzl-meta">${sd(c.src)}${c.src} · ${c.time}${c.first?' · <span class="jzl-new">New caller</span>':''}${c.spam?' · <span class="jzl-red">Spam</span>':''}</p></div>${right}</div>`;}).join(''):'<p class="jzl-empty">No calls match these filters.</p>';
}
function callBack(id,btn){
const c=calls.find(x=>x.id===id);if(!c||c.cb)return;
btn.disabled=true;btn.textContent='Calling…';
setTimeout(()=>{c.cb=true;calls.unshift({id:100+id,who:c.who,num:c.num,dir:'out',dur:134,src:c.src,time:'Just now',first:false});
renderCalls();flash('missCard');flash('outCard');banner('Called back '+c.num+'. Talked 2:14, logged to the lead.');},1200);
}
/* Reports */
function reportBody(t){
const booked=leads.filter(isBooked),lost=leads.filter(l=>l.status==='Lost'),rev=revenue();
if(t==='Lead source ROI'){const max=Math.max(1,...Object.keys(SRC).map(srcRev));
return Object.keys(SRC).map(s=>{const sp=SPEND[s],rv=srcRev(s),n=leads.filter(l=>l.src===s).length;const ret=sp?(rv/sp).toFixed(1)+'× return':(rv?'Organic':'No spend');
return `<div class="jzl-kv" style="border:0;padding-bottom:0"><span>${sd(s)} ${s} · ${n} lead${n===1?'':'s'}</span><b>${money(rv)}</b></div><p class="jzl-lm" style="font-size:10px">${money(sp)} spent · ${ret}</p><div class="jzl-rbar"><i style="width:${Math.max(3,rv/max*100)}%"></i></div>`;}).join('')+(rev?'':'<p class="jzl-lm" style="margin-top:4px">Tip: book a lead and add its job value, then reopen this report.</p>');}
if(t==='Call activity'){const m=calls.filter(c=>c.missed);
return `<div class="jzl-kv"><span>Total calls</span><b>${calls.length}</b></div><div class="jzl-kv"><span>Missed</span><b>${m.length}</b></div><div class="jzl-kv"><span>Not called back</span><b class="${m.some(c=>!c.cb)?'jzl-red':'jzl-teal'}">${m.filter(c=>!c.cb).length}</b></div><div class="jzl-kv"><span>First-time callers</span><b>${calls.filter(c=>c.first).length}</b></div>`;}
const decided=booked.length+lost.length;
return `<div class="jzl-kv"><span>Leads</span><b>${leads.length}</b></div><div class="jzl-kv"><span>Booked jobs</span><b>${booked.length}</b></div><div class="jzl-kv"><span>Revenue</span><b class="jzl-teal">${money(rev)}</b></div><div class="jzl-kv"><span>Ad spend</span><b>${money(TOTAL_SPEND)}</b></div><div class="jzl-kv"><span>Return</span><b>${(rev/TOTAL_SPEND).toFixed(1)}×</b></div><div class="jzl-kv"><span>Close rate</span><b>${decided?Math.round(booked.length/decided*100)+'%':'—'}</b></div>`;
}
function renderReports(){
if(!reports.length){$('rList').innerHTML='<div class="jzl-emptybox"><b>No reports yet</b><p>Create one to start preparing a client report.</p><button class="jzl-nb" data-newrep="">+ New report</button></div>';return;}
const list=reports.filter(r=>(rStatus==='all'||r.status===rStatus)&&(rType==='all'||r.type===rType));
$('rList').innerHTML=list.length?list.map(r=>`<div class="jzl-rc ${r.status==='Generating'?'jzl-shim':''} ${r.open?'jzl-open':''}" data-rep="${r.id}"><div class="jzl-rch"><span class="jzl-ri">${IDOC}</span><div class="jzl-lcm"><p class="jzl-ln">${r.type}</p><p class="jzl-lm">Nov 1 – Nov 25 · ${r.status==='Ready'?(r.open?'Tap to close':'Tap to open'):'Building from live data…'}</p></div><span class="jzl-chip ${r.status==='Ready'?'jzl-c-booked':'jzl-c-new'}">${r.status}</span></div>${r.status==='Ready'&&r.open?'<div class="jzl-rbody">'+reportBody(r.type)+'</div>':''}</div>`).join(''):'<p class="jzl-empty">No reports match these filters.</p>';
}
function createReport(type){
closeSheets();const r={id:++repId,type,status:'Generating',open:false};reports.unshift(r);renderReports();
setTimeout(()=>{r.status='Ready';r.open=true;reports.forEach(x=>{if(x!==r)x.open=false;});renderReports();},1300);
}
const AI={"1": {"q": 88, "ago": 12, "sum": "Marcus Bell from Northside called about water dripping through his kitchen ceiling, right under the sink, since early this morning. He already shut off the main valve and asked if someone could come out today and whether insurance claims are accepted. The agent confirmed an afternoon visit is possible, took his email (mbell.home@example.com) and said a technician would call before arriving.", "tags": ["New customer", "Urgency: High", "Sentiment: Stressed", "Appointment: Requested today"], "cust": "Marcus Bell", "svc": "Water damage", "val": "Insurance claim", "nba": "Confirm a technician arrival window for this afternoon and text Marcus the insurance photo checklist before the visit.", "next": "Estimate Scheduled", "tr": [["c", "Caller", "Hi, water is dripping through our kitchen ceiling, right under the sink."], ["t", "Agent", "Is it still running right now?"], ["c", "Caller", "No, I shut the main valve. Can someone come today? We have insurance."], ["t", "Agent", "Yes, we can be there this afternoon, and we work with insurance."]]}, "2": {"q": 64, "ago": 38, "sum": "Priya Nair from Westfield submitted a website form about a brown stain spreading across her bedroom ceiling after last week's rain. It's a two-story home and she mentioned she is collecting a few quotes before deciding. She left her email (priya.n@example.com) and prefers a call in the morning.", "tags": ["New customer", "Urgency: Medium", "Sentiment: Neutral", "Appointment: Not discussed"], "cust": "Priya Nair", "svc": "Roof leak", "val": "Not mentioned", "nba": "Call Priya tomorrow morning and offer an inspection slot this week so you're the first quote she gets.", "next": "Estimate Scheduled", "tr": [["c", "Form message", "There's a brown stain on the bedroom ceiling that keeps getting bigger since the rain last week. Two-story house. Getting a couple of quotes. Mornings are best."]]}, "3": {"q": 91, "ago": 21, "sum": "Lena Ortiz, property manager at Oakridge Property Group, reported a burst supply line in rental unit 2B downtown. The tenant has moved out for now and she needs extraction and drying started today. The owner has approved work up to $7,000 and wants an itemized invoice sent to l.ortiz@example.com.", "tags": ["Existing customer", "Urgency: High", "Sentiment: Direct", "Appointment: Requested today"], "cust": "Lena Ortiz", "svc": "Water extraction", "val": "$7,000 approved", "nba": "Dispatch a crew today and send Lena the itemized estimate so the owner can sign off before work begins.", "next": "Estimate Scheduled", "tr": [["c", "Form message", "Supply line burst in unit 2B. Tenant is out for now. Need extraction and drying started today. Owner approved up to $7,000, please itemize the invoice."]]}, "4": {"q": 94, "ago": 6, "sum": "Sofia Reyes from Maple Grove called back about the sump pump failure that left about two inches of water in her basement. She reviewed the $6,800 estimate for a new pump and drying and said she's ready to go ahead. She only needs a confirmed start date this week.", "tags": ["Existing customer", "Urgency: High", "Sentiment: Positive", "Appointment: Start date pending"], "cust": "Sofia Reyes", "svc": "Sump pump + drying", "val": "$6,800", "nba": "Confirm a start date this week and mark the job as Booked with the $6,800 estimate.", "next": "Booked", "tr": [["c", "Caller", "Hi, it's Sofia. I looked over the estimate for the sump pump and drying."], ["t", "Agent", "Great, any questions on the $6,800?"], ["c", "Caller", "No, it looks good. If you can start this week, we're ready."], ["t", "Agent", "Perfect, I'll confirm a start date and text you today."]]}, "5": {"q": 52, "ago": 95, "sum": "Leo Martins from Eastside sent a Yelp message about a musty smell in his basement. He wants mold testing done before deciding on any removal work and said weekends work best. No budget or timeline was mentioned.", "tags": ["New customer", "Urgency: Low", "Sentiment: Curious", "Appointment: Weekends preferred"], "cust": "Leo Martins", "svc": "Mold testing", "val": "Not mentioned", "nba": "Reply on Yelp with mold testing pricing and offer a Saturday morning slot.", "next": "Contacted", "tr": [["c", "Yelp message", "Hi, our basement has a musty smell. Do you do mold testing first before any removal? Weekends are best for us."]]}, "6": {"q": 25, "ago": 47, "sum": "An unidentified caller from Riverside asked whether there were any openings next week but didn't share a name, an address or the type of work needed. The agent offered availability and asked about the job. The caller said they would call back after checking with a family member.", "tags": ["New caller", "Urgency: Low", "Sentiment: Neutral", "Appointment: Not discussed"], "cust": "Unknown", "svc": "Not identified", "val": "Not mentioned", "nba": "Call back today to learn the type of work and the address before next week's openings fill up.", "next": "Follow Up", "tr": [["c", "Caller", "Hi, do you have any openings next week?"], ["t", "Agent", "We do. What kind of work do you need?"], ["c", "Caller", "I'll call back once I check with my husband."]]}};
const SPK='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10 3l1.7 5.1L17 10l-5.3 1.9L10 17l-1.7-5.1L3 10l5.3-1.9z"/><path d="M18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8z"/><path d="M18.5 3v3M17 4.5h3"/></svg>';
const IPLAY='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M7 4.5v15l12-7.5z"/></svg>',IPAUSE='<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
const IVOL='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/></svg>',IMUTE='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>';
let aiTok=0,aiPlay=null,aiSpd=1,aiMuted=false;
const dl=d=>Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
function aiStop(){if(aiPlay){clearInterval(aiPlay.t);aiPlay=null;}const b=document.querySelector('.jzl [data-aiplay]');if(b)b.innerHTML=IPLAY;}
function renderAI(l){
aiStop();const tok=++aiTok,box=$('aiBox'),a=AI[l.id],call=l.type==='Call';if(!a){box.innerHTML='';return;}
const dur=call?({1:184,4:312,6:96}[l.id]||120):0;box.dataset.dur=dur;box.dataset.k=0;
const qc=a.q>=80?'hi':a.q>=50?'md':'lo',ql=(a.q>=80?'High':a.q>=50?'Medium':'Low')+' quality · '+a.q;
const head='<div class="jzl-aih">'+SPK+'<p class="jzl-ait1">AI summary</p><span class="jzl-qp '+qc+'">'+ql+'</span></div>';
const player=call?'<div class="jzl-player" id="jzl-aiRec"><div class="jzl-pbar"><i id="jzl-aiProg"></i></div><button class="jzl-play" data-aiplay="" aria-label="Play call recording">'+IPLAY+'</button><span class="jzl-rect" id="jzl-aiTime">0:00 / '+dl(dur)+'</span><button class="jzl-spd" data-aispd="" aria-label="Playback speed">'+aiSpd+'x</button><button class="jzl-pic" data-aivol="" aria-label="Mute">'+(aiMuted?IMUTE:IVOL)+'</button><button class="jzl-pic" data-airep="" aria-label="Restart"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12a9 9 0 103-6.7L3 8"/><path d="M3 3v5h5"/></svg></button></div>':'';
const done=l.aiDone||l.status===a.next;
const full=()=>{
box.innerHTML='<span class="jzl-svc">'+a.svc+'</span><div class="jzl-aicard">'+head+
'<div class="jzl-aimeta"><span>'+(l.aiAt?'Analyzed just now':'Analyzed '+(a.ago>=60?Math.floor(a.ago/60)+' hr ago':a.ago+' min ago'))+'</span><button class="jzl-rean" data-aire="">Re-analyze</button></div>'+
'<p class="jzl-aitx" id="jzl-aiText"></p><div class="jzl-tags">'+a.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'+
'<p class="jzl-kf">Customer: <b>'+a.cust+'</b>&nbsp;&nbsp; Service: <b>'+a.svc+'</b></p><p class="jzl-kf">Mentioned value: <b>'+a.val+'</b></p>'+
'<div class="jzl-nba"><b>Next best action:</b> '+a.nba+'<div class="jzl-nbr"><button class="jzl-nbtn" data-ainext=""'+(done?' disabled=""':'')+'>'+(done?'Done ✓':'Apply')+'</button></div></div>'+
'<button class="jzl-trt" data-aitr=""><span>Transcript</span><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="jzl-tr" id="jzl-aiTr" hidden="">'+a.tr.map(x=>'<p class="jzl-bub '+x[0]+'"><small>'+x[1]+'</small>'+x[2]+'</p>').join('')+'</div></div>'+player;
const tx=$('aiText');
if(l.aiSeen||reduce){tx.textContent=a.sum;return;}
l.aiSeen=true;let i=0;
(function type(){if(tok!==aiTok)return;i=Math.min(a.sum.length,i+3);tx.innerHTML=a.sum.slice(0,i)+(i<a.sum.length?'<span class="jzl-caret"></span>':'');if(i<a.sum.length)setTimeout(type,14);})();};
if(l.aiSeen||reduce){full();return;}
box.innerHTML='<span class="jzl-svc">'+a.svc+'</span><div class="jzl-aicard jzl-thinking">'+head+'<div class="jzl-think"><span class="jzl-dots"><i></i><i></i><i></i></span>'+(call?'Listening to the call and summarizing…':'Reading the message and summarizing…')+'</div><div class="jzl-skel" style="width:94%"></div><div class="jzl-skel" style="width:86%"></div><div class="jzl-skel" style="width:70%"></div><div class="jzl-skel" style="width:52%"></div></div>'+player;
setTimeout(()=>{if(tok===aiTok)full();},1100);
}
function aiUI(){const box=$('aiBox'),dur=+box.dataset.dur||1,k=+box.dataset.k||0;const p=$('aiProg'),t=$('aiTime');if(p)p.style.width=(k*100)+'%';if(t)t.textContent=dl(Math.round(k*dur))+' / '+dl(dur);}
function aiToggle(){const btn=document.querySelector('.jzl [data-aiplay]');if(!btn)return;if(aiPlay){aiStop();return;}
const box=$('aiBox'),dur=+box.dataset.dur||120;if(+box.dataset.k>=1)box.dataset.k=0;btn.innerHTML=IPAUSE;
aiPlay={t:setInterval(()=>{let k=+box.dataset.k+(0.6*aiSpd)/dur;if(k>=1){k=1;box.dataset.k=k;aiUI();aiStop();return;}box.dataset.k=k;aiUI();},100)};}
function aiNext(btn){const a=AI[cur.id];if(!a||btn.disabled)return;cur.aiDone=true;btn.disabled=true;btn.textContent='Done ✓';
cur.status=a.next;setChip(cur.status,true);$('detail').scrollTo({top:0,behavior:reduce?'auto':'smooth'});
if(cur.status==='Booked'&&!cur.value){setTimeout(openValue,550);}else banner('Moved '+cur.name+' to '+cur.status+'.');}
/* Navigation */
const TABS=['home','opps','calls','reports','more'];
function hlSub(){document.querySelectorAll('.jzl .jzl-subtabs button').forEach(b=>b.classList.toggle('on',b.dataset.sub===(tab==='calls'?'calls':sub)));}
function go(t,s){
if(detailOpen)closeLead();
closeSheets();
if(t!==tab){const dir=TABS.indexOf(t)>TABS.indexOf(tab)?1:-1,out=$(tab),inn=$(t);
TABS.forEach(k=>{const el=$(k);el.classList.toggle('jzl-act',k===t);el.style.transform='';});
inn.style.scrollBehavior='auto';inn.scrollTop=0;inn.style.scrollBehavior='';
if(!reduce&&out.animate){out.style.visibility='visible';const a=out.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-dir*18)+'px)'}],{duration:220,easing:'cubic-bezier(.4,0,1,1)'});a.onfinish=()=>{out.style.visibility='';};
inn.animate([{opacity:0,transform:'translateX('+(dir*24)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});}
enter(inn);}
document.querySelectorAll('.jzl .jzl-tb').forEach(b=>b.classList.toggle('jzl-on',b.dataset.tab===t));$('tabInd').style.transform='translateX('+(TABS.indexOf(t)*100)+'%)';
tab=t;if(s)setSub(s);else hlSub();
}
function setSub(s){
if(s==='calls'){if(tab!=='calls')go('calls');return;}
sub=s;if(tab!=='opps')go('opps');
$('oLeads').hidden=s!=='leads';$('oPipe').hidden=s!=='pipeline';$('oLsa').hidden=s!=='lsa';hlSub();enter($('opps'));
}
function enter(el){el.classList.remove('jzl-enter');void el.offsetWidth;el.classList.add('jzl-enter');clearTimeout(el._et);el._et=setTimeout(()=>el.classList.remove('jzl-enter'),900);}
function soft(id){const el=$(id);if(el&&el.animate&&!reduce)el.animate([{opacity:.35},{opacity:1}],{duration:200,easing:'ease-out'});}
let bT;
function banner(txt){const b=$('banner');b.textContent=txt;b.classList.add('jzl-on');clearTimeout(bT);bT=setTimeout(()=>b.classList.remove('jzl-on'),2800);}
/* Lead detail */
function openLead(id){
const l=leads.find(x=>x.id===id);if(!l)return;cur=l;
$('dAv').innerHTML=av(l);$('dName').textContent=l.name;$('dDesc').textContent=l.desc;$('dVia').textContent=l.via;$('dPhone').textContent=l.phone;
$('dWhen').textContent='Received '+l.when;$('dSrc').textContent=l.src;$('dSvc').textContent=l.svc;$('dArea').textContent=l.area;$('dBest').textContent=l.best;$('dNotes').textContent=l.notes;
setChip(l.status,false);$('dVal').textContent=money(l.value);$('dVal').style.color=l.value?'var(--main)':'';
renderAI(l);$('detail').scrollTop=0;$('detail').style.transform='none';$(tab).style.transform='translateX(-25%)';detailOpen=true;
}
function closeLead(){aiStop();aiTok++;closeSheets();$('detail').style.transform='translateX(100%)';$(tab).style.transform='';detailOpen=false;refresh();setTimeout(()=>renderStats(true),300);}
function setChip(s,anim){const c=$('dChip');c.textContent=s;c.className='jzl-chip '+cls(s);if(anim){pop(c);$('statusRow').classList.add('jzl-glow');setTimeout(()=>$('statusRow').classList.remove('jzl-glow'),1200);}}
function openSheet(id){$('dim').classList.add('jzl-on');$(id).classList.add('jzl-on');}
function closeSheets(){$('dim').classList.remove('jzl-on');['statusSheet','valueSheet','repSheet','aiSheet'].forEach(k=>$(k).classList.remove('jzl-on'));}
function renderStages(){const s=cur.status;$('stages').innerHTML=STAGES.map(x=>`<div class="jzl-st" data-s="${x}"><span>${x}</span>${x===s?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#69E2DF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>':''}</div>`).join('');}
$('backBtn').onclick=closeLead;
$('statusRow').onclick=()=>{renderStages();openSheet('statusSheet');};
const openValue=()=>{$('valInput').value=cur.value?cur.value.toLocaleString('en-US'):'';openSheet('valueSheet');setTimeout(()=>$('valInput').focus({preventScroll:true}),350);};
$('valueRow').onclick=openValue;
$('dim').onclick=closeSheets;
$('stages').addEventListener('click',e=>{const st=e.target.closest('.jzl-st');if(!st)return;cur.status=st.dataset.s;renderStages();
setTimeout(()=>{closeSheets();setChip(st.dataset.s,true);if(st.dataset.s==='Booked'&&!cur.value)setTimeout(openValue,700);},220);});
$('valInput').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,7);e.target.value=d?(+d).toLocaleString('en-US'):'';});
function saveVal(){const v=+($('valInput').value.replace(/\D/g,''))||0;cur.value=v;$('dVal').textContent=money(v);$('dVal').style.color=v?'var(--main)':'';pop($('dVal'));closeSheets();}
$('saveVal').onclick=saveVal;
$('valInput').addEventListener('keydown',e=>{if(e.key==='Enter')saveVal();});
/* Assistant */
function answer(k){
if(k==='roi'){const rows=Object.keys(SRC).filter(s=>SPEND[s]>0).map(s=>[s,srcRev(s),SPEND[s]]);const best=rows.sort((a,b)=>b[1]/b[2]-a[1]/a[2])[0];
if(!best||!best[1])return 'No booked revenue yet this period. Open a lead, set it to Booked and add the job value, then ask me again.';
return `${best[0]} is leading at ${(best[1]/best[2]).toFixed(1)}× return: ${money(best[1])} in revenue on ${money(best[2])} of spend.`;}
if(k==='follow'){const n=leads.filter(l=>l.status==='New'),m=calls.filter(c=>c.missed&&!c.cb);
let s=n.length?`${n.length} new lead${n.length>1?'s':''} not contacted yet: ${n.map(l=>l.name).join(', ')}.`:'Every new lead has been contacted.';
s+=m.length?` Also, a missed call from ${m[0].num} hasn’t been called back.`:' All missed calls have been returned.';return s;}
const rev=revenue(),b=leads.filter(isBooked).length;
return rev?`${money(rev)} from ${b} booked job${b>1?'s':''}, on ${money(TOTAL_SPEND)} of ad spend. That’s a ${(rev/TOTAL_SPEND).toFixed(1)}× return.`:'Nothing booked yet this period. Mark a lead as Booked with its job value and your revenue shows up here instantly.';
}
const QS={roi:'Which source has the best return?',follow:'Which leads need follow-up?',rev:'What did I make this month?'};
function ask(k){const ch=$('aiChat');ch.insertAdjacentHTML('beforeend',`<p class="jzl-msg u">${QS[k]}</p>`);
const t=document.createElement('p');t.className='jzl-msg a';t.innerHTML='<span class="jzl-dots"><i></i><i></i><i></i></span>';ch.appendChild(t);ch.scrollTop=ch.scrollHeight;
setTimeout(()=>{t.textContent=answer(k);ch.scrollTop=ch.scrollHeight;},750);}
$('fab').onclick=()=>{if(detailOpen)closeLead();openSheet('aiSheet');};
/* One click handler for the whole phone */
$('scr').addEventListener('click',e=>{
const t=e.target;let x;const fb=t.closest('button');if(fb&&e.detail)setTimeout(()=>fb.blur(),0);
if((x=t.closest('[data-aiplay]'))){aiToggle();return;}
if((x=t.closest('[data-aitr]'))){const tr=$('aiTr');tr.hidden=!tr.hidden;x.classList.toggle('open',!tr.hidden);x.querySelector('span').textContent=tr.hidden?'Transcript':'Hide transcript';return;}
if((x=t.closest('[data-aire]'))){cur.aiSeen=false;cur.aiAt=true;renderAI(cur);return;}
if((x=t.closest('[data-aispd]'))){aiSpd=aiSpd===1?1.5:aiSpd===1.5?2:1;x.textContent=aiSpd+'x';return;}
if((x=t.closest('[data-aivol]'))){aiMuted=!aiMuted;x.innerHTML=aiMuted?IMUTE:IVOL;return;}
if((x=t.closest('[data-airep]'))){$('aiBox').dataset.k=0;aiUI();if(!aiPlay)aiToggle();return;}
if((x=t.closest('[data-dcall]'))){banner('Calling '+(cur?cur.phone:'')+'… In the app this rings through your business line.');return;}
if((x=t.closest('[data-ainext]'))){aiNext(x);return;}
if((x=t.closest('[data-tab]'))){go(x.dataset.tab);return;}
if((x=t.closest('[data-sub]'))){setSub(x.dataset.sub);return;}
if((x=t.closest('[data-cb]'))){callBack(+x.dataset.cb,x);return;}
if((x=t.closest('[data-go]'))){go(x.dataset.go,x.dataset.gosub);return;}
if((x=t.closest('[data-id]'))){openLead(+x.dataset.id);return;}
if((x=t.closest('#jzl-oPills [data-f],#jzl-oStats [data-f]'))){oFilter=x.dataset.f;renderOpps();soft('oList');return;}
if((x=t.closest('#jzl-cPills [data-f]'))){cFilter=x.dataset.f;renderCalls();soft('cList');return;}
if((x=t.closest('[data-tg]'))){x.classList.toggle('on');if(x.dataset.tg==='hq')cHQ=!cHQ;else cSpam=!cSpam;renderCalls();soft('cList');return;}
if((x=t.closest('[data-newrep]'))){openSheet('repSheet');return;}
if((x=t.closest('[data-type]'))){createReport(x.dataset.type);return;}
if((x=t.closest('[data-rep]'))){const r=reports.find(y=>y.id===+x.dataset.rep);if(r&&r.status==='Ready'){r.open=!r.open;renderReports();}return;}
if((x=t.closest('[data-act]'))){banner(x.dataset.act+' opens in the full JZ Leads app. Download it to explore.');return;}
if((x=t.closest('[data-ask]'))){ask(x.dataset.ask);return;}
});
$('oSearch').addEventListener('input',e=>{oQuery=e.target.value;renderOpps();});
$('cSearch').addEventListener('input',e=>{cQuery=e.target.value;renderCalls();});
$('cSrc').addEventListener('change',e=>{cSrc=e.target.value;renderCalls();soft('cList');});
$('rStatus').addEventListener('change',e=>{rStatus=e.target.value;renderReports();});
$('rType').addEventListener('change',e=>{rType=e.target.value;renderReports();});
function refresh(){renderHome();renderOpps();renderCalls();renderReports();}
function reset(){seedAll();closeSheets();if(detailOpen){$('detail').style.transform='translateX(100%)';detailOpen=false;}
shownRev=0;shownJobs=0;$('rev').textContent='$0';$('jobs').textContent='0';sub='leads';$('oLeads').hidden=false;$('oPipe').hidden=true;$('oLsa').hidden=true;go('home');refresh();showToast();}
$('resetBtn').onclick=reset;
function showToast(){const t=$('toast');t.classList.remove('jzl-on');setTimeout(()=>t.classList.add('jzl-on'),600);setTimeout(()=>t.classList.remove('jzl-on'),3800);}
$('signup').addEventListener('submit',e=>{e.preventDefault();$('thanks').textContent='Opening our booking page so you can pick a time.';window.location.assign('/schedule');});
seedAll();refresh();hlSub();$('tabInd').style.transform='translateX(0%)';showToast();
/* Floating hero chips */
try{(function(){const items=['Mold check · Yelp','Water leak · Local Services','Roof leak · Website','Flooded unit · Google Ads'];let i=0;const el=$('flt');
setInterval(()=>{if(reduce)return;el.style.opacity=0;setTimeout(()=>{i=(i+1)%items.length;el.textContent=items[i];el.style.opacity=1;},300);},3800);})();}catch(e){console.warn('JZ chips',e);}
/* Cursor spotlight on cards */
document.querySelectorAll('.jzl .jzl-step,.jzl .jzl-f,.jzl .jzl-node,.jzl .jzl-src,.jzl .jzl-nt,.jzl .jzl-faq details').forEach(el=>el.classList.add('jzl-spot'));
root.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.jzl-spot');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');});
/* Hero background */
try{(function(){
const cv=$('bg'),hero=$('top');if(!cv||!cv.getContext)return;const ctx=cv.getContext('2d');
let W=0,H=0,dpr=1,nodes=[],packets=[],ripples=[],tx=0,ty=0,run=false,last=0,spawnAt=0;
const COLS=['105,226,223','126,145,255','165,184,255'];
const LABELS=['New call','New form','+$4,200','Yelp lead','+$2,900','LSA lead','Booked','New text'];
function size(){const r=hero.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
const ph=document.querySelector('.jzl .jzl-phone').getBoundingClientRect();tx=ph.left-r.left+ph.width/2;ty=ph.top-r.top+ph.height*.42;
const n=Math.min(80,Math.round(W*H/16000));nodes=[];for(let i=0;i<n;i++)nodes.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,r:Math.random()*1.4+.6});}
function spawn(){const s=nodes[(Math.random()*nodes.length)|0];if(!s)return;const d=Math.hypot(tx-s.x,ty-s.y);if(d<180)return;
const mx=(s.x+tx)/2+(Math.random()-.5)*d*.5,my=(s.y+ty)/2+(Math.random()-.5)*d*.5;
packets.push({sx:s.x,sy:s.y,cx:mx,cy:my,t:0,sp:.0035+Math.random()*.003,c:COLS[(Math.random()*COLS.length)|0],lab:Math.random()<.35?LABELS[(Math.random()*LABELS.length)|0]:null});}
const bez=(p,t)=>{const u=1-t;return[u*u*p.sx+2*u*t*p.cx+t*t*tx,u*u*p.sy+2*u*t*p.cy+t*t*ty];};
function frame(now){if(!run)return;const dt=Math.min(50,now-(last||now));last=now;
ctx.clearRect(0,0,W,H);
for(const n of nodes){n.x+=n.vx*dt*.06;n.y+=n.vy*dt*.06;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;}
for(let i=0;i<nodes.length;i++){const a=nodes[i];for(let j=i+1;j<nodes.length;j++){const b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<15000){ctx.strokeStyle='rgba(126,145,255,'+(.11*(1-d/15000))+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
for(const n of nodes){ctx.fillStyle='rgba(165,184,255,.45)';ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,6.283);ctx.fill();}
if(now>spawnAt){spawn();spawnAt=now+520+Math.random()*500;}
ctx.font='600 11px "JZL DM Sans",system-ui,sans-serif';
packets=packets.filter(p=>{p.t+=p.sp*dt*.06;if(p.t>=1){ripples.push({r:30,a:.5,c:p.c});return false;}
for(let k=0;k<10;k++){const tt=Math.max(0,p.t-k*.012),q=bez(p,tt);ctx.fillStyle='rgba('+p.c+','+(.55*(1-k/10))+')';ctx.beginPath();ctx.arc(q[0],q[1],2.4*(1-k/12),0,6.283);ctx.fill();}
const h=bez(p,p.t);const g=ctx.createRadialGradient(h[0],h[1],0,h[0],h[1],14);g.addColorStop(0,'rgba('+p.c+',.55)');g.addColorStop(1,'rgba('+p.c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(h[0],h[1],14,0,6.283);ctx.fill();
if(p.lab&&p.t<.75){const al=Math.min(1,p.t*6)*(1-Math.max(0,(p.t-.55)/.2));ctx.fillStyle='rgba(242,245,249,'+(.55*al)+')';ctx.fillText(p.lab,h[0]+10,h[1]-8);}
return true;});
ripples=ripples.filter(r=>{r.r+=dt*.12;r.a-=dt*.0006;if(r.a<=0)return false;ctx.strokeStyle='rgba('+r.c+','+r.a+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(tx,ty,r.r+150,0,6.283);ctx.stroke();return true;});
requestAnimationFrame(frame);}
function start(){if(run||reduce)return;run=true;last=0;requestAnimationFrame(frame);}
function stop(){run=false;}
size();window.addEventListener('resize',()=>{size();});
if(reduce){ctx.clearRect(0,0,W,H);for(const n of nodes){ctx.fillStyle='rgba(165,184,255,.35)';ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,6.283);ctx.fill();}return;}
if('IntersectionObserver' in window){new IntersectionObserver(es=>{es[0].isIntersecting&&!document.hidden?start():stop();},{threshold:0}).observe(hero);}else start();
document.addEventListener('visibilitychange',()=>{document.hidden?stop():start();});
if(document.fonts)document.fonts.ready.then(size);
})();}catch(e){console.warn('JZ background',e);}
/* stage connectors: hide the line on the last chip of each wrapped row */
function fixStages(){const sp=[...document.querySelectorAll('.jzl .jzl-stages span')];sp.forEach((x,i)=>{const nx=sp[i+1];x.classList.toggle('jzl-end',!nx||nx.offsetTop>x.offsetTop+4);});}
fixStages();window.addEventListener('resize',fixStages);if(document.fonts)document.fonts.ready.then(fixStages);
/* ===== Visibility helper ===== */
function whenSeen(el,fn,th){
if(!('IntersectionObserver' in window)){fn();return;}
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){fn(en.target);io.unobserve(en.target);}});},{threshold:th||.18});
io.observe(el);
}
/* scroll reveal */
document.querySelectorAll('.jzl .jzl-rv').forEach(el=>whenSeen(el,()=>el.classList.add('jzl-in'),.12));
/* source bars */
whenSeen($('roiPanel'),()=>document.querySelectorAll('.jzl .jzl-bar i').forEach(i=>i.style.width=i.dataset.w));
/* ===== Live returns dashboard ===== */
let spend=[],rev=[],curSpend=0,curRev=0;
function initData(){spend=[];rev=[];let s=0,r=0;const bumps={4:1600,9:2600};for(let i=0;i<14;i++){s+=48+((i*37)%30);if(bumps[i])r+=bumps[i];spend.push(s);rev.push(r);}
const k=1012/s;spend=spend.map(v=>Math.round(v*k));curSpend=spend[spend.length-1];curRev=rev[rev.length-1];}
initData();
let PR=[],PS=[],hov=-1,mode='all',MAIN=[];
const events=[];
function line(arr,max){const n=arr.length,w=400,h=200,pad=7;return arr.map((v,i)=>[(i/(n-1))*w,h-pad-(v/max)*(h-pad)]);}
function toPath(p){const n=p.length;if(n<3)return p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
const dx=[],sl=[],m=[];for(let i=0;i<n-1;i++){dx[i]=p[i+1][0]-p[i][0];sl[i]=(p[i+1][1]-p[i][1])/dx[i];}
m[0]=sl[0];m[n-1]=sl[n-2];for(let i=1;i<n-1;i++){m[i]=(sl[i-1]*sl[i]<=0)?0:(sl[i-1]+sl[i])/2;}
for(let i=0;i<n-1;i++){if(sl[i]===0){m[i]=0;m[i+1]=0;continue;}const a=m[i]/sl[i],b=m[i+1]/sl[i],h=a*a+b*b;if(h>9){const t=3/Math.sqrt(h);m[i]=t*a*sl[i];m[i+1]=t*b*sl[i];}}
let d='M'+p[0][0].toFixed(1)+' '+p[0][1].toFixed(1);
for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=' C'+(p[i][0]+h).toFixed(1)+' '+(p[i][1]+m[i]*h).toFixed(1)+' '+(p[i+1][0]-h).toFixed(1)+' '+(p[i+1][1]-m[i+1]*h).toFixed(1)+' '+p[i+1][0].toFixed(1)+' '+p[i+1][1].toFixed(1);}
return d;}
function drawChart(){
const peak=Math.max(...rev,...spend)||1,max=peak*2.2,sp=mode==='spend';
PR=line(rev,max);PS=sp?line(spend,(Math.max(...spend)||1)*2.2):line(spend,max);MAIN=sp?PS:PR;
const d=toPath(MAIN);['pRev','pRev2','pGlow','pGlow2','pHi','pHiG','pFlow','pFlow2'].forEach(k=>$(k).setAttribute('d',d));
$('pSpend').setAttribute('d',sp?'M0 0':toPath(PS));$('pSpend').style.display=sp?'none':'';
$('akClipP').setAttribute('d',d+' L400 0 L0 0 Z');
const last=MAIN[MAIN.length-1];$('dot').setAttribute('cx',last[0]-3);$('dot').setAttribute('cy',last[1]);
buildMarks();
if(hov>=0)showHover(Math.min(hov,MAIN.length-1));
}
const short=n=>n>=1000?'$'+(n/1000).toFixed(n%1000?1:0)+'k':'$'+n;
function buildMarks(){
const g=$('akMarks');if(!g)return;
if(mode==='all'||typeof evIdx!=='function'){g.innerHTML='';return;}
const by={};events.filter(e=>e.t===mode).forEach(e=>{const i=evIdx(e);if(i<0)return;(by[i]=by[i]||[]).push(e);});
const keys=Object.keys(by).map(Number).sort((a,b)=>a-b);let h='';const LB={};let lx=1e9,lc=0;for(let n=keys.length-1;n>=0;n--){const x=MAIN[keys[n]][0];if(lx-x>=48&&lc<3){LB[keys[n]]=1;lx=x;lc++;}}
keys.forEach((i,n)=>{const p=MAIN[i],es=by[i],x=p[0],y=p[1],tx=Math.min(382,Math.max(18,x)),lab=!!LB[i];
if(mode==='book'){const amt=es.reduce((a,e)=>a+e.a,0);
h+='<rect class="jzl-mk-pill" x="'+(x-8)+'" y="0" width="16" height="'+y+'" fill="url(#jzl-akPill)"></rect><circle cx="'+x+'" cy="'+y+'" r="7.5" fill="#5cffc0" opacity=".45" filter="url(#jzl-akG4)"></circle><circle cx="'+x+'" cy="'+y+'" r="3" fill="#e8fff6"></circle>'+(lab?'<text class="jzl-mk-t" x="'+tx+'" y="'+Math.max(14,y-13)+'" fill="#5cffc0">+'+short(amt)+'</text>':'');}
else if(mode==='lead'){h+='<rect x="'+(x-.8)+'" y="'+y+'" width="1.6" height="'+(200-y)+'" fill="url(#jzl-akBeam)"></rect><circle class="jzl-mk-pulse" cx="'+x+'" cy="'+y+'" r="3.2" fill="none" stroke="#a5b8ff" stroke-width="1"></circle><circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#dfe6ff"></circle>'+(lab?'<text class="jzl-mk-t" x="'+tx+'" y="'+Math.max(14,y-10)+'" fill="#c9d6ff">'+(es.length>1?es.length+' leads':'Lead')+'</text>':'');}
else{h+='<circle cx="'+x+'" cy="'+y+'" r="6.5" fill="#7c9bff" opacity=".45" filter="url(#jzl-akG4)"></circle><circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#e6ebff"></circle>'+(lab?'<text class="jzl-mk-t" x="'+tx+'" y="'+Math.max(14,y-10)+'" fill="#b9c8ff">−'+money(es.reduce((a,e)=>a+e.a,0))+'</text>':'');}
});
g.innerHTML=h;}
const LGR={def:['#3cf2a0','#3fd6e8','#a77bff'],spend:['#7E91FF','#7c9bff','#c08bff']};
const LEG={all:'<span><i style="background:linear-gradient(90deg,#3cf2a0,#3fd6e8,#a77bff)"></i>Revenue</span><span><i style="background:repeating-linear-gradient(90deg,#7d8fd6 0 4px,transparent 4px 7px)"></i>Ad spend</span><span style="margin-left:auto">Hover the line</span>',
spend:'<span><i style="background:linear-gradient(90deg,#7E91FF,#7c9bff,#c08bff)"></i>Ad spend</span><span><i class="jzl-dotsw"></i>Each charge</span><span style="margin-left:auto">Showing ad spend</span>',
lead:'<span><i style="background:linear-gradient(90deg,#3cf2a0,#3fd6e8,#a77bff)"></i>Revenue</span><span><i class="jzl-dotsw"></i>New lead</span><span style="margin-left:auto">Showing when leads came in</span>',
book:'<span><i style="background:linear-gradient(90deg,#3cf2a0,#3fd6e8,#a77bff)"></i>Revenue</span><span><i class="jzl-pillsw"></i>Booked job</span><span style="margin-left:auto">Showing booked jobs</span>'};
function setMode(m){
mode=m;const sky=$('sky');['spend','lead','book'].forEach(k=>sky.classList.toggle('jzl-m-'+k,mode===k));
const c=mode==='spend'?LGR.spend:LGR.def;document.querySelectorAll('#jzl-akLine stop').forEach((st,i)=>st.setAttribute('stop-color',c[i]));
['pRev','pGlow'].forEach(k=>$(k).setAttribute('stroke',c[1]));
$('akLeg').innerHTML=LEG[mode];
const F={spend:['kSpend'],book:['kRev','kRoi']};['kSpend','kRev','kRoi'].forEach(k=>$(k).parentElement.classList.toggle('jzl-focus',(F[mode]||[]).includes(k)));
drawChart();showHover(pinIdx());
if(!reduce)['akLineG','akMarks','akSkyG','pSpend'].forEach(k=>{const el=$(k);if(el&&el.animate)el.animate([{opacity:0},{opacity:1}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'});});
}
function showHover(i){
const sky=$('sky');if(i<0){hov=-1;sky.classList.remove('jzl-hov');return;}
hov=i;const p=MAIN[i],step=400/(MAIN.length-1),fade=32,span=4*step;
$('akX').setAttribute('x1',p[0]);$('akX').setAttribute('x2',p[0]);$('akX').setAttribute('y2',p[1]-5);
$('akCross').setAttribute('y2',Math.max(1,p[1]-5));
['akPt','akHalo'].forEach(k=>{$(k).setAttribute('cx',p[0]);$(k).setAttribute('cy',p[1]);});
const x1=p[0]-span-fade,x2=p[0]+span+fade,tot=x2-x1,g=$('akHl');g.setAttribute('x1',x1);g.setAttribute('x2',x2);
$('akH1').setAttribute('offset',fade/tot);$('akH2').setAttribute('offset',1-fade/tot);
const r=rev[i],sp=spend[i];
const rt=(sp?(r/sp).toFixed(1):'0.0')+'× return';$('akTip').innerHTML=mode==='spend'?'<b>'+money(sp)+' invested</b>'+money(r)+' revenue · '+rt:'<b>'+money(r)+' revenue</b>'+money(sp)+' ad spend · '+rt;
const bw=sky.clientWidth,tw=$('akTip').offsetWidth||150,px=p[0]/400*bw;
$('akTip').style.left=Math.min(bw-tw/2-8,Math.max(tw/2+8,px))+'px';
sky.classList.add('jzl-hov');
}
(function(){const sv=$('skySvg');
function at(e){const r=sv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*400,step=400/(PR.length-1);showHover(Math.max(0,Math.min(PR.length-1,Math.round(x/step))));}
sv.addEventListener('pointermove',at);sv.addEventListener('pointerdown',at);
sv.addEventListener('pointerleave',()=>{hov=-1;showHover(pinIdx());});
})();
function tween(el,from,to,fmt){
if(reduce){el.textContent=fmt(to);return;}
const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/800),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(f);})(t0);
}
const roiFmt=v=>(Math.round(v*10)/10).toFixed(1)+'×';
function setKpis(prevS,prevR){
tween($('kSpend'),prevS,curSpend,money);
tween($('kRev'),prevR,curRev,money);
tween($('kRoi'),prevR/prevS,curRev/curSpend,roiFmt);
if(curRev>prevR){[$('kRev'),$('kRoi')].forEach(b=>{b.classList.add('jzl-up');setTimeout(()=>b.classList.remove('jzl-up'),1200);});}
}
const IC={
spend:['var(--accent)','<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F7F9FC" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>'],
lead:['color-mix(in srgb,var(--accent) 55%,var(--second))','<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#07111F" stroke-width="2.2"><path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/></svg>'],
book:['var(--main)','<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#07111F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>']
};
const EVENTS=[
{t:'spend',p:'Ad spend · Google Ads',s:'Daily budget charged',src:'Google Ads',a:41},
{t:'lead',p:'New lead · Pipe burst, garage',s:'Phone call · Local Services',src:'Local Services',how:'phone call'},
{t:'spend',p:'Ad spend · Local Services',s:'Lead charge',src:'Local Services',a:38},
{t:'book',p:'Booked · Ceiling repair',s:'Google Ads · job value saved',src:'Google Ads',a:2900},
{t:'lead',p:'New lead · Roof inspection',s:'Website form',src:'Website',how:'website form'},
{t:'spend',p:'Ad spend · Google Ads',s:'Daily budget charged',src:'Google Ads',a:44},
{t:'book',p:'Booked · Water damage cleanup',s:'Local Services · job value saved',src:'Local Services',a:3800},
{t:'spend',p:'Ad spend · Google Ads',s:'Daily budget charged',src:'Google Ads',a:39}
];
let evI=0,liveTimer=null,paused=false,done=false,shifted=0,absN=spend.length,feedF='all',openEv=null,evId=0;
const FL={all:'All',spend:'Spend',lead:'Leads',book:'Booked'};
const rf=(r,s)=>roiFmt(s?r/s:0);
function evIdx(e){const i=e.abs-shifted;return i>=0&&i<PR.length?i:-1;}
function pinIdx(){if(openEv==null)return -1;const e=events.find(x=>x.id===openEv);return e?evIdx(e):-1;}
function ago(e){const s=Math.round((Date.now()-e.time)/1000);return s<8?'just now':s<60?s+'s ago':Math.floor(s/60)+'m ago';}
function detail(e){
if(e.t==='spend')return '<b>'+money(e.a)+'</b> charged to '+e.src+'. Total invested is now <b>'+money(e.sA)+'</b> and return sits at <b>'+rf(e.rA,e.sA)+'</b>.';
if(e.t==='book')return '<b>+'+money(e.a)+'</b> job value from '+e.src+'. Revenue is now <b>'+money(e.rA)+'</b>, and return moved from '+rf(e.rB,e.sB)+' to <b>'+rf(e.rA,e.sA)+'</b>.';
return 'New '+e.how+' lead from '+e.src+'. In the app you would get a push alert right now and could call back in one tap.';}
function renderFeed(newId){
const cnt=k=>k==='all'?events.length:events.filter(e=>e.t===k).length;
$('fTabs').innerHTML=Object.keys(FL).map(k=>'<button type="button" class="jzl-ft '+(feedF===k?'on':'')+'" data-ff="'+k+'">'+FL[k]+'<i>'+cnt(k)+'</i></button>').join('');
const list=events.filter(e=>feedF==='all'||e.t===feedF).slice(0,6);
$('feed').innerHTML=list.length?list.map(e=>{
const amt=e.t==='spend'?'<em class="jzl-muted">−'+money(e.a)+'</em>':e.t==='book'?'<em class="jzl-teal">+'+money(e.a)+'</em>':'<em class="jzl-muted" style="font-weight:600">New</em>';
return '<div class="jzl-ev'+(e.id===newId?' jzl-evnew':'')+(openEv===e.id?' open':'')+'" data-ev="'+e.id+'" role="button" tabindex="0" aria-expanded="'+(openEv===e.id)+'"><span class="jzl-ico" style="background:'+IC[e.t][0]+';border-radius:9px">'+IC[e.t][1]+'</span><div><p>'+e.p+'</p><small>'+e.s+' · '+ago(e)+'</small></div>'+amt+'<span class="jzl-evx"><span>'+detail(e)+(evIdx(e)>=0?' <em>Shown on the chart above.</em>':'')+'</span></span></div>';}).join(''):'<p class="jzl-empty">Nothing here yet. It will show up as it happens.</p>';
}
function pushEv(ev){ev.id=++evId;ev.time=Date.now();events.unshift(ev);if(events.length>40)events.pop();renderFeed(ev.id);buildMarks();}
function seedEv(){[{t:'spend',p:'Ad spend · Google Ads',s:'Daily budget charged',src:'Google Ads',a:46},{t:'lead',p:'New lead · Water leak, kitchen',s:'Phone call · Local Services',src:'Local Services',how:'phone call'},{t:'book',p:'Booked · Roof leak, bedroom',s:'Google Ads · job value saved',src:'Google Ads',a:2600}].forEach(e=>{e.abs=absN-1;e.sA=e.sB=curSpend;e.rA=curRev;e.rB=e.t==='book'?curRev-e.a:curRev;pushEv(e);});}
function celebrate(a){if(reduce)return;const sky=$('sky');sky.classList.remove('jzl-flash');void sky.offsetWidth;sky.classList.add('jzl-flash');
const last=MAIN[MAIN.length-1],pop=$('akPop'),w=sky.clientWidth;pop.textContent='+'+money(a);pop.style.left=Math.min(w-44,last[0]/400*w)+'px';pop.style.top=(last[1]/200*sky.clientHeight)+'px';
pop.classList.remove('on');void pop.offsetWidth;pop.classList.add('on');
const ring=$('akRing');ring.setAttribute('cx',last[0]-3);ring.setAttribute('cy',last[1]);ring.classList.remove('on');void ring.getBoundingClientRect();ring.classList.add('on');}
function setLive(){const b=$('liveBtn');b.classList.toggle('jzl-paused',paused||done);b.innerHTML='<i></i>'+(done?'Replay':paused?'Paused':'Live');}
function startLive(){if(!reduce&&!liveTimer)liveTimer=setInterval(tick,2600);}
function tick(){
if(paused)return;
const ev=Object.assign({},EVENTS[evI%EVENTS.length]);evI++;
const pS=curSpend,pR=curRev;
if(ev.t==='spend')curSpend+=ev.a;
if(ev.t==='book')curRev+=ev.a;
if(ev.t!=='lead'){spend.push(curSpend);rev.push(curRev);absN++;if(spend.length>24){spend.shift();rev.shift();shifted++;}}
ev.abs=absN-1;ev.sB=pS;ev.rB=pR;ev.sA=curSpend;ev.rA=curRev;
if(ev.t!=='lead'){drawChart();setKpis(pS,pR);}
pushEv(ev);
if(ev.t==='book')celebrate(ev.a);
if(evI>=EVENTS.length*3){clearInterval(liveTimer);liveTimer=null;done=true;setLive();}
}
function replay(){initData();evI=0;shifted=0;absN=spend.length;events.length=0;openEv=null;done=false;paused=false;
drawChart();$('kSpend').textContent=money(curSpend);$('kRev').textContent=money(curRev);$('kRoi').textContent=roiFmt(curRev/curSpend);
seedEv();showHover(-1);setLive();startLive();}
$('liveBtn').onclick=()=>{if(done){replay();return;}paused=!paused;setLive();};
function toggleEv(id){openEv=openEv===id?null:id;renderFeed();showHover(pinIdx());}
$('feed').addEventListener('click',e=>{const r=e.target.closest('[data-ev]');if(r)toggleEv(+r.dataset.ev);});
$('feed').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const r=e.target.closest('[data-ev]');if(r){e.preventDefault();toggleEv(+r.dataset.ev);}});
$('feed').addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const r=e.target.closest('[data-ev]');if(!r)return;const ev=events.find(x=>x.id===+r.dataset.ev);const i=ev?evIdx(ev):-1;showHover(i>=0?i:pinIdx());});
$('feed').addEventListener('pointerleave',()=>showHover(pinIdx()));
$('fTabs').addEventListener('click',e=>{const b=e.target.closest('[data-ff]');if(!b)return;feedF=b.dataset.ff;renderFeed();setMode(feedF);const f=$('feed');if(f.animate&&!reduce)f.animate([{opacity:.3},{opacity:1}],{duration:220});});
setInterval(()=>{if(!paused&&events.length)renderFeed();},8000);
drawChart();
seedEv();
$('kRoi').textContent=roiFmt(curRev/curSpend);
whenSeen($('dash'),()=>{$('sky').classList.add('jzl-lit');startLive();},.3);
/* ===== Page-wide background: drifting data motes, cursor glow, streaks ===== */
try{(function(){
const cv=$('pfx');if(!cv||!cv.getContext)return;const ctx=cv.getContext('2d');
let W=0,H=0,dpr=1,P=[],mx=-999,my=-999,run=false,lastY=window.scrollY,last=0,streaks=[],nextStreak=0;
const COL=['105,226,223','126,145,255','167,123,255'];
const SPR=COL.map(c=>{const o=document.createElement('canvas');o.width=o.height=64;const x=o.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+c+',1)');g.addColorStop(.1,'rgba('+c+',.9)');g.addColorStop(.28,'rgba('+c+',.28)');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(0,0,64,64);return o;});
function mk(){const z=Math.random(),ci=(Math.random()*3)|0;return{x:Math.random()*W,y:Math.random()*H,z:z,r:.5+z*1.5,vy:-(0.04+z*0.16),ph:Math.random()*6.28,ci:ci,c:COL[ci]};}
function size(){const nw=cv.clientWidth,nh=cv.clientHeight,changed=nw!==W;dpr=Math.min(2,window.devicePixelRatio||1);W=nw;H=nh;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
if(changed||!P.length){const n=Math.min(90,Math.round(W*H/15000));P=[];for(let i=0;i<n;i++)P.push(mk());}}
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;},{passive:true});
document.addEventListener('pointerleave',()=>{mx=my=-999;});
function frame(t){if(!run)return;const dt=Math.min(50,t-(last||t));last=t;
const sy=window.scrollY,ds=sy-lastY;lastY=sy;
ctx.clearRect(0,0,W,H);
const on=mx>-900;
if(on){const g=ctx.createRadialGradient(mx,my,0,mx,my,280);g.addColorStop(0,'rgba(105,226,223,.11)');g.addColorStop(1,'rgba(105,226,223,0)');ctx.fillStyle=g;ctx.fillRect(mx-280,my-280,560,560);}
for(const p of P){p.y+=p.vy*dt*.06-ds*(.12+p.z*.45);p.ph+=dt*.0018;
if(on){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<12000){const d=Math.sqrt(d2)+1,f=(1-d2/12000)*1.4;p.x+=dx/d*f;p.y+=dy/d*f;}}
if(p.y<-12){p.y=H+10;p.x=Math.random()*W;}else if(p.y>H+14){p.y=-10;p.x=Math.random()*W;}
const al=(.3+p.z*.6)*(.5+.5*Math.sin(p.ph)),sz=p.r*(p.z>.7?14:9);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al;ctx.drawImage(SPR[p.ci],p.x-sz/2,p.y-sz/2,sz,sz);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
if(on){ctx.lineWidth=1;for(const p of P){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<30000&&d2>11000){ctx.strokeStyle='rgba(105,226,223,'+(.16*(1-d2/30000))+')';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.stroke();}}}
if(t>nextStreak){if(nextStreak)streaks.push({x:Math.random()*W*.7,y:Math.random()*H*.45,l:0});nextStreak=t+6000+Math.random()*7000;}
streaks=streaks.filter(s=>{s.l+=dt*.0011;if(s.l>1)return false;const x=s.x+s.l*W*.3,y=s.y+s.l*H*.16,L=110;const g=ctx.createLinearGradient(x-L,y-L*.5,x,y);g.addColorStop(0,'rgba(232,255,246,0)');g.addColorStop(1,'rgba(232,255,246,'+(.55*(1-s.l))+')');ctx.strokeStyle=g;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-L,y-L*.5);ctx.lineTo(x,y);ctx.stroke();return true;});
requestAnimationFrame(frame);}
size();window.addEventListener('resize',size);
if(reduce){for(const p of P){ctx.fillStyle='rgba('+p.c+',.3)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();}return;}
function start(){if(!run&&!document.hidden){run=true;last=0;requestAnimationFrame(frame);}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else start();});
start();
})();}catch(e){console.warn('JZ page fx',e);}
/* ===== Force field: particles mapped from a brightness map, pushed by the cursor ===== */
try{(function(){
const cv=$('ff'),sec=$('start');if(!cv||!cv.getContext||!sec)return;
const ctx=cv.getContext('2d'),D=cv.dataset,num=(k,d)=>{const v=parseFloat(D[k]);return isNaN(v)?d:v;};
const P={hue:num('hue',158),span:num('hueSpan',110),sat:num('saturation',85),spacing:Math.max(4,num('spacing',10)),density:num('density',1),
minS:num('minStroke',1.6),maxS:num('maxStroke',4.4),force:num('force',16),radius:num('radius',150),friction:num('friction',.9),restore:num('restore',.05)};
const HB=8,LB=6;let W=0,H=0,dpr=1,pts=[],buckets=[],cols=[],mx=W/2,my=H/2,tx=-9999,ty=-9999,lastMove=-1e9,run=false,visible=false;
// Brightness map: layered ridges that climb left to right, like revenue growing over time.
function buildMap(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
x.fillStyle='#000';x.fillRect(0,0,w,h);
[{b:.62,a:.13,r:.26,al:.42,s:1.3},{b:.74,a:.1,r:.22,al:.7,s:2.7},{b:.86,a:.07,r:.16,al:1,s:4.1}].forEach(L=>{
const top=h*(L.b-L.a-L.r-.05),g=x.createLinearGradient(0,top,0,h);g.addColorStop(0,'rgba(255,255,255,'+L.al+')');g.addColorStop(.35,'rgba(255,255,255,'+(L.al*.55)+')');g.addColorStop(1,'rgba(255,255,255,'+(L.al*.12)+')');
x.fillStyle=g;x.beginPath();x.moveTo(0,h);
for(let i=0;i<=160;i++){const t=i/160,n=.5*Math.sin(t*9+L.s)+.3*Math.sin(t*23+L.s*2)+.2*Math.sin(t*51+L.s*3);x.lineTo(t*w,h*(L.b-L.r*t-L.a*n));}
x.lineTo(w,h);x.closePath();x.fill();});
return x.getImageData(0,0,w,h).data;}
function palette(){cols=[];for(let hb=0;hb<HB;hb++){for(let lb=0;lb<LB;lb++){const hue=P.hue+P.span*hb/(HB-1),l=42+lb*(46/(LB-1));cols.push('hsla('+hue.toFixed(0)+','+P.sat+'%,'+l.toFixed(0)+'%,'+(.7+lb*.06)+')');}}}
function generate(){
const r=sec.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);if(!W||!H)return;
dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
const map=buildMap(W,H),sp=W<640?Math.max(P.spacing,12):P.spacing;pts=[];
for(let y=0;y<H;y+=sp){for(let x=0;x<W;x+=sp){if(Math.random()>P.density)continue;
const jx=x+(Math.random()-.5)*sp*.35,jy=y+(Math.random()-.5)*sp*.35,v=map[((Math.min(H-1,Math.max(0,jy|0)))*W+Math.min(W-1,Math.max(0,jx|0)))*4]/255;
if(v<.06)continue;pts.push(mk(jx,jy,v));}}
const stars=Math.round(W*H/9000);for(let i=0;i<stars;i++){const v=.25+Math.random()*.6;pts.push(mk(Math.random()*W,Math.random()*H*.42,v*.8));}
buckets=cols.map(()=>[]);pts.forEach(p=>buckets[p.c].push(p));
mx=W*.5;my=H*.7;}
function mk(x,y,v){const hb=Math.max(0,Math.min(HB-1,Math.floor(x/Math.max(1,W)*HB))),lb=Math.max(0,Math.min(LB-1,Math.floor(v*LB)));return{x:x,y:y,ox:x,oy:y,vx:0,vy:0,s:P.minS+v*(P.maxS-P.minS),c:hb*LB+lb};}
function step(t){
// with no cursor, a slow "ghost" sweeps through so the effect shows on phones and idle screens
if(t-lastMove>2600){tx=W*(.5+.42*Math.sin(t*.00032));ty=H*(.74+.1*Math.sin(t*.00071));}
mx+=(tx-mx)*.1;my+=(ty-my)*.1;
const R=P.radius,R2=R*R;
for(const p of pts){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;
if(d2<R2){const d=Math.sqrt(d2)||1,f=P.force/Math.max(1,d);p.vx+=dx/d*f;p.vy+=dy/d*f;}
p.vx=p.vx*P.friction-(p.x-p.ox)*P.restore;p.vy=p.vy*P.friction-(p.y-p.oy)*P.restore;p.x+=p.vx;p.y+=p.vy;}}
function draw(){ctx.clearRect(0,0,W,H);
const g=ctx.createRadialGradient(mx,my,0,mx,my,P.radius*1.3);g.addColorStop(0,'rgba(105,226,223,.12)');g.addColorStop(1,'rgba(105,226,223,0)');ctx.fillStyle=g;ctx.fillRect(mx-P.radius*1.3,my-P.radius*1.3,P.radius*2.6,P.radius*2.6);
ctx.globalCompositeOperation='lighter';const R=P.radius;
for(let i=0;i<buckets.length;i++){const b=buckets[i];if(!b.length)continue;ctx.fillStyle=cols[i];ctx.beginPath();
for(const p of b){const dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy);let s=p.s;if(d<R)s*=1+(1-d/R);const r=s/2;ctx.moveTo(p.x+r,p.y);ctx.arc(p.x,p.y,r,0,6.283);}
ctx.fill();}
ctx.globalCompositeOperation='source-over';}
function frame(t){if(!run)return;step(t);draw();requestAnimationFrame(frame);}
function start(){if(!run&&visible&&!document.hidden&&!reduce){run=true;requestAnimationFrame(frame);}}
sec.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;lastMove=performance.now();},{passive:true});
sec.addEventListener('pointerleave',()=>{lastMove=-1e9;});
palette();generate();if(reduce){draw();}
let lw=W;window.addEventListener('resize',()=>{const w=Math.round(sec.getBoundingClientRect().width);if(Math.abs(w-lw)>40){lw=w;generate();if(!run)draw();}});
if('IntersectionObserver' in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else run=false;},{threshold:0}).observe(sec);}else{visible=true;start();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else start();});
if(document.fonts)document.fonts.ready.then(()=>{const r=sec.getBoundingClientRect();if(Math.abs(r.height-H)>20){generate();if(!run)draw();}});
})();}catch(e){console.warn('JZ force field',e);}
/* ===== Comet cursor: a bright dot with a short teal-to-periwinkle tail; buttons still lean toward it ===== */
try{(function(){
const R=root,cfg=R.dataset;if(cfg.cursor==='off'||!window.matchMedia)return;
if(matchMedia('(hover: none), (pointer: coarse)').matches)return;
const MAG=reduce?0:(parseFloat(cfg.magneticFactor)||.35),LEN=reduce?0:22;
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.className='jzl-comet';
cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;margin:0;padding:0;border:0;pointer-events:none;z-index:2147483646;background:transparent';
document.body.appendChild(cv);const ctx=cv.getContext('2d');
let W=0,H=0,dpr=1,mx=-99,my=-99,x=-99,y=-99,inside=false,started=false,hovEl=null,trail=[],hr=3.5;
function size(){dpr=Math.min(2,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
size();window.addEventListener('resize',size);
const SEL='.jzl-btn,.jzl-store,.jzl-brand,.jzl-links a,button.jzl-live,.jzl-ft,.jzl-reset,[data-magnetic]';
const springs=new Map();const sp=el=>{let s=springs.get(el);if(!s){s={x:0,y:0,vx:0,vy:0,tx:0,ty:0};springs.set(el,s);}return s;};
window.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;
mx=e.clientX;my=e.clientY;if(!started){x=mx;y=my;started=true;}
const t=e.target;inside=!!(t&&t.nodeType===1&&R.contains(t));
let m2=inside?t.closest(SEL):null;if(m2&&m2.closest('.jzl-scr'))m2=null;
if(m2!==hovEl){if(hovEl){const o=sp(hovEl);o.tx=0;o.ty=0;}hovEl=m2;}
if(hovEl&&MAG){const q=hovEl.getBoundingClientRect(),s=sp(hovEl);s.tx=(mx-(q.left+q.width/2-s.x))*MAG;s.ty=(my-(q.top+q.height/2-s.y))*MAG;}
},{passive:true});
document.addEventListener('mouseout',e=>{if(!e.relatedTarget)inside=false;});
const A=[105,226,223],B=[126,145,255];
function frame(){
springs.forEach((s,el)=>{s.vx=(s.vx+(s.tx-s.x)*.14)*.72;s.vy=(s.vy+(s.ty-s.y)*.14)*.72;s.x+=s.vx;s.y+=s.vy;
if(el!==hovEl&&Math.abs(s.x)<.05&&Math.abs(s.y)<.05&&Math.abs(s.vx)<.05&&Math.abs(s.vy)<.05){el.style.translate='';springs.delete(el);}else el.style.translate=s.x.toFixed(2)+'px '+s.y.toFixed(2)+'px';});
const k=reduce?1:.45;x+=(mx-x)*k;y+=(my-y)*k;
if(inside)trail.unshift([x,y]);
trail.length=Math.min(trail.length,inside?LEN:Math.max(0,trail.length-2));
ctx.clearRect(0,0,W,H);
ctx.lineCap='round';
const MAXPX=60,dd=[0];for(let i=1;i<trail.length;i++){dd[i]=dd[i-1]+Math.hypot(trail[i][0]-trail[i-1][0],trail[i][1]-trail[i-1][1]);if(dd[i]>MAXPX){const r=(MAXPX-dd[i-1])/((dd[i]-dd[i-1])||1);trail[i]=[trail[i-1][0]+(trail[i][0]-trail[i-1][0])*r,trail[i-1][1]+(trail[i][1]-trail[i-1][1])*r];dd[i]=MAXPX;trail.length=i+1;break;}}
for(let i=trail.length-1;i>0;i--){const p=Math.min(1,Math.max(i/LEN,dd[i]/MAXPX)),f=1-p,c=[A[0]+(B[0]-A[0])*p,A[1]+(B[1]-A[1])*p,A[2]+(B[2]-A[2])*p];
ctx.strokeStyle='rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(f*.8).toFixed(3)+')';ctx.lineWidth=1+f*5;
ctx.beginPath();ctx.moveTo(trail[i][0],trail[i][1]);ctx.lineTo(trail[i-1][0],trail[i-1][1]);ctx.stroke();}
hr+=((hovEl?5.5:3.5)-hr)*.25;
if(inside){const g=ctx.createRadialGradient(x,y,0,x,y,hr*4);g.addColorStop(0,'rgba(105,226,223,.35)');g.addColorStop(1,'rgba(105,226,223,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,hr*4,0,6.283);ctx.fill();
ctx.fillStyle='#E8FFF6';ctx.beginPath();ctx.arc(x,y,hr,0,6.283);ctx.fill();}
requestAnimationFrame(frame);}
requestAnimationFrame(frame);
})();}catch(e){console.warn('JZ comet cursor',e);}
/* ===== Peak Chart, adapted from "Peak Chart" by Louis Studios (studios.lou15.com). Used on the Spend vs. revenue cards. ===== */
try{(function(){
const hosts=[...document.querySelectorAll('.jzl [data-peak]')];if(!hosts.length)return;
const CW=540,CH=696,CR=56,HN=CH/CW,RN=CR/CW,BX=.32*CW,BY=.16*CW;
const FIELD_FILL='#1678ff';
const FIELD_SHADES=[{shape:[.4748,.8152,.7509,.8801,.7026],color:'#000000',opacity:1},{shape:[.3741,.2723,.7371,.3009,.1168],color:'#020000',opacity:1},{shape:[.7846,.0251,.3833,.1301,-.5566],color:'#2e85ff',opacity:.4756},{shape:[.6206,-.2018,.1282,.5909,.2754],color:'#3584ff',opacity:.3146},{shape:[.6,1.2391,.827,.2111,-1.6357],color:'#000d1e',opacity:1},{shape:[.0964,.5388,1000,.1285,.5421],color:'#000005',opacity:.2298}];
const FIELD_RIMS=[{shape:[.1207,-.0365,.0492],color:'#2667ff',opacity:1},{shape:[.0667,-.0166,.0176],color:'#467dff',opacity:1},{shape:[.037,-.0134,.0154],color:'#c2ffff',opacity:.8091}];
const HALO={cx:.4996,cy:.6438,sx:.2498,sy:.2433,opacity:.845,color:'#0e50ff'};
const BREATH_GAIN=.42,GRAIN=1.7,BACKDROP='#08101a';
const PLOT_X0=20.29,PLOT_X1=503.69,PLOT_TOP=158.49,PLOT_BOTTOM=385.28,LINE_W=7.1,LINE_COLOR='#6496e2',LINE_FALLOFF=108,LINE_POWER=1.44,LINE_CENTER=12;
const DOT_R=13,DOT_DX=8,DOT_DY=2.6,GRID_DX=40.64,GRID_DY=40.07,GRID_Y0=468.7,GRID_COLOR='#5a87e1',GRID_ALPHA=.23;
const T_GRID=.9,T_DRAW0=.25,T_DRAW=2.1,T_NUM0=1,T_NUM=1.7,T_ARROW=2.65,T_REST=3.3,T_BREATH=4.6,T_MORPH=.75;
const BASE_ACCENT='#4f8ef7',DOT_TOP='#2680ff',DOT_MID='#75aafa',DOT_BOTTOM='#d0e4fd',DOT_GLOW='#287dff',PULSE_COLOR='#78afff';
const clamp01=x=>x<0?0:x>1?1:x,smooth=x=>{const t=clamp01(x);return t*t*(3-2*t);};
const easeInOut=x=>{const t=clamp01(x);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},easeOut=x=>1-Math.pow(1-clamp01(x),3);
const backOut=x=>{const t=clamp01(x),c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
function erf(x){const s=x<0?-1:1,a=Math.abs(x),t=1/(1+.3275911*a);const y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a);return s*y;}
const phi=x=>.5*(1+erf(x/Math.SQRT2));
function sdf(u,v){const qx=Math.abs(u-.5)-(.5-RN),qy=Math.abs(v-HN/2)-(HN/2-RN),ox=Math.max(qx,0),oy=Math.max(qy,0);return Math.sqrt(ox*ox+oy*oy)+Math.min(Math.max(qx,qy),0)-RN;}
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6d2b79f5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function rgbOf(c){c=c.trim();const h=/^#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/i.exec(c);if(h){const x=h[1].length===3?h[1].split('').map(d=>d+d).join(''):h[1];return[parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16)];}const m=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(c);return m?[+m[1],+m[2],+m[3]]:[0,0,0];}
const rgba=(c,a)=>'rgba('+rgbOf(c).join(',')+','+a.toFixed(4)+')';
function hslOf(c){if(!/^\s*(#|rgb)/i.test(c))return null;const[r,g,b]=rgbOf(c).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d===0)return[0,0];const sat=d/(1-Math.abs(2*l-1));const h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return[(h*60+360)%360,sat];}
function makeCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
function buildField(px,seed){const w=Math.round(px),h=Math.round(px*HN),rest=makeCanvas(w,h),lift=makeCanvas(w,h),c1=rest.getContext('2d'),c2=lift.getContext('2d'),i1=c1.createImageData(w,h),i2=c2.createImageData(w,h),d1=i1.data,d2=i2.data,rand=rng(seed),fill=rgbOf(FIELD_FILL);
const shades=FIELD_SHADES.map(({shape:[cx,cy,sx,sy,th],color,opacity})=>({cx,cy,isx:1/Math.abs(sx),isy:1/Math.abs(sy),c:Math.cos(th),s:Math.sin(th),rgb:rgbOf(color),a:opacity}));
const rims=FIELD_RIMS.map(({shape:[off,sp,sg],color,opacity})=>({off,sp,sg,rgb:rgbOf(color),a:opacity}));const k2=1+BREATH_GAIN;
for(let j=0;j<h;j++){const v=(j+.5)/w;for(let i=0;i<w;i++){const u=(i+.5)/w;let r=fill[0],g=fill[1],b=fill[2];
for(const o of shades){const du=u-o.cx,dv=v-o.cy,x=(o.c*du+o.s*dv)*o.isx,y=(-o.s*du+o.c*dv)*o.isy,m=o.a*Math.exp(-.5*(x*x+y*y));r+=m*(o.rgb[0]-r);g+=m*(o.rgb[1]-g);b+=m*(o.rgb[2]-b);}
let r2=r,g2=g,b2=b;
for(const o of rims){const vs=v+o.off,dx=Math.min(u,1-u),dy=Math.min(vs,HN-vs),ratio=Math.min(1,phi((-sdf(u,vs)-o.sp)/o.sg)/Math.max(1e-9,phi((Math.min(dx,dy)-o.sp)/o.sg))),k=1-phi((dx-o.sp)/o.sg)*phi((dy-o.sp)/o.sg)*ratio,m=o.a*k;
r+=m*(o.rgb[0]-r);g+=m*(o.rgb[1]-g);b+=m*(o.rgb[2]-b);const m2=Math.min(1,m*k2);r2+=m2*(o.rgb[0]-r2);g2+=m2*(o.rgb[1]-g2);b2+=m2*(o.rgb[2]-b2);}
const n=(rand()+rand()+rand()-1.5)*2*GRAIN,p=(j*w+i)*4;d1[p]=r+n;d1[p+1]=g+n;d1[p+2]=b+n;d1[p+3]=255;d2[p]=r2+n;d2[p+1]=g2+n;d2[p+2]=b2+n;d2[p+3]=255;}}
c1.putImageData(i1,0,0);c2.putImageData(i2,0,0);return{rest,lift};}
function buildHalo(px){const s=.25,w=Math.max(8,Math.round((CW+2*BX)*px*s/CW)),h=Math.max(8,Math.round((CH+2*BY)*px*s/CW)),c=makeCanvas(w,h),ctx=c.getContext('2d'),img=ctx.createImageData(w,h),[hr,hg,hb]=rgbOf(HALO.color);
for(let j=0;j<h;j++){const v=((j+.5)/h*(CH+2*BY)-BY)/CW;for(let i=0;i<w;i++){const u=((i+.5)/w*(CW+2*BX)-BX)/CW,a=(u-HALO.cx)/HALO.sx,e=(v-HALO.cy)/HALO.sy,k=Math.exp(-.5*(a*a+e*e))*HALO.opacity,p=(j*w+i)*4;img.data[p]=hr;img.data[p+1]=hg;img.data[p+2]=hb;img.data[p+3]=Math.min(255,k*255);}}
ctx.putImageData(img,0,0);return c;}
function buildGrid(px){const w=Math.round(px),h=Math.round(px*HN),c=makeCanvas(w,h),ctx=c.getContext('2d'),s=px/CW;ctx.scale(s,s);ctx.strokeStyle=GRID_COLOR;ctx.lineWidth=1;ctx.beginPath();
for(let k=-6;k<=6;k++){const x=CW/2+GRID_DX*k;ctx.moveTo(x,250);ctx.lineTo(x,CH);}
for(let k=-6;k<=6;k++){const y=GRID_Y0+GRID_DY*k;if(y<250||y>CH)continue;ctx.moveTo(0,y);ctx.lineTo(CW,y);}ctx.stroke();
const mw=64,mh=Math.round(64*HN),m=makeCanvas(mw,mh),mc=m.getContext('2d'),img=mc.createImageData(mw,mh);
for(let j=0;j<mh;j++){const y=(j+.5)/mh*CH,my=smooth((y-350)/230);for(let i=0;i<mw;i++){const x=(i+.5)/mw*CW,mx=Math.exp(-.5*Math.pow((x-CW/2)/92,2));img.data[(j*mw+i)*4+3]=Math.round(255*GRID_ALPHA*mx*my);}}
mc.putImageData(img,0,0);ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='destination-in';ctx.imageSmoothingEnabled=true;ctx.drawImage(m,0,0,w,h);return c;}
function grainTile(){const base=rgbOf(BACKDROP),n=160,c=makeCanvas(n,n),ctx=c.getContext('2d'),img=ctx.createImageData(n,n),rand=rng(7);for(let p=0;p<n*n*4;p+=4){const k=(rand()+rand()+rand()-1.5)*2*GRAIN;img.data[p]=base[0]+k;img.data[p+1]=base[1]+k;img.data[p+2]=base[2]+k;img.data[p+3]=255;}ctx.putImageData(img,0,0);return c.toDataURL();}
function buildCurve(data){const vals=data.length>=2?data:data.length===1?[data[0],data[0]]:[0,0],n=vals.length;let lo=Infinity,hi=-Infinity,pk=0;
for(let i=0;i<n;i++){if(vals[i]<lo)lo=vals[i];if(vals[i]>hi){hi=vals[i];pk=i;}}
const span=hi-lo||1,yv=vals.map(v=>hi===lo?(PLOT_TOP+PLOT_BOTTOM)/2:PLOT_TOP+(1-(v-lo)/span)*(PLOT_BOTTOM-PLOT_TOP)),h=(PLOT_X1-PLOT_X0)/(n-1),sl=[];
for(let i=0;i<n-1;i++)sl.push((yv[i+1]-yv[i])/h);const m=[sl[0]];
for(let i=1;i<n-1;i++){const a=sl[i-1],b=sl[i];m.push((Math.sign(a)+Math.sign(b))*Math.min(Math.abs(a),Math.abs(b),.25*Math.abs(a+b)));}m.push(sl[n-2]);
const ys=new Float32Array(CW+1);
for(let x=0;x<=CW;x++){let y;if(x<=PLOT_X0)y=yv[0]+(x-PLOT_X0)*m[0];else if(x>=PLOT_X1)y=yv[n-1]+(x-PLOT_X1)*m[n-1];else{const t=(x-PLOT_X0)/h,i=Math.min(n-2,Math.floor(t)),f=t-i,f2=f*f,f3=f2*f;y=(2*f3-3*f2+1)*yv[i]+(f3-2*f2+f)*h*m[i]+(-2*f3+3*f2)*yv[i+1]+(f3-f2)*h*m[i+1];}ys[x]=y;}
return{ys,peakX:PLOT_X0+pk*h,lo,hi,n};}
function curveY(ys,x){const xc=Math.max(0,Math.min(CW,x)),i=Math.min(CW-1,Math.floor(xc)),f=xc-i;return ys[i]*(1-f)+ys[i+1]*f;}
const lineAlpha=d=>Math.exp(-Math.pow(Math.abs(d)/LINE_FALLOFF,LINE_POWER));
function inverseEase(t){let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(easeInOut(m)<t)lo=m;else hi=m;}return(lo+hi)/2;}
function frameAt(t){const f={grid:smooth(t/T_GRID),draw:easeInOut((t-T_DRAW0)/T_DRAW),dotS:backOut((t-T_DRAW0)/.4),dotA:smooth((t-T_DRAW0)/.2),num:easeOut((t-T_NUM0)/T_NUM),numA:smooth((t-T_NUM0)/.45),numY:1-easeOut((t-T_NUM0)/.7),arrow:backOut((t-T_ARROW)/.45),arrowA:smooth((t-T_ARROW)/.18),breath:0};
if(t>T_REST)f.breath=.6*Math.pow(Math.sin((Math.PI*(t-T_REST))/7),2);return f;}
const W7=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],M12=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],D30=Array.from({length:30},(_,i)=>'Nov '+(i+1));
const CFG={
ads:{updated:'Google Ads · 2h ago',title:'Revenue from Google Ads',caption:'5.7× return on $736 of ad spend',prefix:'$',suffix:'',decimals:0,trend:'up',accent:'#6E7FFF',fmt:v=>'$'+Math.round(v).toLocaleString('en-US'),
 series:{Weekly:{data:[180,320,260,620,1900,940,410],labels:W7,value:1900},Monthly:{data:[240,300,364,440,480,488,464,424,384,356,352,380,448,600,1356,1536,1600,1552,1272,960,728,584,504,468,460,468,484,508,536,572],labels:D30,value:4200},Yearly:{data:[2100,2600,2400,3300,3900,3600,4100,4600,4300,5200,4800,4700],labels:M12,value:41600}}},
lsa:{updated:'Local Services · 1h ago',title:'Local Services spend',caption:'3 leads at $92 each, none booked yet',prefix:'$',suffix:'',decimals:0,trend:'none',accent:'#69E2DF',fmt:v=>'$'+Math.round(v).toLocaleString('en-US'),
 series:{Weekly:{data:[46,58,52,92,74,60,38],labels:W7,value:92},Monthly:{data:[8,9,10,12,14,13,12,11,10,10,11,13,16,22,48,56,60,57,44,32,24,19,16,14,13,13,14,15,16,17],labels:D30,value:276},Yearly:{data:[180,210,240,260,280,300,290,310,270,250,240,240],labels:M12,value:3070}}},
gbp:{updated:'Google Business · live',title:'Organic leads',caption:'Free leads from your Business Profile',prefix:'',suffix:'',decimals:0,trend:'up',accent:'#FBBF24',fmt:v=>v.toFixed(1)+' leads',
 series:{Weekly:{data:[1,.6,1.2,2,3,1.4,1],labels:W7,value:9},Monthly:{data:[.2,.3,.3,.4,.5,.4,.4,.3,.3,.3,.4,.5,.6,.9,1.6,1.8,1.7,1.4,1.1,.8,.6,.5,.4,.4,.3,.3,.4,.4,.5,.5],labels:D30,value:11},Yearly:{data:[6,7,9,8,10,12,11,13,12,14,13,13],labels:M12,value:128}}}
};
const PERIODS=['Weekly','Monthly','Yearly'];
try{const g=grainTile(),grid=document.querySelector('.jzl .jzl-roi-grid');if(grid)grid.style.backgroundImage='url('+g+')';}catch(e){}
const tintOf=accent=>{const a=hslOf(accent),b=hslOf(BASE_ACCENT);if(!a||!b)return'';let d=a[0]-b[0];if(d>180)d-=360;if(d<-180)d+=360;const k=b[1]>0?a[1]/b[1]:1;if(Math.abs(d)<.5&&Math.abs(k-1)<.02)return'';return'hue-rotate('+d.toFixed(1)+'deg) saturate('+k.toFixed(3)+')';};
hosts.forEach(host=>{const cfg=CFG[host.dataset.peak];if(cfg)mount(host,cfg);});
function mount(host,cfg){
const L={period:'Monthly',from:null,morph:1,shownValue:0,valueFrom:0,valueT:1,hover:null,hoverX:0,hoverMix:0,clock:reduce?T_REST+.01:0,started:reduce,visible:false,open:false};
const S=()=>cfg.series[L.period];L.curve=buildCurve(S().data);L.value=S().value;
let W=0,u=1,E={},layers=null,ctx=null,dpr=1,bx=0,by=0,raf=0,last=0;
const tint=tintOf(cfg.accent),fmtN=v=>v.toLocaleString('en-US',{minimumFractionDigits:cfg.decimals,maximumFractionDigits:cfg.decimals});
const px=n=>(n*u).toFixed(3)+'px';
function dom(){
const tb='position:absolute;white-space:nowrap;margin:0;padding:0;line-height:1;font-weight:300;';
host.style.height=(W*HN)+'px';
host.innerHTML='<div class="jzl-pk" style="position:relative;width:'+W+'px;height:'+(W*HN)+'px;border-radius:'+px(CR)+';font-family:var(--sans);color:#fff;user-select:none;-webkit-user-select:none">'+
'<canvas aria-hidden="true" style="position:absolute;left:0;top:0;pointer-events:none;'+(tint?'filter:'+tint:'')+'"></canvas>'+
'<div class="jzl-pk-hit" style="position:absolute;left:0;top:'+px(96)+';width:100%;height:'+px(330)+';touch-action:pan-y;cursor:crosshair"></div>'+
'<p style="'+tb+'left:'+px(45.6)+';top:'+px(43.6)+';font-size:'+Math.max(10.5,18.6*u)+'px;font-weight:400;color:#99a3b6">'+cfg.updated+'</p>'+
'<button type="button" class="jzl-pk-pill" aria-haspopup="listbox" aria-expanded="false" style="position:absolute;right:'+px(46)+';top:'+px(35)+';height:'+px(37)+';border-radius:'+px(18.5)+';border:0;padding:0 '+px(19.8)+' 0 '+px(19.4)+';display:flex;align-items:center;gap:'+px(6.72)+';background:rgba(255,255,255,.13);cursor:pointer;color:#acc1e7;font:400 '+Math.max(10,17.2*u)+'px var(--sans);width:auto"><span class="jzl-pk-per">'+L.period+'</span><svg viewBox="0 0 12 7" aria-hidden="true" style="width:'+px(12)+';height:'+px(7)+';overflow:visible;transition:transform .2s ease"><path d="M0.8 0.8 L6 6 L11.2 0.8" fill="none" stroke="#9fb7e0" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg></button>'+
'<div class="jzl-pk-menu" role="listbox" aria-label="Period" style="position:absolute;right:'+px(46)+';top:'+px(80)+';min-width:'+px(150)+';padding:'+px(6)+';border-radius:'+px(16)+';z-index:3;background:rgba(20,34,64,.55);border:1px solid rgba(255,255,255,.12);box-shadow:0 18px 40px -12px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(18px) saturate(150%);backdrop-filter:blur(18px) saturate(150%);transform-origin:top right;transition:opacity .18s ease,transform .22s cubic-bezier(.2,.9,.3,1.2),visibility .22s;opacity:0;transform:translateY('+px(-6)+') scale(.96);visibility:hidden"></div>'+
'<div class="jzl-pk-read" aria-hidden="true" style="position:absolute;left:0;top:0;opacity:0;pointer-events:none;z-index:2;display:flex;align-items:baseline;gap:'+px(7)+';padding:'+px(7)+' '+px(11)+';border-radius:'+px(11)+';background:rgba(18,36,72,.55);border:1px solid rgba(160,195,255,.18);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);white-space:nowrap"><span class="jzl-pk-rv" style="font-size:'+Math.max(12,16*u)+'px;font-weight:600;color:#fff"></span><span class="jzl-pk-rl" style="font-size:'+Math.max(10,12.5*u)+'px;color:#9fb0cc"></span></div>'+
'<p style="'+tb+'left:0;right:0;text-align:center;top:'+px(441.4)+';font-size:'+Math.max(11.5,20.2*u)+'px;font-weight:400;color:#9298a5">'+cfg.title+'</p>'+
'<div class="jzl-pk-num" style="position:absolute;left:0;right:0;top:'+px(469)+';display:flex;justify-content:center;opacity:0"><div style="position:relative;font-weight:500;font-size:'+px(89.2)+';line-height:1;letter-spacing:'+px(-.5)+';white-space:nowrap">'+
(cfg.prefix?'<span style="display:inline-block;font-size:.62em;vertical-align:.42em;margin-right:'+px(3)+';opacity:.85">'+cfg.prefix+'</span>':'')+
'<span style="position:relative;display:inline-block;font-variant-numeric:tabular-nums"><span class="jzl-pk-ghost" style="visibility:hidden">'+fmtN(L.value)+'</span><span class="jzl-pk-dig" style="position:absolute;right:0;top:0">'+fmtN(L.value)+'</span></span>'+
(cfg.suffix?'<span style="display:inline-block;margin-left:'+px(1.5)+'">'+cfg.suffix+'</span>':'')+
(cfg.trend!=='none'?'<svg class="jzl-pk-arr" viewBox="0 0 8 8" aria-hidden="true" style="position:absolute;left:100%;margin-left:'+px(7)+';top:'+px(14)+';width:'+px(11)+';height:'+px(11)+';overflow:visible;transform-origin:0% 100%;opacity:0'+(cfg.trend==='down'?';rotate:90deg':'')+'"><path d="M0.6 7.4 L7.2 0.8 M2 0.6 L7.4 0.6 L7.4 6" fill="none" stroke="'+(cfg.trend==='down'?'#f08a8a':'#93cfa2')+'" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>':'')+
'</div></div>'+
'<p style="'+tb+'left:0;right:0;text-align:center;top:'+px(566)+';font-size:'+Math.max(10.5,16*u)+'px;font-weight:400;color:#9299a8">'+cfg.caption+'</p></div>';
const q=c=>host.querySelector(c);E={card:q('.jzl-pk'),canvas:q('canvas'),hit:q('.jzl-pk-hit'),pill:q('.jzl-pk-pill'),per:q('.jzl-pk-per'),menu:q('.jzl-pk-menu'),read:q('.jzl-pk-read'),rv:q('.jzl-pk-rv'),rl:q('.jzl-pk-rl'),num:q('.jzl-pk-num'),dig:q('.jzl-pk-dig'),ghost:q('.jzl-pk-ghost'),arrow:q('.jzl-pk-arr')};
renderMenu();
E.hit.addEventListener('pointermove',onMove);E.hit.addEventListener('pointerdown',onMove);E.hit.addEventListener('pointerleave',onLeave);E.hit.addEventListener('pointercancel',onLeave);
E.pill.addEventListener('click',()=>setOpen(!L.open));
E.menu.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)choose(b.dataset.p);});
ctx=E.canvas.getContext('2d');dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
const bxc=Math.ceil(BX*u),byc=Math.ceil(BY*u);bx=bxc*dpr;by=byc*dpr;
E.canvas.width=Math.ceil(CW*u*dpr+2*bx);E.canvas.height=Math.ceil(CH*u*dpr+2*by);
E.canvas.style.left=-bxc+'px';E.canvas.style.top=-byc+'px';E.canvas.style.width=E.canvas.width/dpr+'px';E.canvas.style.height=E.canvas.height/dpr+'px';
layers=null;}
function renderMenu(){E.menu.innerHTML=PERIODS.map(p=>{const on=p===L.period;return'<button type="button" class="jzl-pk-opt" role="option" aria-selected="'+on+'" data-p="'+p+'" style="display:flex;align-items:center;justify-content:space-between;width:100%;height:'+px(36)+';padding:0 '+px(12)+';border:0;border-radius:'+px(10)+';background:'+(on?'rgba(255,255,255,.09)':'transparent')+';cursor:pointer;color:'+(on?'#e6eeff':'#aebcd6')+';font:400 '+Math.max(10.5,15.5*u)+'px var(--sans);text-align:left" onmouseenter="if(this.getAttribute(\'aria-selected\')!==\'true\')this.style.background=\'rgba(255,255,255,.06)\'" onmouseleave="if(this.getAttribute(\'aria-selected\')!==\'true\')this.style.background=\'transparent\'">'+p+(on?'<svg viewBox="0 0 12 9" aria-hidden="true" style="width:'+px(12)+';height:'+px(9)+'"><path d="M1 4.6 L4.4 8 L11 1" fill="none" stroke="#9fc0ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>':'')+'</button>';}).join('');}
function setOpen(o){L.open=o;E.pill.setAttribute('aria-expanded',o);E.pill.querySelector('svg').style.transform=o?'rotate(180deg)':'none';
E.menu.style.opacity=o?'1':'0';E.menu.style.visibility=o?'visible':'hidden';E.menu.style.transform=o?'none':'translateY('+px(-6)+') scale(.96)';}
document.addEventListener('pointerdown',e=>{if(!L.open)return;if(E.menu.contains(e.target)||E.pill.contains(e.target))return;setOpen(false);});
document.addEventListener('keydown',e=>{if(L.open&&e.key==='Escape'){setOpen(false);E.pill.focus();}});
function choose(p){setOpen(false);if(p===L.period)return;
const next=buildCurve(cfg.series[p].data),t=easeInOut(L.morph);
if(L.from&&L.morph<1){const ys=new Float32Array(CW+1);for(let x=0;x<=CW;x++)ys[x]=L.from.ys[x]+(L.curve.ys[x]-L.from.ys[x])*t;L.from=Object.assign({},L.curve,{ys,peakX:L.from.peakX+(L.curve.peakX-L.from.peakX)*t});}else L.from=L.curve;
L.curve=next;L.morph=0;L.period=p;E.per.textContent=p;renderMenu();
L.valueFrom=L.shownValue;L.value=cfg.series[p].value;L.valueT=0;E.ghost.textContent=fmtN(L.value);kick();}
function onMove(e){const r=E.card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*CW,nx=Math.max(PLOT_X0,Math.min(PLOT_X1,x));if(L.hover===null&&L.hoverMix<.02)L.hoverX=nx;L.hover=nx;kick();}
function onLeave(){L.hover=null;kick();}
const roundRect=()=>{ctx.beginPath();ctx.moveTo(CR,0);ctx.arcTo(CW,0,CW,CH,CR);ctx.arcTo(CW,CH,0,CH,CR);ctx.arcTo(0,CH,0,0,CR);ctx.arcTo(0,0,CW,0,CR);ctx.closePath();};
const tLand=fr=>T_DRAW0+T_DRAW*inverseEase(fr);
function draw(dt){
if(!layers)return;
const hovering=L.hover!==null;
if(L.started&&!reduce){const frozen=hovering&&L.clock>=T_REST;if(!frozen)L.clock+=dt;}
const t=L.clock,F=L.started?frameAt(t):frameAt(0);if(reduce)F.breath=0;
if(L.morph<1)L.morph=reduce?1:Math.min(1,L.morph+dt/T_MORPH);
const mk=easeInOut(L.morph),C=L.curve,mor=L.from&&L.morph<1,ys=mor?new Float32Array(CW+1):C.ys;
if(mor)for(let x=0;x<=CW;x++)ys[x]=L.from.ys[x]+(C.ys[x]-L.from.ys[x])*mk;
const peakX=mor?L.from.peakX+(C.peakX-L.from.peakX)*mk:C.peakX,lo=mor?L.from.lo+(C.lo-L.from.lo)*mk:C.lo,hi=mor?L.from.hi+(C.hi-L.from.hi)*mk:C.hi;
const landed=t>=tLand((peakX+DOT_DX)/CW)&&F.dotA>.99,want=hovering&&(landed||reduce);
if(L.hover!==null)L.hoverX=reduce?L.hover:L.hoverX+(L.hover-L.hoverX)*(1-Math.exp(-dt*14));
L.hoverMix=reduce?(want?1:0):L.hoverMix+((want?1:0)-L.hoverMix)*(1-Math.exp(-dt*10));
if(L.valueT<1)L.valueT=reduce?1:Math.min(1,L.valueT+dt/.9);
const target=L.valueFrom+(L.value-L.valueFrom)*easeOut(L.valueT),shown=target*F.num;L.shownValue=shown;
const txt=fmtN(shown);if(E.dig.textContent!==txt)E.dig.textContent=txt;
E.num.style.opacity=String(F.numA);E.num.style.transform='translateY('+(F.numY*5*u).toFixed(2)+'px)';const bl=Math.abs(F.numY)*6*u;E.num.style.filter=bl>.05?'blur('+bl.toFixed(2)+'px)':'';
if(E.arrow){E.arrow.style.opacity=String(F.arrowA);E.arrow.style.transform='scale('+Math.max(0,F.arrow).toFixed(3)+')';}
ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,E.canvas.width,E.canvas.height);
const s=dpr*u;ctx.setTransform(s,0,0,s,bx,by);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
ctx.drawImage(layers.halo,-BX,-BY,CW+2*BX,CH+2*BY);
ctx.save();roundRect();ctx.clip();ctx.drawImage(layers.field,0,0,CW,CH);
if(F.breath>.001){ctx.globalAlpha=F.breath;ctx.drawImage(layers.bright,0,0,CW,CH);}
if(F.grid>.001){ctx.globalAlpha=F.grid;ctx.drawImage(layers.grid,0,0,CW,CH);}
ctx.globalAlpha=1;
const x0=0,x1=F.draw*CW;
if(x1-x0>.5){const g=ctx.createLinearGradient(0,0,CW,0),head=.95*(1-smooth((F.draw-.8)/.2));
for(let i=0;i<=54;i++){const x=i/54*CW;let a=lineAlpha(x-peakX-LINE_CENTER);if(head>.001&&x<=x1+10)a=Math.max(a,head*Math.exp(-Math.max(0,x1-x)/70));g.addColorStop(i/54,rgba(LINE_COLOR,a));}
ctx.strokeStyle=g;ctx.lineWidth=LINE_W;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x0,curveY(ys,x0));for(let x=1;x<x1;x++)ctx.lineTo(x,ys[x]);ctx.lineTo(x1,curveY(ys,x1));ctx.stroke();}
if(F.dotA>.001){const restX=peakX+DOT_DX,baseX=Math.min(x1,restX),dx=baseX+(L.hoverX-baseX)*L.hoverMix,dy=curveY(ys,dx)+DOT_DY*(1-L.hoverMix)*clamp01(baseX/restX);
const since=t-tLand(restX/CW),pulse=since>0&&since<1.1&&!reduce?since/1.1:-1;
ctx.globalAlpha=F.dotA;ctx.translate(dx,dy);ctx.scale(F.dotS,F.dotS);
const boost=pulse>=0?Math.sin(Math.PI*Math.min(1,pulse*1.6)):0,hg=ctx.createRadialGradient(0,0,0,0,0,30),ha=a=>rgba(DOT_GLOW,Math.min(1,a*(1+.9*boost)));
hg.addColorStop(0,ha(.47));hg.addColorStop(15/30,ha(.47));hg.addColorStop(17/30,ha(.41));hg.addColorStop(19/30,ha(.31));hg.addColorStop(21/30,ha(.17));hg.addColorStop(23/30,ha(.1));hg.addColorStop(25/30,ha(.06));hg.addColorStop(27/30,ha(.03));hg.addColorStop(1,ha(0));
ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,0,30,0,Math.PI*2);ctx.fill();
if(pulse>=0){const r=DOT_R+26*easeOut(pulse);ctx.strokeStyle=rgba(PULSE_COLOR,.55*(1-pulse)*(1-pulse));ctx.lineWidth=2.2*(1-pulse)+.6;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();}
const bg=ctx.createLinearGradient(0,-DOT_R,0,DOT_R);bg.addColorStop(0,DOT_TOP);bg.addColorStop(.45,DOT_MID);bg.addColorStop(1,DOT_BOTTOM);ctx.fillStyle=bg;ctx.beginPath();ctx.arc(0,0,DOT_R,0,Math.PI*2);ctx.fill();
ctx.setTransform(s,0,0,s,bx,by);ctx.globalAlpha=1;
E.read.style.opacity=L.hoverMix.toFixed(3);E.read.style.transform='translate('+(dx*u).toFixed(1)+'px,'+((dy-26)*u).toFixed(1)+'px) translate(-50%,-100%) scale('+(.92+.08*L.hoverMix).toFixed(3)+')';
if(L.hoverMix>.01){const v=lo+((PLOT_BOTTOM-curveY(ys,dx))/(PLOT_BOTTOM-PLOT_TOP))*(hi-lo),rt=cfg.fmt(v);if(E.rv.textContent!==rt)E.rv.textContent=rt;
const idx=Math.round(((Math.max(PLOT_X0,Math.min(PLOT_X1,dx))-PLOT_X0)/(PLOT_X1-PLOT_X0))*(C.n-1)),lab=(S().labels||[])[idx]||'';if(E.rl.textContent!==lab)E.rl.textContent=lab;}}
ctx.restore();}
function busy(){if(!L.started)return false;if(reduce)return L.morph<1||Math.abs(L.hoverMix-(L.hover!==null?1:0))>.001;return true;}
function tick(){raf=0;const now=performance.now(),dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;draw(dt);if(L.visible&&!document.hidden&&busy())raf=requestAnimationFrame(tick);}
function kick(){if(!raf&&L.visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick);}}
function ensureLayers(){if(layers)return;const f=buildField(Math.min(W*dpr,Math.max(W,520)),11);layers={field:f.rest,bright:f.lift,grid:buildGrid(W*dpr),halo:buildHalo(W)};}
function size(){const w=Math.max(200,Math.min(400,Math.floor(host.clientWidth)));if(Math.abs(w-W)<4&&E.card)return false;W=w;u=W/CW;if(raf){cancelAnimationFrame(raf);raf=0;}dom();if(L.visible){ensureLayers();draw(0);kick();}return true;}
size();
if('ResizeObserver' in window)new ResizeObserver(()=>size()).observe(host.parentElement);else window.addEventListener('resize',size);
const io=new IntersectionObserver(es=>{L.visible=es[0].isIntersecting;if(L.visible){ensureLayers();if(!L.started){L.started=true;}draw(0);kick();}else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'120px 0px'});
io.observe(host);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();});
}
})();}catch(e){console.warn('JZ peak chart',e);}
/* scroll progress */
try{(function(){const bar=$('prog');if(!bar)return;let q=false;function u(){q=false;const r=root.getBoundingClientRect();const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-window.innerHeight)));bar.style.transform='scaleX('+p+')';}
window.addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(u);}},{passive:true});u();})();}catch(e){}
/* ===== Alerts timeline ===== */
const nts=[...document.querySelectorAll('.jzl .jzl-nt')];
let nI=0;
function stepAlerts(){
nts.forEach((n,i)=>{n.classList.toggle('jzl-done',i<=nI);n.classList.toggle('jzl-now',i===nI);});
const target=nts[nI];
$('railFill').style.height=(target.offsetTop+target.offsetHeight/2-22)+'px';
nI++;
if(nI>=nts.length){setTimeout(()=>{nI=0;nts.forEach(n=>n.classList.remove('jzl-done','jzl-now'));$('railFill').style.height='0';setTimeout(stepAlerts,700);},3200);}
else setTimeout(stepAlerts,1500);
}
if(reduce){nts.forEach(n=>n.classList.add('jzl-done'));}
else whenSeen($('rail'),()=>stepAlerts(),.3);
})();
}catch(e){console.error('JZ Leads demo error',e);}})();