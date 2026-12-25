// converte TTF -> typeface.json (formato do FontLoader do three), como o facetype.js
const ot=require('opentype.js'),fs=require('fs');
const f=ot.loadSync(process.argv[2]); const chars=process.argv[3]; const scale=1000/(f.unitsPerEm||1000); /* mesma escala da poppins-3d.json do gerador */
const out={glyphs:{},familyName:f.names.fontFamily.en,ascender:Math.round(f.ascender*scale),descender:Math.round(f.descender*scale),underlinePosition:Math.round(f.tables.post.underlinePosition*scale),underlineThickness:Math.round(f.tables.post.underlineThickness*scale),boundingBox:{yMin:Math.round(f.tables.head.yMin*scale),xMin:Math.round(f.tables.head.xMin*scale),yMax:Math.round(f.tables.head.yMax*scale),xMax:Math.round(f.tables.head.xMax*scale)},resolution:1000,original_font_information:f.tables.name,cssFontWeight:'normal',cssFontStyle:'normal'};
for(const c of chars){const g=f.charToGlyph(c); if(!g||g.index===0){console.error('falta',c);continue;} const t={ha:Math.round(g.advanceWidth*scale),x_min:Math.round((g.xMin||0)*scale),x_max:Math.round((g.xMax||0)*scale),o:''};
 for(const cmd of g.path.commands){ const L=cmd.type.toLowerCase(); if(L==='c'){t.o+='b '+[cmd.x,cmd.y,cmd.x1,cmd.y1,cmd.x2,cmd.y2].map(v=>Math.round(v*scale)).join(' ')+' ';} else if(L==='q'){t.o+='q '+[cmd.x,cmd.y,cmd.x1,cmd.y1].map(v=>Math.round(v*scale)).join(' ')+' ';} else if(L==='z'){} else t.o+=L+' '+[cmd.x,cmd.y].map(v=>Math.round(v*scale)).join(' ')+' ';}
 out.glyphs[c]=t;}
fs.writeFileSync(process.argv[4],JSON.stringify(out));
