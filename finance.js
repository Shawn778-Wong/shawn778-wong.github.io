function financePanel(){
 return '<div class="finance">'+panelTitle('试用财务报表核验工具','Check a financial worksheet')+'<p>'+tr('我把实习中整理报表的步骤做成了浏览器演示。它按公司和报告期查重，计算收入同比、毛利率，并核对资产是否等于负债与所有者权益之和。','This browser demo recreates part of my reporting workflow. It checks for duplicates by company and period, calculates revenue growth and gross margin, and checks that assets equal liabilities plus equity.')+'</p><div id="drop"><label class="btn">'+tr('选择文件','Choose file')+'<input type="file" accept=".csv,.xlsx" id="file"></label><strong>'+tr('或把 Excel / CSV 拖到这里','or drop an Excel or CSV file here')+'</strong><p>'+tr('仅在本机处理。使用模板列名，金额单位保持一致，公式请先转为数值。支持单表 XLSX、UTF-8 CSV，最多 3 MB、5,000 行。','Local processing only. Use the template headers, consistent units and values instead of formulas. Single-sheet XLSX or UTF-8 CSV, up to 3 MB and 5,000 records.')+'</p></div><div class="switchers"><button id="template">'+tr('下载模板','Download template')+'</button><button id="reset">'+tr('恢复虚构样例','Reset sample')+'</button><button id="export">'+tr('导出结果','Export results')+'</button></div><div class="axis"><span role="status" id="msg"></span><label><input type="checkbox" id="errors">'+tr('仅看异常','Flagged only')+'</label></div><div class="matrix" tabindex="0"><table id="results"></table></div></div>'
}
function startFinance(){
const q=s=>document.querySelector(s);
const sample=[[tr('公司','Company'),tr('报告期','Period'),tr('营业收入','Revenue'),tr('上年同期收入','Prior revenue'),tr('营业成本','Cost of sales'),tr('资产','Assets'),tr('负债','Liabilities'),tr('所有者权益','Equity')],[tr('云杉科技','Spruce Tech'),'2025Q1',1200,1000,810,3000,1700,1300],[tr('青松设备','Pine Equipment'),'2025Q1',760,0,540,2050,900,1100],[tr('帆海材料','Sail Materials'),'2025Q1',900,800,'',2400,800,1600],[tr('帆海材料','Sail Materials'),'2025Q1',920,800,660,2400,800,1600]];
function csv(s){
 const rows=[],r=[];let v='',quoted=false;
 s=s.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
 for(let i=0;i<s.length;i++){
 let c=s[i];if(c==='"'){if(quoted&&s[i+1]==='"'){v+='"';i++}else quoted=!quoted}
 else if(!quoted&&(c===','||c==='\n')){r.push(v);v='';if(c==='\n'){rows.push([...r]);r.length=0}}
 else v+=c;
 }if(quoted)throw Error(tr('CSV 引号未闭合','Unclosed CSV quotation mark'));rows.push([...r,v]);return rows
}
async function excel(buffer){
 const b=new DataView(buffer),read=(i,n=4)=>n==4?b.getUint32(i,true):b.getUint16(i,true),dec=new TextDecoder(),files={};
 let i=b.byteLength-22;while(i>0&&i>b.byteLength-65560&&read(i)!==0x06054b50)i--;
 if(i<=0)throw Error(tr('请使用无密码保护的 XLSX 文件','Use an unencrypted XLSX file'));
 const n=read(i+10,2);i=read(i+16);
 for(let k=0;k<n;k++){
 if(read(i)!==0x02014b50)throw Error(tr('无法读取工作簿目录','Cannot read workbook directory'));
 const m=read(i+10,2),len=read(i+20),off=read(i+42),l=read(i+28,2),name=dec.decode(buffer.slice(i+46,i+46+l));
 if(/^xl\/(worksheets\/sheet1|sharedStrings)\.xml$/.test(name)){
 const start=off+30+read(off+26,2)+read(off+28,2),raw=new Blob([buffer.slice(start,start+len)]);
 let stream=raw.stream();if(m===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));else if(m!==0)throw Error(tr('请另存为 CSV 再导入','Save as CSV and try again'));
 const reader=stream.getReader();let size=0,str='';while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>8e6){await reader.cancel();throw Error(tr('工作表太大，请精简后导入','Worksheet too large. Reduce its size and retry.'))}str+=dec.decode(value,{stream:true})}
 str+=dec.decode();if(/<!DOCTYPE/i.test(str))throw Error(tr('无法读取此工作簿','Unreadable workbook'));files[name]=new DOMParser().parseFromString(str,'application/xml')
 }i+=46+l+read(i+30,2)+read(i+32,2)
 }
 const ss=Array.from(files['xl/sharedStrings.xml']?.querySelectorAll('si')||[],i=>i.textContent),sheet=files['xl/worksheets/sheet1.xml'];
 if(!sheet)throw Error(tr('找不到 sheet1，请将数据另存为单表工作簿或 CSV','Missing sheet1. Save as a single worksheet or CSV.'));
 const rows=[];for(const r of sheet.querySelectorAll('row')){const a=[],rn=Number(r.getAttribute('r'))||rows.length+1;if(rn>5001)throw Error(tr('最多 5000 条记录','Limit of 5,000 records'));
 for(const c of r.querySelectorAll('c')){const key=c.getAttribute('r')?.match(/^[A-Z]+/)?.[0];if(!key||key.length>2)continue;
 const j=[...key].reduce((v,x)=>v*26+x.charCodeAt(0)-64,0)-1;let v=c.querySelector('v')?.textContent??'';const type=c.getAttribute('t');
 a[j]=type==='s'?ss[Number(v)]:type==='inlineStr'?c.querySelector('is')?.textContent:v}
 rows[rn-1]=a}return rows
}
let output=[];
function analyse(rows,name){
 const cols=rows[0]?.map(x=>String(x??'').trim())||[],id=sample[0].map(x=>cols.indexOf(x));
 if(id.includes(-1))throw Error(tr('缺少列「','Missing columns [')+sample[0].filter((_,i)=>id[i]<0).join(tr('、',', '))+tr('」。请按模板列名填写。',']. Use the template headers.'));
 if(sample[0].some(x=>cols.indexOf(x)!==cols.lastIndexOf(x)))throw Error(tr('存在重名列','Duplicate header'));
 if(rows.length>5002)throw Error(tr('最多 5000 条记录','Limit of 5,000 records'));
 const records=rows.map((r,i)=>[i+1,...id.map(j=>String(r[j]??'').trim())]).filter(([i,...a])=>i>1&&a.some(Boolean));
 if(records.length>5000)throw Error(tr('最多 5000 条记录','Limit of 5,000 records'));if(!records.length)throw Error(tr('没有可核验的记录','No data to check'));
 const seen=new Map(),key=r=>JSON.stringify(r.slice(1,3)).toUpperCase();for(const r of records)seen.set(key(r),(seen.get(key(r))||0)+1);
 const pct=n=>Number.isFinite(n)?(n*100).toFixed(2)+'%':'—';let bad=0;
 output=[[tr('行号','Row'),tr('公司','Company'),tr('报告期','Period'),tr('收入同比','Revenue YoY'),tr('毛利率','Gross margin'),tr('资产差额','Balance gap'),tr('核验结果','Result')],...records.map(r=>{
 const errors=[],v=r.slice(3).map((s,i)=>{if(!s||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s.replace(/(\d),(?=\d{3}(?:,|\.|$))/g,'$1'))||!Number.isFinite(+s.replace(/,/g,''))){errors.push(sample[0][i+2]+(s?tr('格式异常',' invalid'):tr('缺失',' missing')));return NaN}return Number(s.replace(/,/g,''))});
 const [rev,prev,cost,assets,debt,equity]=v;
 if(!r[1])errors.push(tr('缺公司','Missing company'));if(!/^\d{4}(Q[1-4]|FY)?$/i.test(r[2]))errors.push(tr('报告期格式异常','Invalid period'));
 if(seen.get(key(r))>1)errors.push(tr('同公司同报告期重复','Duplicate company and period'));if(prev===0)errors.push(tr('同期收入为零','Prior revenue is zero'));if(rev===0)errors.push(tr('收入为零','Revenue is zero'));
 const diff=Math.round((assets-debt-equity)*100)/100;if(Number.isFinite(diff)&&diff!==0)errors.push(tr('资产不平衡','Balance mismatch'));
 if(errors.length)bad++;return [r[0],r[1],r[2],pct((rev-prev)/prev),pct((rev-cost)/rev),Number.isFinite(diff)?diff.toFixed(2):'—',errors.join(tr('、',', '))||tr('通过','Pass')]
 })];q('#msg').textContent=name+' · '+records.length+tr(' 条记录，',' rows, ')+bad+tr(' 条需要复核',' flagged');q('#export').disabled=false;drawRows()
}
function drawRows(){const t=q('#results');t.replaceChildren();for(const [i,r] of output.entries()){
 if(i&&q('#errors').checked&&r[6]===tr('通过','Pass'))continue;
 const rowEl=t.insertRow();for(const [j,v] of r.entries()){const td=document.createElement(i?'td':'th');td.textContent=v;if(j===6&&i)td.className=v===tr('通过','Pass')?'good':'warn';rowEl.append(td)}
}}
function downloadCSV(rows,file){const a=document.createElement('a'),uri=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(v=>{let s=String(v);if(/^[=\-+@\t\r]/.test(s)&&!/^[-+]?\d+(\.\d+)?%?$/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.href=uri;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(uri),1500)}
let seq=0;
async function run(f){if(!f)return;const ticket=++seq;try{
 if(f.size>3e6||!/\.(csv|xlsx)$/i.test(f.name))throw Error(tr('请选择 3 MB 以内的 CSV 或 XLSX 文件','Select a CSV or XLSX file up to 3 MB'));
 const rows=/\.xlsx$/i.test(f.name)?await excel(await f.arrayBuffer()):csv(await f.text());if(ticket===seq)analyse(rows,f.name)
 }catch(e){if(ticket!==seq)return;output=[];drawRows();q('#export').disabled=true;q('#msg').textContent=e.message}}
q('#file').onchange=e=>{run(e.target.files[0]);e.target.value=''};q('#drop').ondragover=e=>e.preventDefault();q('#drop').ondrop=e=>{e.preventDefault();run(e.dataTransfer.files[0])};
q('#reset').onclick=()=>{seq++;q('#errors').checked=false;analyse(sample,tr('虚构样例','Fictional sample'))};q('#template').onclick=()=>downloadCSV(sample,tr('财务核验模板.csv','worksheet-template.csv'));q('#export').onclick=()=>downloadCSV(output,tr('核验结果.csv','results.csv'));q('#errors').onchange=drawRows;q('#reset').click();

}
