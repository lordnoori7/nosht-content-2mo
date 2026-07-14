// Nosht — 2-month content calendar generator (120 slots, twice daily, all platforms)
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, '..');
const REPO = 'https://raw.githubusercontent.com/lordnoori7/nosht-content-2mo/main/media';
const START = '2026-07-15';           // change this to your desired start date (YYYY-MM-DD)
const DAYS = 60;                       // ~2 months
const TIMES = ['08:00:00', '17:30:00'];// twice daily

// ── LIBRARY: id | folder | kind | headline | support line ──
// kind: card/app = static image ; reel/story = video
const LIB = [
 // 30 new editorial cards
 ['card-doc-contemporaneous','cards','card','Contemporaneous beats reconstructed.','Notes written at the time carry the weight — not the ones rebuilt the night before an inspection.'],
 ['card-doc-notwritten','cards','card',"If it isn't written down, it didn't happen.",'Screening, reasoning, options, consent, signature — present in every note, or absent when it matters.'],
 ['card-doc-consent','cards','card','Consent is a conversation, not a signature.','Alternatives, material risks and agreement — documented at the time, with structured prompts so nothing is missed.'],
 ['card-doc-cqc','cards','card','CQC asks one quiet question: show me.','Complete, contemporaneous records — produced on demand, not reconstructed from memory.'],
 ['card-doc-reviewer','cards','card','A reviewer reads your note in five seconds.','Screening, reasoning, consent, who & when — make every second count.'],
 ['card-doc-structured','cards','card','Free-text is where defensibility goes to die.','Structured notes win on the three things audits actually check: consistency, completeness, compliance.'],
 ['card-pos-aiassisted','cards','card','AI-assisted, not AI-generated.','You type shorthand, Nosht structures it, and you review and sign every field. No audio, no patient identifiers.'],
 ['card-pos-dataentry','cards','card','You trained for dentistry, not data entry.','The clinical judgement stays yours. The retyping is the part that disappears.'],
 ['card-pos-anypms','cards','card',"Works with the PMS you've already got.",'Dentally, SOE Exact, R4, Carestream — anything. The note copies to your clipboard; you paste it where it lives.'],
 ['card-pos-uk','cards','card','Built in the UK, for the UK dental day.','Aligned to GDC and FGDP(UK), with UK-only data hosting — not a generic medical scribe.'],
 ['card-pos-twomodes','cards','card','Concise when you’re quick. Bulletproof when it counts.','A fast note for routine work; a full completeness check for the ones that really matter.'],
 ['card-pos-faster','cards','card','A routine note in under a minute.','Type the shorthand you already think in; Nosht structures the fields; you review and confirm each one.'],
 ['card-feat-leaflets','cards','card','Sixty-eight patient leaflets, sent in a tap.','Hand one over or send it straight to the patient — email or SMS, no printer, no fuss.'],
 ['card-feat-tools','cards','card','Fourteen clinical tools, and they work offline.','LA doses, antibiotic guidance, emergency protocols, drug interactions — one tap from the note.'],
 ['card-feat-templates','cards','card','Forty-nine templates, not an empty box.','Exams, restorative, endo, perio, oral surgery — every field aligned to GDC, FGDP and SDCEP.'],
 ['card-feat-emergency','cards','card','Life-support algorithms, one tap away.','Anaphylaxis, cardiac arrest, syncope, seizure — the protocol you need, when you need it.'],
 ['card-feat-finance','cards','card','Your dental books, sorted.','Log UDAs and fees, track expenses, export an HMRC-ready tax summary — without a spreadsheet.'],
 ['card-feat-bulletproof','cards','card',"It flags the consent line you'd have forgotten.",'Documentation completeness checks by treatment type — before the note ever leaves your hands.'],
 ['card-life-6pm','cards','card','It’s six o’clock. Your notes are already written.','The list is done and so is the paperwork. Go home.'],
 ['card-life-oncall','cards','card','Nights, weekends, on-call — the references come too.','The whole clinical toolkit works offline. No signal, no problem.'],
 ['card-life-judgement','cards','card','The retyping disappears. The judgement stays yours.','Nosht handles the structure. You handle the dentistry.'],
 ['card-life-clicks','cards','card','Fewer clicks. More dentistry.','Documentation that keeps up with a busy list, instead of stealing your lunch break.'],
 ['card-hook-oneapp','cards','card','One app. The whole dental day.','Notes, templates, patient leaflets, chairside tools and finance — built for UK practice.'],
 ['card-hook-shorthand','cards','card','Shorthand in. Defensible note out.','You type the way you think; Nosht structures it; you review and sign. In about a minute.'],
 ['card-hook-knows','cards','card','The notes app that actually knows dentistry.','Not a repurposed medical tool — built around UK dental templates, guidance and workflow.'],
 ['card-hook-review','cards','card','Stop retyping. Start reviewing.','The structure is done for you. Your job is the bit that needs a clinician.'],
 ['card-hook-inspection','cards','card','Every note, inspection-ready.','Consistent structure, contemporaneous timing, complete on demand.'],
 ['card-hook-everyone','cards','card','For dentists, therapists and hygienists.','Scope-aware templates and tools for the whole UK dental team.'],
 ['card-hook-pocket','cards','card','Leave the textbook — it’s in your pocket.','Prescribing, protocols and your notes, one tap away. Now on iPhone.'],
 ['card-hook-defend','cards','card','Documentation you can defend.','In about a minute, every time. Sign up today at nosht.io.'],
 // 10 iOS app posts
 ['ios-post-1-toolkit','cards','app','The whole toolkit, in your pocket.','14 chairside tools — LA doses, antibiotics, emergencies. They even work offline. Now on iPhone.'],
 ['ios-post-2-la-prescriber','cards','app','Max-dose maths, done in a tap.','Lidocaine, articaine, paediatric doses — safe limits, instantly. On the Nosht app.'],
 ['ios-post-3-finance','cards','app','Your dental books, sorted.','Log UDAs and fees, track expenses, export an HMRC-ready tax summary — on your phone.'],
 ['ios-post-4-notes-templates','cards','app','Pick a template, start writing.','49+ structured note templates aligned with GDC, FGDP and SDCEP — in your pocket.'],
 ['ios-post-5-emergency','cards','app','Emergency protocols, one tap away.','Anaphylaxis, cardiac, syncope, seizure — life-support algorithms, chairside. On the Nosht app.'],
 ['ios-post-6-antibiotics','cards','app','The right antibiotic, first time.','SDCEP-aligned prescribing by infection, with penicillin-allergy alternatives. On iPhone.'],
 ['ios-post-7-drug-interactions','cards','app','Drug interactions, flagged.','Warfarin, apixaban, lithium and more — checked against what you’re about to give.'],
 ['ios-post-8-medical-flags','cards','app','Medical history, decoded.','What a patient’s conditions and meds mean for their dental care — at a glance.'],
 ['ios-post-9-offline','cards','app','Every reference works offline.','No signal? No problem. The whole toolkit, wherever you are.'],
 ['ios-post-10-pocket-toolkit','cards','app','Leave the textbook — it’s in your pocket.','BNF-style prescribing, SDCEP guidance and emergency algorithms, one tap from the note.'],
 // 14 statement cards (SQ)
 ['sq-breadth','cards','card','Not just notes — the whole toolkit.','Templates, patient leaflets and chairside tools in one place, built for the UK dental day.'],
 ['sq-speed','cards','card','A routine note in under a minute.','Type the shorthand you think in; Nosht structures it; you review and confirm. Fast, never looser.'],
 ['sq-ailine','cards','card','AI-assisted, not AI-generated.','You review and sign every field. Only one of those is something you’d put your registration behind.'],
 ['sq-fivesecond','cards','card','What a reviewer checks in five seconds.','Screening, reasoning, options, consent, and a contemporaneous signature — present in every note.'],
 ['sq-freetext','cards','card','Free-text is where defensibility goes to die.','Structured notes win on consistency, completeness, compliance.'],
 ['sq-nhs','cards','card','On a busy list, consistency is your defence.','Same structure, every patient — so nothing slips on appointment forty.'],
 ['sq-dataentry','cards','card','You trained for dentistry, not data entry.','The clinical judgement stays yours. The retyping disappears.'],
 ['sq-bulletproof','cards','card',"It flags the consent line you'd have forgotten.",'Completeness checks by treatment type — before the note leaves your hands.'],
 ['sq-consent','cards','card','Consent isn’t a signature — it’s a conversation.','Alternatives, material risks and agreement, documented at the time.'],
 ['sq-cqc','cards','card','CQC asks one quiet question: show me.','Complete, contemporaneous records — produced on demand, not reconstructed.'],
 ['sq-leaflets','cards','card','Sixty-eight patient leaflets, sent in a tap.','Hand one over, or send it straight to the patient — no printer, no fuss.'],
 ['sq-pms','cards','card',"Works with the PMS you've already got.",'Dentally, SOE Exact, R4, Carestream — anything. Copy, paste, done.'],
 ['sq-twomodes','cards','card','Concise when you’re quick. Bulletproof when it counts.','A fast note for routine work; a full check for the ones that matter.'],
 ['sq-ukbuilt','cards','card','Built in the UK, for the UK dental day.','Aligned to GDC and FGDP(UK), UK-only data hosting.'],
 // 12 videos (reels + story-videos)
 ['tk1-breadth','videos','reel','The whole dental day. One app.','49 templates · 68 leaflets · 14 tools. Built for UK dentists.'],
 ['tk3-freetext','videos','reel','Free-text is where defensibility goes to die.','Structured wins on consistency, completeness, compliance.'],
 ['tk4-notefill','videos','reel','Watch a clinical note build itself in under a minute.','Shorthand in, defensible note out. You review and sign.'],
 ['hook6-nad','videos','reel','The most-typed phrase in dentistry.','NAD. NAD again. Nosht structures the rest.'],
 ['stv1-minute','videos','story','A defensible note in under a minute.','Shorthand to sign-off.'],
 ['stv2-breadth','videos','story','49 templates. 68 leaflets. 14 tools.','The dental super-app.'],
 ['stv3-fivesec','videos','story','What a reviewer checks in five seconds.','Make every note count.'],
 ['stv4-freetext','videos','story','Free-text is where defensibility goes to die.','Structured wins.'],
 ['stv5-uk','videos','story','Built for the UK dental day.','British by design.'],
 ['stv6-trial','videos','story','Try Nosht free.','No card games.'],
 ['stv7-consent','videos','story','Consent isn’t a signature. It’s a conversation.','Montgomery, documented.'],
 ['stv8-shorthand','videos','story','Type your shorthand. We’ll structure it.','How it works.'],
];

const HASHTAGS = [
 '#dentistry #dentist #UKdentist #dentalnurse #dentalhygienist #dentaltherapist #dentallife',
 '#dentistry #dentalnotes #recordkeeping #CQC #GDC #dentalpractice #UKdentistry',
 '#dentist #dentalstudent #dentalpractice #practicemanager #dentaltech #dentalsoftware',
 '#dentistry #NHSdentist #privatedentist #dentalteam #dentalcare #toothtok #dentallife',
];
const cap = (p, i) => {
  const tag = HASHTAGS[i % HASHTAGS.length];
  const cta = p[2] === 'reel' || p[2] === 'story'
    ? 'Sign up today → nosht.io'
    : 'Built for UK dentists, therapists & hygienists. Sign up today → nosht.io';
  return `${p[3]}\n\n${p[4]}\n\n${cta}\n\n${tag}`;
};
const url = (p) => `${REPO}/${p[1]}/${p[0]}.${p[1] === 'videos' ? 'mp4' : 'png'}`;
const plat = (kind) => kind === 'reel' || kind === 'story'
  // Facebook,Twitter/X,LinkedIn,GBP,Instagram,Pinterest,TikTok,YouTube,Threads,Bluesky
  ? ['TRUE','TRUE','TRUE','FALSE','TRUE','FALSE','TRUE','TRUE','TRUE','FALSE']
  : ['TRUE','TRUE','TRUE','FALSE','TRUE','TRUE','FALSE','FALSE','TRUE','TRUE'];

const cards = LIB.filter(p => p[1] === 'cards');
const vids  = LIB.filter(p => p[1] === 'videos');
function d(str){const [y,m,dd]=str.split('-').map(Number);return new Date(Date.UTC(y,m-1,dd));}
function fmt(dt){return dt.toISOString().slice(0,10);}

const rows = [];  // {date,time,piece,idx}
let ci=0, vi=0, n=0;
for (let day=0; day<DAYS; day++){
  const date = new Date(d(START).getTime() + day*86400000);
  // Slot A (08:00) = static card ; Slot B (17:30) = card on even days, video on odd days
  const slotA = cards[ci++ % cards.length];
  const slotB = (day % 2 === 1) ? vids[vi++ % vids.length] : cards[ci++ % cards.length];
  rows.push({date:fmt(date), time:TIMES[0], p:slotA, i:n++});
  rows.push({date:fmt(date), time:TIMES[1], p:slotB, i:n++});
}

// ── Metricool CSV ──
const esc = s => '"' + String(s).replace(/"/g,'""') + '"';
const header = 'Text,Date,Time,Facebook,Twitter/X,LinkedIn,GBP,Instagram,Pinterest,TikTok,YouTube,Threads,Bluesky,Picture Url 1,Alt text picture 1';
const lines = [header];
for (const r of rows){
  const pl = plat(r.p[2]);
  lines.push([
    esc(cap(r.p, r.i)), r.date, r.time,
    pl[0], pl[1], pl[2], pl[3], pl[4], pl[5], pl[6], pl[7], pl[8], pl[9],
    url(r.p), esc(r.p[3])
  ].join(','));
}
fs.writeFileSync(path.join(OUT,'METRICOOL-IMPORT.csv'), lines.join('\n'));

// ── Human calendar ──
let md = `# Nosht — 2-Month Content Calendar\n\n**${DAYS} days · twice daily · ${rows.length} slots** — start ${START}. Media hosted at \`${REPO}\`.\n\nPlatform routing: **cards** → Facebook · Instagram · LinkedIn · X · Threads (+Pinterest). **videos** → TikTok · Instagram Reel · Facebook · YouTube · LinkedIn · X.\n\n| # | Date | Time | Piece | Type | Platforms |\n|---|------|------|-------|------|-----------|\n`;
rows.forEach((r,idx)=>{
  const vid = (r.p[2]==='reel'||r.p[2]==='story');
  md += `| ${idx+1} | ${r.date} | ${r.time.slice(0,5)} | ${r.p[3]} | ${r.p[2]} | ${vid?'TikTok/IG/FB/YT/LI/X':'FB/IG/LI/X/Th'} |\n`;
});
fs.writeFileSync(path.join(OUT,'CALENDAR.md'), md);

console.log('slots:', rows.length, '| cards used:', rows.filter(r=>r.p[1]==='cards').length, '| videos used:', rows.filter(r=>r.p[1]==='videos').length);
console.log('unique cards:', cards.length, '| unique videos:', vids.length);
console.log('wrote METRICOOL-IMPORT.csv + CALENDAR.md');
