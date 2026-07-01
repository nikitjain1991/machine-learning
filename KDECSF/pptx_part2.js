// KDECSF v1.0 — Technical Design Review — Part 2 (Extended slides)
'use strict';
const { prs, C, W, H, HDR_H, FTR_Y, hdr, ftr, keyMsg, bx, tbl } = require('./pptx_part1');

function lbl(sl, text, x,y,w,h, sz=9, col=null, bold=false, align='left') {
  sl.addText(text, { x,y,w,h, fontFace:'Arial', fontSize:sz, color:col||C.GRAY, bold, align, valign:'middle' });
}

function line(sl, x1,y1,x2,y2, col, lw=0.75) {
  sl.addShape(prs.shapes.LINE, { x:x1,y:y1,w:x2-x1,h:y2-y1, line:{color:col,width:lw,endArrowType:'arrow'} });
}

// SLIDE 02 — AGENDA
{
const sl = prs.addSlide();
hdr(sl,'Agenda','Technical Design Review — Session Structure');
ftr(sl,2);
keyMsg(sl,'This review follows architectural logic: problem → model → controls → governance → delivery.');

const items=[
  ['01','Why KDECSF — The Problem This Framework Solves'],
  ['02','Digital Ecosystem Architecture'],
  ['03','Threat Landscape'],
  ['04','Framework Scope and Boundaries'],
  ['05','Foundational Principles'],
  ['06','Overall Security Architecture'],
  ['07','Network Architecture — 7-VRF Design'],
  ['08','Shared ICT Infrastructure'],
  ['09','Shared Cyber Security Services'],
  ['10','SOC and SIEM Architecture'],
  ['11','IAM and PAM Architecture'],
  ['12','Cryptographic Architecture'],
  ['13','Citizen-Facing Applications'],
  ['14','Identity & Biometric Systems'],
  ['15','Operational Technology & Surveillance'],
];
items.forEach(([n,t],i)=>{
  const y=1.22+i*0.35;
  bx(sl,0.3,y,0.4,0.26,C.NAVY,C.NAVY,n,C.WHITE,7.5,true);
  lbl(sl,t,0.8,y,12.2,0.26,8,C.GRAY);
});
sl.addNotes('Navigation: Questions encouraged in-line.');
}

// SLIDE 03 — WHY KDECSF
{
const sl = prs.addSlide();
hdr(sl,'Why KDECSF — The Problem This Framework Solves','Section 1 of 25');
ftr(sl,3);
keyMsg(sl,'14 systems under separate contracts + shared infrastructure = systemic risk requiring unified security framework.');

const probs=[
  ['STRUCTURAL','Multiple vendors · Shared infrastructure · No common trust model',C.RED,C.LRED],
  ['REGULATORY','CERT-In mandatory incident reporting, log retention, VAPT across all systems',C.AMBER,C.LAMBER],
  ['DPDP','Biometric governance, consent, retention, cryptographic destruction compliance',C.PURPLE,C.LPURP],
  ['OPERATIONAL','Crowd safety depends on simultaneous ICCC/CCTV/PA/IoT functionality',C.DKBLUE,C.LBLUE],
];
probs.forEach(([t,d,bc,bg],i)=>{
  const y=1.25+i*1.35;
  sl.addShape(prs.shapes.ROUNDED_RECTANGLE,{x:0.3,y,w:12.73,h:1.2,fill:{color:bg},line:{color:bc,width:1.0},rectRadius:0.08});
  sl.addText(t,{x:0.5,y:y+0.06,w:3,h:0.28,fontFace:'Arial',fontSize:8.5,color:bc,bold:true});
  sl.addText(d,{x:0.5,y:y+0.38,w:12.35,h:0.72,fontFace:'Arial',fontSize:9,color:C.GRAY,valign:'top',margin:4});
});
sl.addNotes('Each problem requires architectural, not procedural, solutions.');
}

// SLIDE 04 — SYSTEM CLASSIFICATION
{
const sl = prs.addSlide();
hdr(sl,'System Classification — CEI Tiering','Section 2 of 25');
ftr(sl,4);
keyMsg(sl,'Crowd Emergency Impact (CEI) classification applies differentiated controls. CEI P0 = direct crowd safety failure pathway.');

tbl(sl,[
  ['CEI Tier','Systems','MFA','Patching SLA','PAM'],
  [{text:'P0 CRITICAL',fill:C.RED,color:C.WHITE,bold:true},'ICCC · CCTV · PA System · IoT Sensors','FIDO2 Hardware Only','72h Critical · 7d High','JIT Dual-Person'],
  [{text:'P1 IMPORTANT',fill:C.AMBER,color:C.WHITE,bold:true},'Pass Mgmt · Pilgrim App · Officer Portals','TOTP Authenticator','72h Critical · 7d High','JIT Single-Person'],
  [{text:'P2 STANDARD',fill:C.GREEN,color:C.WHITE,bold:true},'Admin Tools · Analytics','TOTP or Password+MFA','30d High · 90d Medium','Vault-based'],
],0.3,1.2,12.73,[1.8,3.5,2.2,2.4,2.23]);
sl.addNotes('Severity=5: direct crowd management failure. CVSS scoring insufficient.');
}

module.exports = { prs, C, W, H, HDR_H, FTR_Y, hdr, ftr, keyMsg, bx, tbl, lbl, line };
console.log('✓ Part 2 extended');
