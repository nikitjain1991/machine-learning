// KDECSF v1.0 — Technical Design Review Presentation — Part 1
'use strict';
const pptxgen = require('pptxgenjs');
const prs = new pptxgen();
prs.layout  = 'LAYOUT_WIDE';
prs.title   = 'KDECSF v1.0 — Technical Design Review';
prs.author  = 'Kumbh Digital Ecosystem Cyber Security Framework';
prs.subject = 'Technical Design Review | RESTRICTED';

const C = {
  NAVY:   '1B2F5C', DKBLUE: '1A3A6E', MDBLUE: '1F5FA6',
  TEAL:   '0E6655', AMBER:  '784212', RED:    'B03A2E',
  GREEN:  '1D6A2E', PURPLE: '3C3489', GRAY:   '2C3E50',
  MGRAY:  '7F8C8D', LGRAY:  'F5F6FA', WHITE:  'FFFFFF',
  LRED:   'FDEDEC', LAMBER: 'FEF9E7', LBLUE:  'EBF4FB',
  LTEAL:  'E8F8F5', LGREEN: 'EAFAF1', LPURP:  'F0F0FF',
};

const W=13.33, H=7.5, HDR_H=0.72, FTR_Y=7.1;

function hdr(sl, title, section='') {
  sl.addShape(prs.shapes.RECTANGLE, { x:0,y:0,w:W,h:HDR_H, fill:{color:C.NAVY}, line:{color:C.NAVY,width:0} });
  sl.addText(title, { x:0.22,y:0.07,w:11.5,h:0.42, fontFace:'Arial', fontSize:18, color:C.WHITE, bold:true, valign:'middle' });
  if(section) sl.addText(section, { x:0.22,y:0.5,w:8,h:0.2, fontFace:'Arial', fontSize:7.5, color:'7EC8E3', italic:true, valign:'middle' });
  sl.addText('RESTRICTED  ·  KDECSF v1.0', { x:11.0,y:0.27,w:2.2,h:0.2, fontFace:'Arial', fontSize:7.5, color:'AACCEE', align:'right', valign:'middle' });
}

function ftr(sl, slideNum) {
  sl.addShape(prs.shapes.LINE, { x:0.3,y:FTR_Y,w:12.73,h:0, line:{color:C.DKBLUE,width:0.6} });
  sl.addText('Kumbh Digital Ecosystem Cyber Security Framework  |  Technical Design Review', { x:0.3,y:FTR_Y+0.05,w:9.5,h:0.22, fontFace:'Arial', fontSize:7, color:C.MGRAY, valign:'middle' });
  sl.addText(`${slideNum} / 30`, { x:12.3,y:FTR_Y+0.05,w:0.8,h:0.22, fontFace:'Arial', fontSize:7.5, color:C.MGRAY, align:'right', bold:true });
}

function keyMsg(sl, msg) {
  sl.addShape(prs.shapes.RECTANGLE, { x:0.3,y:HDR_H+0.08,w:12.73,h:0.35, fill:{color:C.LBLUE}, line:{color:C.MDBLUE,width:0.75} });
  sl.addText(msg, { x:0.45,y:HDR_H+0.08,w:12.5,h:0.35, fontFace:'Arial', fontSize:10, color:C.DKBLUE, bold:true, italic:true, valign:'middle' });
}

function bx(sl, x,y,w,h, fill, border, text='', textCol=C.WHITE, sz=9, bold=false) {
  sl.addShape(prs.shapes.ROUNDED_RECTANGLE, { x,y,w,h, fill:{color:fill}, line:{color:border,width:0.75}, rectRadius:0.07 });
  if(text) sl.addText(text, { x,y,w,h, fontFace:'Arial', fontSize:sz, color:textCol, bold, align:'center', valign:'middle', margin:3 });
}

function tbl(sl, data, x,y,w, colW, opts={}) {
  const rows = data.map((row, ri) => row.map((cell, ci) => {
    const isHeader = ri===0;
    const val = typeof cell === 'object' ? cell : { text: String(cell) };
    return {
      text: val.text||'',
      options: {
        fill:     { color: val.fill  || (isHeader ? C.NAVY   : (ri%2===0 ? C.LGRAY : C.WHITE)) },
        color:    val.color || (isHeader ? C.WHITE : C.GRAY),
        fontSize: val.sz   || 8.5,
        fontFace: 'Arial',
        bold:     val.bold !== undefined ? val.bold : isHeader,
        align:    val.align || 'left',
        valign:   'middle',
        border:   [{ pt:0.5,color:'D5D8DC' },{ pt:0.5,color:'D5D8DC' },{ pt:0.5,color:'D5D8DC' },{ pt:0.5,color:'D5D8DC' }],
        margin:   [3,6,3,6],
        ...( val.opts||{} )
      }
    };
  }));
  sl.addTable(rows, { x,y,w, colW, rowH:0.34, ...opts });
}

// SLIDE 01 — TITLE
{
const sl = prs.addSlide();
sl.background = { color: C.NAVY };
sl.addShape(prs.shapes.RECTANGLE, { x:0,y:4.8,w:W,h:2.7, fill:{color:C.DKBLUE}, line:{color:C.DKBLUE,width:0} });
sl.addShape(prs.shapes.LINE, { x:0,y:4.8,w:W,h:0, line:{color:C.TEAL,width:3} });
sl.addText('KDECSF v1.0', { x:0.6,y:0.9,w:12,h:0.55, fontFace:'Arial', fontSize:13, color:'7EC8E3', bold:false, italic:true });
sl.addText('Kumbh Digital Ecosystem\nCyber Security Framework', { x:0.6,y:1.5,w:12,h:1.6, fontFace:'Arial', fontSize:34, color:C.WHITE, bold:true });
sl.addText('Technical Design Review', { x:0.6,y:3.15,w:12,h:0.55, fontFace:'Arial', fontSize:20, color:'BDD7EE' });
sl.addShape(prs.shapes.LINE, { x:0.6,y:3.8,w:6,h:0, line:{color:C.TEAL,width:1.5} });
sl.addText('Prepared for: Technical Review Committee  ·  Senior Cyber Security Architects  ·  Government Technical Experts\nICCC Team  ·  Infrastructure & Network Engineers  ·  Application Architects  ·  System Integrators',
  { x:0.6,y:5.0,w:11.8,h:0.75, fontFace:'Arial', fontSize:10, color:'BDD7EE' });
sl.addText('Classification: RESTRICTED — FOR OFFICIAL USE ONLY', { x:0.6,y:5.9,w:11.8,h:0.3, fontFace:'Arial', fontSize:9, color:C.AMBER, bold:true });
sl.addText('KDECSF v1.0  ·  June 2026  ·  Kumbh Digital Ecosystem', { x:0.6,y:6.3,w:11.8,h:0.25, fontFace:'Arial', fontSize:8, color:C.MGRAY });
sl.addNotes('SPEAKER NOTES — Slide 01: Title\nOpening: This presentation is a technical design review of KDECSF v1.0.');
}

module.exports = { prs, C, W, H, HDR_H, FTR_Y, hdr, ftr, keyMsg, bx, tbl };
console.log('✓ Part 1 initialized');
