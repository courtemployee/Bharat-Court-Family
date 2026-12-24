// Employee-directory export. No network calls, no third-party libraries.
// All columns are allowlisted. No account IDs, phones, photos, dates of birth or private fields.
export const employeeColumns=[
 ['name','पूरा नाम','Full name'],['state','राज्य','State'],['district','जिला','District'],['tehsil','तहसील','Tehsil'],['designation','न्यायालय में पदनाम','Court designation'],['court','न्यायालय','Court']
];
export function employeeRow(data){return Object.fromEntries(employeeColumns.map(([k])=>[k,typeof data?.[k]==='string'?data[k].trim():'']))}
const norm=s=>String(s??'').normalize('NFKC').trim().toLocaleLowerCase();
export function employeeFilterRows(rows,filters={}){
 const list=rows.filter(row=>['state','district','tehsil','designation','court','name'].every(k=>!norm(filters[k])||(k==='state'?norm(row[k])===norm(filters[k]):norm(row[k]).includes(norm(filters[k])))));
 const collator=new Intl.Collator('en-IN',{sensitivity:'base',numeric:true});
 return list.slice().sort((a,b)=>['state','district','name','tehsil','court','designation'].reduce((v,k)=>v||collator.compare(a[k],b[k]),0));
}
const header=lang=>['#',...employeeColumns.map(col=>lang==='hi'?col[1]:col[2])];
const table=(rows,lang)=>[header(lang),...rows.map((r,i)=>[i+1,...employeeColumns.map(([k])=>r[k]??'')])];
// Protect CSV cells from spreadsheet formula injection, including whitespace/control prefixes.
const csvCell=v=>{let s=String(v??'');if(/^[\s\u0000-\u001f\u007f\ufeff]*[=+\-@]/u.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
export function employeeCSV(rows,lang='hi'){return '\ufeff'+table(rows,lang).map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n'}
const xesc=s=>String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu, m=>m.length===1?'':m).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const enc=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1)?(0xedb88320^(n>>>1)):(n>>>1);return n>>>0});
function crc32(bytes){let c=0xffffffff;for(const n of bytes)c=(c>>>8)^crcTable[(c^n)&255];return (c^0xffffffff)>>>0}
function zipStore(files){
 const chunks=[],central=[];let offset=0,centralLength=0;
 for(const [filename,content] of files){
  const name=enc.encode(filename),data=enc.encode(content),crc=crc32(data);
  const local=new Uint8Array(30+name.length),l=new DataView(local.buffer);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);local.set(name,30);
  const cd=new Uint8Array(46+name.length),cv=new DataView(cd.buffer);
  cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(14,33,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);cd.set(name,46);
  chunks.push(local,data);central.push(cd);offset+=local.length+data.length;centralLength+=cd.length;
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,centralLength,true);e.setUint32(16,offset,true);
 return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const XML='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main',REL='http://schemas.openxmlformats.org/package/2006/relationships',DOCREL='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
export function employeeWorkbook(rows,lang='hi'){
 // A worksheet supports at most 1,048,576 rows, including its heading.
 if(rows.length>1048575)throw Error('Too many rows for one Excel sheet; filter by state or use CSV.');
 const values=table(rows,lang),last=values.length;
 const sheet=XML+'<worksheet xmlns="'+NS+'"><dimension ref="A1:G'+last+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="8" customWidth="1"/><col min="2" max="2" width="28" customWidth="1"/><col min="3" max="5" width="22" customWidth="1"/><col min="6" max="7" width="36" customWidth="1"/></cols><sheetData>'+values.map((row,i)=>'<row r="'+(i+1)+'">'+row.map((v,j)=>{const ref=String.fromCharCode(65+j)+(i+1);return typeof v==='number'?'<c r="'+ref+'"><v>'+v+'</v></c>':'<c r="'+ref+'" t="inlineStr"><is><t xml:space="preserve">'+xesc(v)+'</t></is></c>'}).join('')+'</row>').join('')+'</sheetData><autoFilter ref="A1:G'+last+'"/></worksheet>';
 return zipStore([
 ['[Content_Types].xml',XML+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
 ['_rels/.rels',XML+'<Relationships xmlns="'+REL+'"><Relationship Id="rId1" Type="'+DOCREL+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ['xl/workbook.xml',XML+'<workbook xmlns="'+NS+'" xmlns:r="'+DOCREL+'"><sheets><sheet name="Employees" sheetId="1" r:id="rId1"/></sheets></workbook>'],
 ['xl/_rels/workbook.xml.rels',XML+'<Relationships xmlns="'+REL+'"><Relationship Id="rId1" Type="'+DOCREL+'/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
 ['xl/worksheets/sheet1.xml',sheet]
 ]);
}
export function saveEmployeeDownload(blob,extension){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Bharat-Court-Family-Employees-'+new Date().toISOString().slice(0,10)+'.'+extension;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
