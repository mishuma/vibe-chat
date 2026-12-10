// Tests for qr-key.html's CSV reading and column choice. Run from the repo root: node tools/qr-key.test.js
const fs=require('fs'), path=require('path'); const {JSDOM}=require('jsdom');
const html=fs.readFileSync(path.join(__dirname,'qr-key.html'),'utf8');
const errs=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://localhost/',pretendToBeVisual:true,
  beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); }});
const w=dom.window, $=id=>w.document.getElementById(id);
const ok=(c,m)=>{ console.log((c?'PASS ':'FAIL ')+m); if(!c) process.exitCode=1; };
const paste=text=>{ $('key').value=text; $('key').dispatchEvent(new w.Event('input')); };
const pick=(id,v)=>{ $(id).value=String(v); $(id).dispatchEvent(new w.Event('change')); };
const shown=()=>({label:$('label').textContent, key:$('txt').textContent});
const optionText=(id)=>[...$(id).options].map(o=>o.textContent);

// Made-up names and keys (none are real), in the layout of a real class CSV.
const CLASS=['index,Student,key_name,secret_key',
  '1,Maya Cohen,Student 1,sk-or-v1-aaaaaaaaaaaa1111',
  '2,"Tan, Omar",Student 2,sk-or-v1-bbbbbbbbbbbb2222',
  '3,EXTRA,Student 3,sk-or-v1-cccccccccccc3333'].join('\r\n');

ok(errs.length===0,'page loads with no script errors '+errs.join('|'));

// Four columns, name and key not in the old positions
paste(CLASS);
ok(!$('cols').hidden && $('labelCol').value==='1' && $('keyCol').value==='3','class CSV: guesses Student as the name and secret_key as the key');
ok(shown().label.startsWith('Maya Cohen') && shown().key==='sk-or-v1-aaaaaaaaaaaa1111','class CSV: first code shows the name and holds the key');
ok(/Read 3 keys \(header row skipped\)\. Last one read: index 3, EXTRA/.test($('status').textContent) && $('warn').textContent==='','class CSV: status names the last row, no warning');
ok(optionText('keyCol')[3]==='secret_key (e.g. sk-or-v1-a…)' && optionText('labelCol')[0]==='None (show the row number)','pickers list each column with a short example; keys cut short');
$('next').click();
ok(shown().label.startsWith('Tan, Omar'),'quoted name with a comma');

// Choosing the wrong key column is caught
pick('keyCol',2);
ok(shown().key==='Student 1' && /3 of 3 values in the "key_name" column do not look like API keys/.test($('warn').textContent),'wrong key column: warning says the values do not look like keys');
pick('keyCol',3);
ok(shown().key==='sk-or-v1-aaaaaaaaaaaa1111' && $('warn').textContent==='','choosing the key column again clears the warning');

// Anonymised names: pick key_name as the label; the choice survives edits to the rows
pick('labelCol',2);
ok(shown().label.startsWith('Student 1'),'label column can be changed by hand');
paste(CLASS+'\r\n4,New Student,Student 4,sk-or-v1-dddddddddddd4444');
ok($('labelCol').value==='2' && /Read 4 keys/.test($('status').textContent),'hand-picked columns kept while the header row is the same');
pick('labelCol',-1);
ok(shown().label.startsWith('(no name)'),'label "None" shows no name');

// A different file resets the guess
paste('id,alias,api_key\n7,Falcon,sk-or-v1-eeeeeeeeeeee5555\n8,Heron,sk-or-v1-ffffffffffff6666');
ok($('labelCol').value==='1' && $('keyCol').value==='2' && /index 8, Heron/.test($('status').textContent),'anonymised CSV: alias as name, api_key as key, id as index');

// The old layout still works: with a header, and without one
paste(fs.readFileSync(path.join(__dirname,'test-keys.csv'),'utf8'));
ok($('labelCol').value==='1' && $('keyCol').value==='2' && /Read 20 keys/.test($('status').textContent),'test-keys.csv (index, key_name, secret_key) still reads 20 keys');
paste('1,Alpha Lab,sk-test-7Hq2LmX9vB4tRz1KpW8n\n2,Bravo Lab,sk-test-Qm5Zt8WxN2rVb7LcK1yH');
ok(!/header/.test($('status').textContent) && shown().label.startsWith('Alpha Lab') && optionText('keyCol')[2].startsWith('Column 3'),'no header row: columns named Column 1, 2, 3');

// Keys that do not look like keys: header found from the first cell, key column from its title
paste('index,name,secret\n1,A,abc\n2,B,def');
ok($('keyCol').value==='2' && shown().key==='abc' && /do not look like API keys/.test($('warn').textContent),'unusual keys: key column found by its title, with a warning');

// Empty keys are skipped and reported; an empty key column is refused
paste('index,Student,secret_key\n1,Maya,sk-or-v1-aaaaaaaaaaaa1111\n2,Omar,');
ok(/Read 1 key/.test($('status').textContent) && /Skipped 1 row\(s\) with an empty key \(index 2\)/.test($('warn').textContent),'row with an empty key is skipped and reported');
paste('index,Student,notes,secret_key\n1,Maya,,sk-or-v1-aaaaaaaaaaaa1111');
pick('keyCol',2);
ok(/The "notes" column is empty/.test($('err').textContent) && $('out').hidden,'empty key column: explained, no code');

// One key on its own: no column pickers
paste('  sk-or-v1-solo-key-000000000  \n');
ok($('cols').hidden && shown().key==='sk-or-v1-solo-key-000000000','one pasted key: QR code, no column pickers');

// Clear forgets the column choice
paste(CLASS); pick('labelCol',2); $('clear').click(); paste(CLASS);
ok($('labelCol').value==='1','Clear forgets a hand-picked column');

ok(errs.length===0,'no script errors during run '+errs.join('|'));
w.close();
