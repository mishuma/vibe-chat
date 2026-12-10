const fs=require('fs'); const {JSDOM}=require('jsdom');
const html=fs.readFileSync(require('path').join(__dirname,'cost-board.html'),'utf8');
const calls=[]; const errs=[]; let mode='ok';
// Made-up students and keys (none are real). Columns match a real class CSV: index, Student, key_name, secret_key.
const CSV=['index,Student,key_name,secret_key',
  '1,Maya Cohen,Student 1,sk-or-v1-maya',
  '2,"Tan, Omar",Student 2,sk-or-v1-omar',
  '3,No Limit,Student 3,sk-or-v1-nolim',
  '4,Gone,Student 4,sk-or-v1-gone'].join('\r\n');
const usage={'sk-or-v1-maya':0.1,'sk-or-v1-omar':0.3,'sk-or-v1-nolim':2};
// What GET /key returns for each secret. Omar's reply leaves out `usage` (worked out from the limit).
const reply=s=>s==='sk-or-v1-maya'?{data:{label:'sk-or-v1-may...aya',limit:5,limit_remaining:5-usage[s],usage:usage[s],limit_reset:null}}
  : s==='sk-or-v1-omar'?{data:{label:'sk-or-v1-oma...mar',limit:1,limit_remaining:1-usage[s]}}
  : s==='sk-or-v1-nolim'?{data:{label:'sk-or-v1-nol...lim',limit:null,limit_remaining:null,usage:usage[s]}}
  : null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://localhost/',pretendToBeVisual:true,
  beforeParse(w){
    w.localStorage.setItem('cb_mgmt','sk-or-v1-old-management-key');
    w.localStorage.setItem('cb_unticked','["Maya Cohen"]'); w.localStorage.setItem('cb_last','Maya Cohen'); // saved by name by an older version
    w.localStorage.setItem('cb_dwell','15'); w.localStorage.setItem('cb_include_all','1'); // saved by the old cycling
    w.addEventListener('error',e=>errs.push(e.message));
    w.fetch=async(url,opts)=>{ url=String(url); const auth=opts&&opts.headers&&opts.headers.Authorization; calls.push({url,auth});
      if(url.includes('frankfurter')) return mode==='ratefail' ? {ok:false,status:500,json:async()=>({})}
        : {ok:true,json:async()=>({amount:1,base:'USD',date:'2026-10-22',rates:{ILS:3.5}})};
      if(mode==='net') throw new TypeError('Failed to fetch');
      if(!/\/api\/v1\/key$/.test(url)) throw new Error('unexpected '+url);
      const body=mode==='401'?null:reply(String(auth).replace('Bearer ',''));
      return body ? {ok:true,json:async()=>body} : {ok:false,status:401,json:async()=>({error:{message:'User not found.',code:401}})}; };
  }});
const w=dom.window, $=id=>w.document.getElementById(id), ev=s=>w.eval(s);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(c,m)=>{ console.log((c?'PASS ':'FAIL ')+m); if(!c) process.exitCode=1; };
const paste=async text=>{ $('keysBox').value=text; await ev('loadKeys()'); };
const row=name=>[...$('keyList').querySelectorAll('li')].find(li=>li.textContent.startsWith(name));
const change=(id,v)=>{ $(id).value=v; $(id).dispatchEvent(new w.Event('change')); };

(async()=>{
  await sleep(50);
  ok(errs.length===0,'page loads with no script errors '+errs.join('|'));
  ok(!$('setup').hidden && $('board').hidden,'starts on setup screen');
  ok(w.localStorage.getItem('cb_mgmt')===null,'a management key saved by an older version is deleted');
  ok(!w.document.getElementById('mgmt'),'no management key box');
  ok(w.localStorage.getItem('cb_unticked')===null && w.localStorage.getItem('cb_last')===null,'student names saved by an older version are deleted');
  ok($('showNames').checked===false && ev('showNames')===false && $('showNames').getAttribute('autocomplete')==='off','Show student names starts unticked');
  ok($('backBtn').textContent==='Settings','board button back to the key list is called Settings');
  ok(w.localStorage.getItem('cb_dwell')===null && w.localStorage.getItem('cb_include_all')===null,'choices saved by the old cycling are deleted');
  ok(['cycleBtn','dwellSel','includeAll','allBtn','pauseBtn'].every(id=>!$(id)),'no cycling controls');

  // CSV reading
  const parse=ev('parseKeyList');
  const parsed=parse(CSV);
  ok(parsed.length===4 && parsed[0].name==='Maya Cohen' && parsed[0].secret==='sk-or-v1-maya','CSV: name from the Student column, key from the sk- column');
  ok(parsed[1].name==='Tan, Omar','CSV: quoted name with a comma');
  const kn=parse('index,key_name,secret_key\n1,Period 3,sk-or-v1-x')[0];
  ok(kn.keyName==='Period 3' && kn.name==='','CSV without a Student column: key_name is read as the key name, not a student name');
  ok(parsed[0].keyName==='Student 1' && parsed[0].name==='Maya Cohen','CSV: key_name and Student read separately');
  ok(parse('1,Maya,sk-or-v1-x\n2,Omar,sk-or-v1-y')[1].name==='Omar','CSV without a header row still works');
  const bom=parse('﻿index,Student,secret_key\n1,Maya,sk-or-v1-x\n2,Blank row,\n');
  ok(bom.length===1 && bom[0].name==='Maya','byte-order mark ignored; rows without a key skipped');
  const one=parse('  sk-or-v1-solo \n');
  ok(one.length===1 && one[0].secret==='sk-or-v1-solo' && one[0].name==='','one pasted key is read as one key');

  // empty and unusable input
  await paste('');
  ok(/Paste the CSV/.test($('setupMsg').textContent) && calls.length===0,'empty box: message, no request');
  await paste('index,Student\n1,Maya');
  ok(/No API keys found/.test($('setupMsg').textContent) && calls.length===0,'CSV without keys: message, no request');

  // every key refused
  mode='401'; await paste(CSV);
  ok(/did not accept any of the keys \(User not found\.\)/.test($('setupMsg').textContent) && $('pick').hidden,'all keys refused: explained, no list');
  ok(w.localStorage.getItem('cb_keys')===null,'keys not saved when Remember unticked');

  // network down
  mode='net'; await paste(CSV);
  ok(/Could not reach openrouter.ai/.test($('setupMsg').textContent),'network error explained');

  // good CSV -> list
  mode='ok'; const n0=calls.length; await paste(CSV);
  const keyCalls=calls.slice(n0);

  // Privacy: by default only key_name is shown, never a student name
  const listText=()=>$('keyList').textContent;
  ok(/Student 1/.test(listText()) && !/Maya|Omar|No Limit|Gone/.test(listText()) && !/Maya|Omar/.test($('setup').textContent+$('board').textContent),'key list shows key_name, no student names anywhere on the page');
  ok(/The last one is “Student 4”/.test($('setupMsg').textContent),'load message names the last key by key_name');
  row('Student 1').click();
  ok($('keyName').textContent==='Student 1' && w.localStorage.getItem('cb_last_key')==='Student 1','board shows key_name; last used saved by key name');
  ev('stopBoard()'); await sleep(10);
  $('showNames').click();
  ok(ev('showNames')===true && /Maya Cohen/.test(listText()),'ticking Show student names shows the names');
  ok(![...Array(w.localStorage.length).keys()].some(i=>/Maya|showNames|show_names/i.test(w.localStorage.key(i)+w.localStorage.getItem(w.localStorage.key(i)))),'Show student names is never saved, and no name is stored');
  $('showNames').click();
  ok(!/Maya/.test(listText()),'unticking hides the names again');
  w.dispatchEvent(Object.assign(new w.Event('pageshow'),{persisted:false}));
  $('showNames').click();
  const ps=new w.Event('pageshow'); Object.defineProperty(ps,'persisted',{value:true}); w.dispatchEvent(ps);
  ok(!$('showNames').checked && !/Maya/.test(listText()),'returning to the page from the back/forward cache hides the names');
  $('showNames').click();   // the checks below use student names
  ok(keyCalls.length===4 && keyCalls.every(c=>/\/api\/v1\/key$/.test(c.url)) && keyCalls[0].auth==='Bearer sk-or-v1-maya','each key checked with GET /key, sent as its own bearer token');
  ok($('keyList').querySelectorAll('li').length===4 && /limit \$5\.0000/.test(row('Maya Cohen').textContent),'keys listed with spend and limit');
  ok(/spent \$0\.3000/.test(row('Tan, Omar').textContent),'usage worked out from the limit when OpenRouter leaves it out');
  ok(row('Gone').classList.contains('off') && /not accepted: User not found/.test(row('Gone').textContent),'refused key greyed out with the reason');
  ok(/4 keys loaded\. The last one is “Student 4”\. 1 could not be checked/.test($('setupMsg').textContent),'load message counts keys, names the last, reports failures');
  ok($('keysBox').value==='' && !w.document.body.textContent.includes('sk-or-v1-maya'),'keys taken off the screen and never shown');

  // clicking a refused key does nothing
  row('Gone').click();
  ok($('board').hidden,'refused key cannot be shown');

  // start board on key with limit
  row('Maya Cohen').click();
  ok($('setup').hidden && !$('board').hidden && $('keyName').textContent==='Maya Cohen','board shows the student name');
  ok($('heroLabel').textContent==='Money left on this key' && $('heroValue').textContent==='$4.9000','hero shows remaining balance');
  ok($('bar').style.width==='98%','bar shows fraction remaining');
  ok($('tClass').textContent==='$0.0000','class spend starts at zero');
  ok(w.localStorage.getItem('cb_last_key')==='Student 1','selected key remembered by key name');

  // spend happens
  const n1=calls.length; usage['sk-or-v1-maya']=0.1031; await ev('poll()');
  ok(calls.length-n1===1,'single mode: one request per check');
  ok($('tClass').textContent==='$0.0031' && $('tLast').textContent==='$0.0031','poll picks up new spend');
  ok($('flash').textContent==='+$0.0031' && $('flash').classList.contains('show'),'spend jump flashes');
  ok(/less than 1 cent \(0\.31¢\)/.test($('tLastSub').textContent),'plain-language cents');
  ok($('heroValue').textContent==='$4.8969','balance drops');
  usage['sk-or-v1-maya']=0.2031; await ev('poll()');
  ok($('tClass').textContent==='$0.1031' && $('tLast').textContent==='$0.1000','class total accumulates, last = latest jump');
  ok(/about 10 cents/.test($('tLastSub').textContent),'cents wording above 1¢');

  // rate after a minute
  ev('state.startTime-=10*60000'); await ev('poll()');
  ok(/^\$0\.618[56]$/.test($('tRate').textContent),'hourly pace after 10 minutes');

  // transient network error keeps values, marks stale
  mode='net'; await ev('poll()');
  ok($('status').classList.contains('stale') && /retrying/.test($('status').textContent) && $('tClass').textContent==='$0.1031','network blip: stale, values kept');
  ok(ev('pollTimer')!==null,'keeps polling after network blip');
  mode='ok'; await ev('poll()');
  ok(!$('status').classList.contains('stale'),'recovers after blip');

  // key refused while running stops polling
  mode='401'; await ev('poll()');
  ok(ev('pollTimer')===null && /did not accept this key/.test($('status').textContent),'401 while running: stops and explains');

  // back to setup, pick no-limit key
  mode='ok'; ev('stopBoard()'); await sleep(10);
  ok(!$('setup').hidden && /last used/.test(row('Maya Cohen').textContent),'back to list, last used marked');
  row('No Limit').click(); await ev('poll()');
  ok($('heroLabel').textContent==='Money this key has spent' && $('heroValue').textContent==='$2.0000' && $('barWrap').hidden,'no-limit key shows spend, no bar');

  // Remember is opt-in and can be undone
  ev('stopBoard()'); await sleep(10);
  $('remember').checked=true; await paste(CSV);
  ok(w.localStorage.getItem('cb_keys')===CSV.replace(/\r\n/g,'\n'),'Remember ticked: CSV saved'); // a textarea turns CRLF into LF
  $('remember').checked=false; $('remember').dispatchEvent(new w.Event('change'));
  ok(w.localStorage.getItem('cb_keys')===null,'unticking Remember deletes the saved keys');

  // CSV file
  await ev('loadFile(new File([' + JSON.stringify(CSV.replace('Gone','Late')) + '], "class.csv", {type:"text/csv"}))');
  ok(/The last one is “Late”/.test($('setupMsg').textContent),'Load CSV file reads the file');

  // theme
  row('No Limit').click();
  const t0=w.document.documentElement.dataset.theme; ev('toggleTheme()');
  ok(w.document.documentElement.dataset.theme!==t0,'theme toggles');

  // Hebrew UI (board shows the no-limit key, usage $2)
  change('langSel','he');
  const root=w.document.documentElement;
  ok(root.dir==='rtl' && root.lang==='he','Hebrew: page switches to rtl');
  ok($('loadBtn').textContent==='הצגת מפתחות' && $('heroLabel').textContent==='כסף שהמפתח הוציא','Hebrew: setup and board text translated live');
  ok(/^For instructors/.test(w.document.querySelector('details summary').textContent) && w.document.querySelector('details').dir==='ltr','instructor notes stay English, ltr');
  ok(w.localStorage.getItem('cb_lang')==='he','language remembered');

  // Shekels: picking ILS fetches the ECB rate and converts
  change('curSel','ILS'); await sleep(10);
  ok(ev('ilsPerUsd')===3.5 && /3\.5000/.test($('rateNote').textContent) && /2026-10-22/.test($('rateNote').textContent),'ILS: ECB rate fetched and shown on board');
  ok(/₪/.test($('heroValue').textContent) && /7\.0000/.test($('heroValue').textContent),'hero converted to shekels (2 USD x 3.5)');
  ok(/^בערך/.test($('heroPlain').textContent),'Hebrew plain-language amount');
  ok(/פחות מאגורה אחת \(0\.35 אגורות\)/.test(ev('plain(0.001)')),'agorot wording for tiny amounts');

  // Hand-typed rate overrides; nonsense rate rejected
  change('rate','4');
  ok(ev('rateSrc')==='manual' && /8\.0000/.test($('heroValue').textContent) && /ידנית/.test($('rateNote').textContent),'typed rate applies and is labelled as manual');
  change('rate','3600');
  ok($('rateMsg').className==='err' && ev('ilsPerUsd')===4,'out-of-range rate rejected, previous kept');

  // Rate fetch failure keeps the current rate
  mode='ratefail'; await ev('fetchRate()');
  ok($('rateMsg').className==='err' && ev('ilsPerUsd')===4,'rate fetch failure: error shown, rate kept');
  mode='ok';

  // No rate at all blocks starting in shekels
  ev('stopBoard()'); await sleep(10); ev('ilsPerUsd=null');
  row('Maya Cohen').click();
  ok($('board').hidden && /שער חליפין/.test($('setupMsg').textContent),'ILS without a rate: board does not start, Hebrew message');
  ev('ilsPerUsd=4'); ev('renderKeyList()');
  ok(/₪/.test(row('Maya Cohen').querySelector('.meta').textContent),'key list amounts in shekels');

  // Shortcuts use physical keys, so a Hebrew layout works
  row('Maya Cohen').click();
  const th=root.dataset.theme;
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'א',code:'KeyT'}));
  ok(root.dataset.theme!==th,'T shortcut works with Hebrew layout (e.code)');

  // Back to English + dollars
  change('langSel','en'); change('curSel','USD');
  ok(root.dir==='ltr' && $('heroValue').textContent==='$4.7969' && $('rateNote').textContent==='','English + USD restored');

  // Board language button and L shortcut switch language without resetting the class count
  const start0=ev('state.startTime');
  $('langBtn').click();
  ok(root.dir==='rtl' && $('langSel').value==='he' && $('langBtn').textContent==='English · $' && $('heroLabel').textContent==='כסף שנשאר במפתח','board button switches to Hebrew');
  ok($('curSel').value==='ILS' && /₪/.test($('heroValue').textContent) && /19\.1876/.test($('heroValue').textContent),'board button also switches to shekels (4.7969 USD x 4)');
  ok(ev('state.startTime')===start0 && $('tClass').textContent.includes(ev('money(firstTrack().lastUsage-firstTrack().startUsage)')),'class count kept across language switch');
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ך',code:'KeyL'}));
  ok(root.dir==='ltr' && $('langBtn').textContent==='עברית · ₪' && w.localStorage.getItem('cb_lang')==='en','L shortcut (Hebrew layout) switches back to English');
  ok($('curSel').value==='USD' && $('heroValue').textContent==='$4.7969' && $('rateNote').textContent==='','L shortcut also switches back to dollars');

  // Switching to shekels with no rate available: dollars stay, and the board says why
  ev('ilsPerUsd=null'); mode='ratefail';
  $('langBtn').click(); await sleep(10);
  ok(/\$/.test($('heroValue').textContent) && $('rateNote').textContent==='אין עדיין שער חליפין, ולכן הסכומים מוצגים בדולרים','no rate: dollars shown with Hebrew explanation');
  mode='ok'; ev('ilsPerUsd=4'); $('langBtn').click();

  // Single mode: no position line, and Space and the arrows do nothing
  ev('stopBoard()'); await sleep(20);
  row('Tan, Omar').click();
  ok(ev('state.mode')==='single' && $('posLine').textContent==='' && $('groupBtn').hidden && $('unitBtn').hidden,'single mode: no position, no chart buttons');
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',code:'ArrowRight'}));
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',code:'Space'}));
  ok($('keyName').textContent==='Tan, Omar' && errs.length===0,'arrows and Space do nothing');
  ev('stopBoard()'); await sleep(20);

  // Chart: every ticked key is checked each time; one key failing does not stop the board
  await paste(CSV);
  $('chartBtn').click();
  const n2=calls.length; usage['sk-or-v1-omar']=0.35; await ev('poll()');
  ok(calls.length-n2===3,'chart: one request per key per check, refused key left out');
  ev('state.track[1].entry={...state.track[1].entry, secret:"sk-or-v1-unknown"}');
  usage['sk-or-v1-maya']=0.2131; await ev('poll()');
  ok(!$('status').classList.contains('stale') && ev('pollTimer')!==null && ev('state.track[1].lastUsage')===0.35,'chart: one key failing keeps the board live and keeps that key\'s values');
  ok(ev('state.track[0].lastUsage')===0.2131,'chart: the other keys keep updating');
  usage['sk-or-v1-maya']=0.2631; usage['sk-or-v1-omar']=0.37;   // the key list re-checks every key on the way back
  ev('stopBoard()'); await sleep(20);

  // Tick boxes: one per accepted key, ticked by default; the refused key's box is disabled
  const boxOf=name=>row(name).querySelector('input[type=checkbox]');
  ok(boxOf('Maya Cohen').checked && boxOf('No Limit').checked && boxOf('Gone').disabled,'tick boxes: ticked by default, refused key disabled');
  boxOf('No Limit').click();
  ok($('board').hidden && w.localStorage.getItem('cb_unticked_keys')==='["Student 3"]','unticking a student does not open the board and is remembered by key name');

  // Class chart in % of limit (every ticked key has a limit). Maya 0.2631 of 5, Omar 0.37 of 1.
  $('chartBtn').click();
  ok(!$('board').hidden && !$('chartView').hidden && $('heroBox').hidden && $('tilesBox').hidden && !$('unitBtn').hidden,'class chart replaces the single-key view');
  const cells=sel=>[...w.document.querySelectorAll(sel)];
  ok(cells('.cLabel').map(n=>n.textContent).join('|')==='Maya Cohen|Tan, Omar' && $('posLine').textContent==='2 students','chart: one row per ticked student, in CSV order');
  ok(cells('.cBudget').map(n=>n.textContent).join('|')==='($5.00)|($1.00)','chart: each student\'s budget (credit limit) in parentheses beside the name');
  const css=w.document.querySelector('style').textContent;
  ok(/#chartRows\{[^}]*overflow-y:auto/.test(css) && $('chartAxis').querySelectorAll('.cTick').length===5 && !$('chartRows').querySelector('.cAxis'),'rows scroll only when needed (overflow auto); the axis sits outside the scrolling rows');
  ok(ev('ROW_MIN')==='max(40px, 5vh)','rows stop shrinking at a readable height');
  ok(cells('.cVal span:first-child').map(n=>n.textContent).join('|')==='5%|37%' && $('cAxisTitle').textContent==='Share of each student’s limit used','chart: % of limit by default when every key has a limit');
  ok(cells('.cBar').map(b=>b.style.width).join('|')==='5.3%|37%','chart: bar length is the share of the limit used');
  ok(cells('.cTick').map(n=>n.textContent).join('|')==='0%|25%|50%|75%|100%','chart: axis from 0% to 100%');
  ok($('cTotal').textContent==='$0.6331' && /of \$6\.00 credit · \$5\.37 left/.test($('cTotalSub').textContent),'chart: cohort total of the ticked students, with credit left');
  ok(ev('hueFor(0)')===130 && ev('hueFor(0.5)')===52 && ev('hueFor(1)')===0,'bar colors use the vibe-chat spend scale (green to red)');
  ok(/Color: share of limit used 0%100%/.test($('cLegend').textContent) && !/no limit/.test($('cLegend').textContent),'chart: color legend, no "no limit" entry when every key has a limit');

  // New spending shows beside that student's bar and in the totals
  usage['sk-or-v1-omar']=0.42; await ev('poll()');
  const pluses=cells('.cPlus');
  ok(pluses[1].textContent==='+$0.0500' && pluses[1].classList.contains('show') && pluses[0].textContent==='','chart: new spending appears beside that student only');
  ok($('cClass').textContent==='$0.0500' && $('cLast').textContent==='$0.0500' && /· Tan, Omar$/.test($('cLastSub').textContent),'chart: this-class total and last request update');
  ok($('flash').textContent==='','chart: no big flash in the middle of the chart');

  // P switches to amounts (works with a Hebrew layout); the axis rounds up to 0.5
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'פ',code:'KeyP'}));
  ok(cells('.cVal span:first-child').map(n=>n.textContent).join('|')==='$0.2631|$0.4200' && $('unitBtn').textContent==='Show % of limit','P switches the chart to amounts');
  ok(cells('.cBar').map(b=>b.style.width).join('|')==='52.6%|84%' && cells('.cTick').pop().textContent==='$0.500','amounts: bars scaled to a round axis maximum');
  ok(w.localStorage.getItem('cb_chart_unit')==='amt' && ev('niceMax(0.42)')===0.5 && ev('niceMax(3.1)')===5,'unit remembered; axis maximum rounds up');
  change('langSel','he');
  ok($('cAxisTitle').textContent==='כמה כסף הוציא כל תלמיד' && $('posLine').textContent==='2 תלמידים' && cells('.cName').length===2,'chart in Hebrew');
  change('langSel','en');

  // A key with no limit: % view says so, legend explains blue, total shows spend
  ev('stopBoard()'); await sleep(20);
  $('tickAllBtn').click();
  ok(w.localStorage.getItem('cb_unticked_keys')===null && boxOf('No Limit').checked,'Tick all ticks every student');
  $('chartBtn').click();
  ok(cells('.cVal span:first-child')[2].textContent==='$2.0000','chart opens in the unit used last');
  $('unitBtn').click();
  ok(cells('.cVal span:first-child')[2].textContent==='no limit' && /no limit/.test($('cLegend').textContent),'no-limit key: labelled in % view, legend explains it');
  ok(/not every key has a spending limit/.test($('cTotalSub').textContent),'cohort total with an unlimited key: no credit-left line');
  ev('stopBoard()'); await sleep(20);

  // Nothing ticked is refused with a message
  $('tickNoneBtn').click(); $('chartBtn').click();
  ok($('board').hidden && /Tick at least one student/.test($('setupMsg').textContent),'nothing ticked: chart does not start, message shown');
  $('tickAllBtn').click();

  // ---- Teams ----
  // Team numbers in column B. Team 3's only key is refused, so team 3 has no member to show.
  const TCSV=['index,Team,Student,key_name,secret_key',
    '1,2,Maya Cohen,Student 1,sk-or-v1-maya',
    '2,1,"Tan, Omar",Student 2,sk-or-v1-omar',
    '3,2,No Limit,Student 3,sk-or-v1-nolim',
    '4,3,Gone,Student 4,sk-or-v1-gone'].join('\n');
  const tp=parse(TCSV);
  ok(tp.map(e=>e.team).join()==='2,1,2,3' && tp[0].name==='Maya Cohen','CSV: team from the Team column');
  ok(parse('index,,Student,secret_key\n1,4,Maya,sk-or-v1-x')[0].team==='4','CSV: column B holding numbers is the team even without a Team header');
  ok(parse(CSV).every(e=>e.team===''),'CSV: no team when column B is the student name');
  const tn=parse('index,team_name,Student,secret_key\n1,Red,Maya,sk-or-v1-x')[0];
  ok(tn.team==='Red' && tn.name==='Maya','CSV: a "team_name" column is the team, not the student name');
  ok(parse('1,2,Maya,sk-or-v1-x')[0].team==='','CSV without a header row: no team');

  await paste(TCSV);
  ok(/· Team 2$/.test(row('Maya Cohen').querySelector('.pickBox').textContent),'key list shows each student\'s team');
  $('chartBtn').click();
  ok(!$('groupBtn').hidden && $('groupBtn').textContent==='Show teams' && ev('chartGroup')==='student','chart: Show teams button when the CSV has teams');
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ע',code:'KeyG'}));
  ok(cells('.cLabel').map(n=>n.textContent).join('|')==='Team 1|Team 2' && $('posLine').textContent==='2 teams · 3 students','G: one row per team in team order; a team with no member is left off');
  ok(cells('.cBudget').map(n=>n.textContent).join('|')==='($1.00)|(no limit)','team budget: its keys\' limits added up, or "no limit" if any key has none');
  const two=ev('[5,1].map(l=>({entry:{name:"x"},startUsage:0,lastUsage:0,lastKey:{usage:0,limit:l,limit_remaining:l}}))');
  ok(ev('budgetText')(ev('sumTracker')(two))==='($6.00)','team budget: limits added up when every key has one');
  ok(cells('.cVal span:first-child').map(n=>n.textContent).join('|')==='42%|$2.2631' && $('cAxisTitle').textContent==='Share of each team’s limits used','teams: % of the team\'s limits, or the amount when not every key has a limit');
  ok(w.localStorage.getItem('cb_chart_group')==='team' && $('groupBtn').textContent==='Show students','grouping remembered; button switches back');
  ok(cells('.cToggle').every(b=>b.getAttribute('aria-expanded')==='false'),'teams start closed');

  // The disclosure triangle opens a team to show its students under it
  const toggleOf=team=>cells('.cToggle').find(b=>b.dataset.team===team);
  toggleOf('2').click();
  ok(cells('.cLabel').map(n=>n.textContent).join('|')==='Team 1|Team 2|Maya Cohen|No Limit' && cells('.cName.member').length===2,'opening a team lists its students under it');
  ok(toggleOf('2').getAttribute('aria-expanded')==='true' && w.document.activeElement===toggleOf('2'),'open team marked expanded; keyboard focus stays on it');
  usage['sk-or-v1-maya']=0.3131; await ev('poll()');
  const tpl=cells('.cPlus').map(n=>n.textContent);
  ok(tpl[1]==='+$0.0500' && tpl[2]==='+$0.0500' && tpl[0]==='' && tpl[3]==='','new spending shows beside the student and their team');
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'פ',code:'KeyP'}));
  ok(cells('.cVal span:first-child').map(n=>n.textContent).join('|')==='$0.4200|$2.3131|$0.3131|$2.0000' && $('cAxisTitle').textContent==='Amount each team has spent','teams in amounts');
  change('langSel','he');
  ok(cells('.cLabel').map(n=>n.textContent)[1]==='צוות 2' && /צוותים/.test($('posLine').textContent),'teams in Hebrew');
  change('curSel','ILS'); await sleep(10);
  ok(/₪/.test(cells('.cBudget')[0].textContent),'budget follows the currency');
  change('curSel','USD');
  change('langSel','en');
  toggleOf('2').click();
  ok(cells('.cName').length===2,'closing a team hides its students');

  // A team whose every student is unticked is left off
  ev('stopBoard()'); await sleep(20);
  boxOf('Tan, Omar').click(); $('chartBtn').click();
  ok(ev('chartGroup')==='team' && cells('.cLabel').map(n=>n.textContent).join('|')==='Team 2' && $('posLine').textContent==='1 team · 2 students','chart opens in teams; team with no ticked student left off');
  ev('stopBoard()'); await sleep(20);
  $('tickAllBtn').click();
  row('Maya Cohen').click();
  ok($('keyName').textContent==='Maya Cohen' && $('posLine').textContent==='Team 2','single student shows their team');

  // A CSV without teams: no Show teams button, even if teams were used last
  ev('stopBoard()'); await sleep(20);
  await paste(CSV); $('chartBtn').click();
  ok($('groupBtn').hidden && ev('chartGroup')==='student' && cells('.cName').length===3,'no team column: students only');
  w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ע',code:'KeyG'}));
  ok(ev('chartGroup')==='student','G does nothing without teams');

  ok(errs.length===0,'no script errors during run '+errs.join('|'));
  ev('clearInterval(pollTimer)'); w.close();
})();
