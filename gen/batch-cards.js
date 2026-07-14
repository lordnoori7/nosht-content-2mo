const { chromium } = require('playwright');
const path = require('path'); const DIR = __dirname;
const W=1080,H=1350;
// pillar: DOC=documentation/defensibility, POS=positioning, FEAT=feature, LIFE=clinical-life, HOOK=hook/quote
const C=[
 // ── DOCUMENTATION & DEFENSIBILITY ──
 {k:'doc-contemporaneous',bg:'cream',corner:'Record\nkeeping',label:'Dento-legal basics',pre:'Contemporaneous beats',it:'reconstructed.',body:'Notes written at the time carry the weight. Notes written the night before an inspection do not.'},
 {k:'doc-notwritten',bg:'ink',corner:'The five-\nsecond test',label:'What holds up',pre:'If it isn’t written down,',it:'it didn’t happen.',body:'Screening, reasoning, options, consent, signature — present in every note, or absent when it matters.'},
 {k:'doc-consent',bg:'cream',corner:'Montgomery\nconsent',label:'What actually holds up',pre:'Consent is a conversation,',it:'not a signature.',body:'Alternatives, material risks and the patient’s agreement — documented at the time, with structured prompts so none of it is missing.'},
 {k:'doc-cqc',bg:'ink',corner:'Inspection\nready',label:'When the inspector calls',pre:'CQC asks one quiet question:',it:'show me.',body:'Complete, contemporaneous records — produced on demand, not rebuilt from memory.'},
 {k:'doc-reviewer',bg:'cream',corner:'The reviewer’s\neye',label:'Five seconds',pre:'A reviewer reads your note in',it:'five seconds.',body:'Make every one count.',cl:[['Screening','Recorded'],['Reasoning','Shown'],['Consent','Documented'],['Who & when','Signed']]},
 {k:'doc-structured',bg:'ink',corner:'Structured\nvs free-text',label:'An unpopular opinion',pre:'Free-text is where defensibility',it:'goes to die.',body:'Structured notes win on the three things audits actually check: consistency, completeness, compliance.'},
 // ── POSITIONING ──
 {k:'pos-aiassisted',bg:'cream',corner:'AI on\nyour terms',label:'The distinction that matters',pre:'AI-assisted,',it:'not AI-generated.',body:'You type shorthand, Nosht structures it, and you review and sign every field. Only one of those is something you’d put your registration behind.',cl:[['Audio','None'],['Patient identifiers','None'],['Final sign-off','Yours']]},
 {k:'pos-dataentry',bg:'ink',corner:'For the\nclinicians',label:'Why we built it',pre:'You trained for dentistry —',it:'not data entry.',body:'The clinical judgement stays yours. The retyping is the part that disappears.'},
 {k:'pos-anypms',bg:'cream',corner:'Fits your\nsetup',label:'No migration',pre:'Works with the PMS you’ve',it:'already got.',body:'Dentally, SOE Exact, R4, Carestream — anything. The note copies to your clipboard; you paste it where it lives.',cl:[['Any PMS','Supported'],['Copy & paste','One-click'],['Migration','None']]},
 {k:'pos-uk',bg:'ink',corner:'British by\ndesign',label:'Made for here',pre:'Built in the UK, for the',it:'UK dental day.',body:'Aligned to GDC and FGDP(UK), with UK-only data hosting — not a generic medical scribe.'},
 {k:'pos-twomodes',bg:'cream',corner:'Two\nmodes',label:'Quick, or thorough',pre:'Concise when you’re quick.',it:'Bulletproof when it counts.',body:'A fast note for routine work; a full completeness check for the ones that really matter.'},
 {k:'pos-faster',bg:'ink',corner:'Shorthand\nto sign-off',label:'Faster, not looser',pre:'A routine note in',it:'under a minute.',body:'Type the shorthand you already think in; Nosht structures the fields; you review and confirm each one before saving.'},
 // ── FEATURES (feature-framed, accurate) ──
 {k:'feat-leaflets',bg:'cream',corner:'Patient\ninformation',label:'Beyond the note',pre:'Sixty-eight patient leaflets,',it:'sent in a tap.',body:'Hand one over, or send it straight to the patient — no printer, no fuss.',cl:[['68 leaflets','Included'],['Delivery','Email or SMS'],['Printing','None']]},
 {k:'feat-tools',bg:'ink',corner:'The\ntoolkit',label:'Chairside references',pre:'Fourteen clinical tools,',it:'and they work offline.',body:'LA doses, antibiotic guidance, emergency protocols, drug interactions — one tap from the note you’re writing.'},
 {k:'feat-templates',bg:'cream',corner:'Clinical\nnotes',label:'Structured, not blank',pre:'Forty-nine templates,',it:'not an empty box.',body:'Exams, restorative, endo, perio, oral surgery — every field aligned to GDC, FGDP and SDCEP guidance.'},
 {k:'feat-emergency',bg:'ink',corner:'When it\ncounts',label:'Medical emergencies',pre:'Life-support algorithms,',it:'one tap away.',body:'Anaphylaxis, cardiac arrest, syncope, seizure — the protocol you need, when you need it.'},
 {k:'feat-finance',bg:'cream',corner:'For the\nself-employed',label:'Finance Hub',pre:'Your dental books,',it:'sorted.',body:'Log UDAs and fees, track expenses, export an HMRC-ready tax summary — without a spreadsheet.'},
 {k:'feat-bulletproof',bg:'ink',corner:'Bulletproof\nMode',label:'Completeness, checked',pre:'It flags the consent line',it:'you’d have forgotten.',body:'Documentation completeness checks by treatment type — before the note ever leaves your hands.',cl:[['Consent','Checked'],['Risks','Discussed'],['Post-op','Prompted'],['Radiographs','Justified']]},
 // ── CLINICAL LIFE ──
 {k:'life-6pm',bg:'cream',corner:'End of\nthe day',label:'The admin tail',pre:'It’s six o’clock.',it:'Your notes are already written.',body:'The list is done and so is the paperwork. Go home.'},
 {k:'life-oncall',bg:'ink',corner:'On the\nmove',label:'Wherever you are',pre:'Nights, weekends, on-call —',it:'the references come too.',body:'The whole clinical toolkit works offline. No signal, no problem.'},
 {k:'life-judgement',bg:'cream',corner:'What\nstays',label:'The part that matters',pre:'The retyping disappears.',it:'The judgement stays yours.',body:'Nosht handles the structure. You handle the dentistry.'},
 {k:'life-clicks',bg:'ink',corner:'Less\nadmin',label:'Chairside speed',pre:'Fewer clicks.',it:'More dentistry.',body:'Documentation that keeps up with a busy list, instead of stealing your lunch break.'},
 // ── HOOKS / QUOTES ──
 {k:'hook-oneapp',bg:'cream',corner:'The dental\nsuper-app',label:'All in one place',pre:'One app.',it:'The whole dental day.',body:'Notes, templates, patient leaflets, chairside tools and finance — built for UK practice.'},
 {k:'hook-shorthand',bg:'ink',corner:'How it\nworks',label:'The core magic',pre:'Shorthand in.',it:'Defensible note out.',body:'You type the way you think; Nosht structures it; you review and sign. In about a minute.'},
 {k:'hook-knows',bg:'cream',corner:'Not a\ngeneric scribe',label:'Made for dentistry',pre:'The notes app that actually',it:'knows dentistry.',body:'Not a repurposed medical tool — built around UK dental templates, guidance and workflow.'},
 {k:'hook-review',bg:'ink',corner:'Your\nrole',label:'You stay in control',pre:'Stop retyping.',it:'Start reviewing.',body:'The structure is done for you. Your job is the bit that needs a clinician.'},
 {k:'hook-inspection',bg:'cream',corner:'Audit\nready',label:'Every note',pre:'Every note,',it:'inspection-ready.',body:'Consistent structure, contemporaneous timing, complete on demand.'},
 {k:'hook-everyone',bg:'ink',corner:'The whole\nteam',label:'Not just dentists',pre:'For dentists, therapists',it:'and hygienists.',body:'Scope-aware templates and tools for the whole UK dental team.'},
 {k:'hook-pocket',bg:'cream',corner:'In your\npocket',label:'Now on iOS',pre:'Leave the textbook —',it:'it’s in your pocket.',body:'Prescribing, protocols and your notes, one tap away. Now on iPhone.'},
 {k:'hook-defend',bg:'ink',corner:'The\npromise',label:'What you get',pre:'Documentation you can',it:'defend.',body:'In about a minute, every time. Sign up today at nosht.io.'},
];
const tpl=(c)=>{const dark=c.bg==='ink';const fg=dark?'#ede9e0':'#0d1f1c';const mut=dark?'#9aa49f':'#6b7a73';const rule=dark?'rgba(237,233,224,.16)':'rgba(13,31,28,.13)';
 const check=c.cl?`<div class="cl">${c.cl.map(([i,t])=>`<div class="row"><span class="ci">${i}</span><span class="dots"></span><span class="ct">${t}</span></div>`).join('')}</div>`:'';
 return `<!doctype html><html><head><meta charset=utf-8>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700;800&family=Instrument+Serif:ital@1&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden}
.s{position:relative;width:${W}px;height:${H}px;background:${dark?'#0d1f1c':'#ede9e0'};color:${fg};font-family:"DM Sans",sans-serif}
.glow{position:absolute;bottom:-16%;right:-12%;width:820px;height:820px;background:radial-gradient(closest-side,rgba(62,184,163,${dark?'.15':'.09'}),transparent 70%);filter:blur(12px)}
.wm{position:absolute;top:72px;left:82px;display:flex;align-items:center;gap:16px}
.wm .m{width:46px;height:46px;background:${fg};-webkit-mask:url("noon.png") center/contain no-repeat;mask:url("noon.png") center/contain no-repeat}
.wm .t{font-weight:800;font-size:44px;letter-spacing:-1.5px}
.corner{position:absolute;top:80px;right:82px;text-align:right;font-weight:600;font-size:19px;letter-spacing:3.2px;text-transform:uppercase;color:${mut};line-height:1.5;white-space:pre-line}
.mid{position:absolute;left:82px;right:82px;top:${c.cl?'46%':'50%'};transform:translateY(-50%)}
.label{font-weight:600;font-size:24px;letter-spacing:5px;text-transform:uppercase;color:#3eb8a3;margin-bottom:32px}
.st{font-weight:800;font-size:82px;letter-spacing:-3px;line-height:1.02}
.st .i{font-family:"Instrument Serif";font-style:italic;font-weight:400;color:#3eb8a3;letter-spacing:-1px;display:block;margin-top:6px}
.body{font-weight:500;font-size:28px;line-height:1.5;color:${mut};margin-top:38px;max-width:760px}
.cl{margin-top:46px;max-width:720px}
.cl .row{display:flex;align-items:baseline;gap:18px;padding:19px 0;border-top:1.5px solid ${rule}}
.cl .row:last-child{border-bottom:1.5px solid ${rule}}
.cl .ci{font-weight:600;font-size:29px}.cl .dots{flex:1}.cl .ct{font-weight:600;font-size:19px;letter-spacing:2px;text-transform:uppercase;color:#3eb8a3}
.foot{position:absolute;left:82px;bottom:70px;font-weight:600;font-size:22px;color:${mut};letter-spacing:1px}.foot b{color:${fg};font-weight:700}
</style></head><body><div class="s">${dark?'<div class="glow"></div>':''}
<div class="wm"><div class="m"></div><div class="t">Nosht</div></div>
<div class="corner">${c.corner}</div>
<div class="mid"><div class="label">${c.label}</div><div class="st">${c.pre}<span class="i">${c.it}</span></div><div class="body">${c.body}</div>${check}</div>
<div class="foot"><b>Nosht</b> · nosht.io</div>
</div></body></html>`;};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2});const p=await ctx.newPage();const fs=require('fs');
 for(const c of C){fs.writeFileSync(path.join(DIR,`h-${c.k}.html`),tpl(c));await p.goto('file://'+path.join(DIR,`h-${c.k}.html`),{waitUntil:'networkidle'});await p.waitForTimeout(350);await p.screenshot({path:path.join(DIR,`card-${c.k}.png`)});console.log('ok',c.k);}
 await b.close();console.log('TOTAL',C.length);})().catch(e=>{console.error(e.message);process.exit(1)});
