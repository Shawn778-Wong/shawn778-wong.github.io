const paths={
 rb:[['区域经济与财政','Regional context'],['融资主体与债务','Borrower and debt'],['项目进度与偿债安排','Milestones and repayment']],
 sq:[['财报与行业资料','Filings and industry data'],['按业务拆分收入','Revenue by segment'],['盈利预测与估值','Forecast and valuation']],
 wine:[['预处理与特征提取','Preprocessing'],['比较模型与权重','Model and weight selection'],['检查测试误差','Test set evaluation']],
 vision:[['车牌检测与裁剪','Detect and crop'],['暗通道先验去雾','Dark channel dehazing'],['EasyOCR 字符识别','Character recognition']]
}
function steps(k){
 return '<ol class="pipeline">'+paths[k].map((x,i)=>'<li><b>0'+(i+1)+'</b>'+tr(...x)+'</li>').join('')+'</ol>'
}
function measure(k){
 const wine=k==='wine'
 const values=wine?[[tr('标准 AGOP','Standard AGOP'),0.5877], [tr('残差加权','Residual weighting'),0.5790]]:[['EasyOCR',51.2], ['DCP + EasyOCR',57]]
 return '<div class="measure"><small>'+ (wine?'WHITE WINE / RMSE':'OCR / '+tr('字符准确率','Character accuracy'))+'</small>'+values.map(([n,v])=>'<p>'+n+' <b>'+(wine?v.toFixed(4):v.toFixed(1)+'%')+'</b></p><div><i style="width:'+(wine?v*100:v)+'%"></i></div>').join('')+'<strong>'+(wine?'−0.0087':tr('+5.8 个百分点','+5.8 percentage points'))+'</strong></div>'
}
function chart(k){return ['wine','vision'].includes(k)?measure(k):steps(k)}
function evidence(k){
 const table={
  sq:[[tr('报告期','Period'),'FY 1','FY 2'],[tr('业务 A','Segment A'),'60','72'],[tr('业务 B','Segment B'),'40','38'],[tr('收入合计','Revenue'),'100','110']],
 }
 if(!table[k])return steps(k)
 return '<div class="record"><small>'+ (k==='sq'?tr('示例 · 虚构收入（万元）','Illustration · Synthetic revenue (CNY 10k)'):tr('资料核对示例','Illustrative review checklist'))+'</small><table>'+table[k].map((row,i)=>'<tr>'+row.map(c=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table></div>'
}
function visualNote(k){
 if(['wine','vision'].includes(k))return k==='wine'?tr('单次划分 · 误差越低越好','Single split · Lower error is better'):tr('152 张可读测试图像 · 端到端评估','152 readable test images · End-to-end evaluation')
 if(paths[k])return tr('研究流程示意','Research workflow')
 if(['jira','aid'].includes(k))return tr('团队项目截图 · 点击放大','Team project · Enlarge image')
 return tr('使用模拟数据重建 · 可交互','Interactive reconstruction with synthetic data')
}
function timeline(){
return '<section class="wrap trajectory">'+heading('教育与经历','Background')+[
 ['2024 – 2026',tr('新南威尔士大学','UNSW Sydney'),tr('信息技术硕士','Master of Information Technology')],
 ['2020 – 2024',tr('东莞理工学院','Dongguan University of Technology'),tr('投资学学士','Bachelor’s degree in Investment')]
 ].map(([time,n,m])=>'<div><small>'+time+'</small><b>'+n+'</b><span>'+m+'</span></div>').join('')+'</section>'
}
function profile(){
 return '<section class="wrap list profile">'+heading('关于我','About me')+'<div class="story"><div><h2>Shawn · 黄书洋</h2><p>'+tr('从投资学到计算机科学，我逐渐形成了从业务和技术两个角度思考问题的习惯。金融背景让我理解数据背后的商业逻辑，计算机专业的学习则让我能够将想法转化为具体的技术方案。我希望在两者的交叉领域持续探索，创造具有实际应用价值的产品。','Moving from investment studies to computer science taught me to approach problems from both a business and a technical perspective. My finance background helps me understand the business decisions behind the numbers. Computer science gives me the tools to turn ideas into working software. I want to keep bringing these skills together to build products that solve practical problems.')+'</p>'+actions()+link('about/awards',tr('获奖与荣誉','Awards & honours')+ic('next'),'awardLink jumpAwards')+'</div><img loading="lazy" src="assets/street.webp" alt="Shawn"></div></section>'+timeline()+awardsSection()+'<section class="wrap highlights">'+heading('工作之外','Beyond work')+'<div class="cards pair">'+[['friends','在悉尼教游泳','Teaching swimming in Sydney','从扶好浮板到自己打腿，教游泳让我学会把一个动作拆成几个简单的步骤。照片里是一起在游泳馆工作的同事。','From holding a kickboard to kicking independently, coaching taught me to break a movement into small steps. Here I’m with my colleagues at the pool.'],['nz','新西兰的雪山','A window on New Zealand','在新西兰旅行时的一顿晚餐。天色暗下来，窗外的雪山还看得很清楚。','Dinner on a trip to New Zealand. As the light faded, the snowy ridgeline was still visible through the window.']].map(([f,z,e,c,d])=>'<figure><div class="crop '+f+'"><img class="mom" loading="lazy" src="assets/'+f+'.webp" alt="'+tr(z,e)+'"></div><h3>'+tr(z,e)+'</h3><p>'+tr(c,d)+'</p></figure>').join('')+'</div></section>'
}
function resume(){
 return '<a class="resume" href="assets/Shawn-'+lang+'.pdf" download>'+ic('book')+tr('下载简历','Résumé')+' <small>PDF</small></a>'
}
function releases(){
return '<div class="frame qaApp">'+titlebar('版本发布窗口','Release window',tr('模拟数据','Sample data'))+'<div class="eqfoot"><label for="days">'+tr('显示未来天数','Days ahead')+'<strong id="horizon">30</strong></label><input id="days" type="range" min="0" max="60" value="30" oninput="showReleases()"></div><div id="releaseRows" aria-live="polite"></div></div>'
}
function showReleases(){
 const n=Number($('#days').value)
 $('#horizon').textContent=n
 $('#releaseRows').innerHTML=[['Core',-3,3,4],['Web',5,2,5],['API',30,0,0],['App',42,4,8]].filter(([,d])=>d<=n).map(([title,d,done,total])=>'<p><strong>'+title+'</strong><span>'+ (d<0?tr('逾期 3 天','3 days late'):tr(d+' 天后','In '+d+' days'))+'</span><b>'+(total?Math.round(100*done/total):0)+'%</b></p>').join('')
}
function laboratory(){
 return '<section class="wrap list lab">'+heading('交互实验室','Interactive lab')+'<p>'+tr('这里用虚构数据重建了四个工作场景。所有计算都在浏览器内完成。','Four interactive examples with synthetic data. All calculations run in your browser.')+'</p><div class="cards pair">'+['gf','qa','jira','aid'].map((k,i)=>'<section><h3>'+tr(...[['多层持股','Ownership paths'],['机构目录','Company directory'],['版本追踪','Release tracking'],['阅读偏好','Reading preferences']][i])+'</h3><p>'+tr(...[['拖动滑块，观察间接持股和合计比例。','Drag the slider to see how the total stake changes.'],['按地区和公司名筛选示例记录。','Combine region and company filters.'],['缩短发布窗口，观察哪些版本仍然可见。','Shrink the window to see which releases stay visible.'],['切换字号和配色，检查信件预览的可读性。','Adjust the text size and contrast of a sample letter.']][i])+'</p><div class="stage '+k+'Stage">'+(i===2?releases():i===3?reader():visual(k))+'</div>'+link(k,nameOf(k)+' · '+tr('查看案例','View case'),'more')+'</section>').join('')+'</div></section>'
}
function reader(){
 return '<div class="frame reading">'+titlebar('信件预览','Letter preview',tr('示例','Example'))+'<div class="controls">'+[['bigger','大字','Larger type'],['light','浅色','Light mode']].map(([cls,z,e])=>'<button data-option="'+cls+'" aria-pressed="false" onclick="toggleReader(this)">'+tr(z,e)+'</button>').join('')+'</div><section><strong>'+tr('商品换货申请','Replacement request')+'</strong><p>'+tr('您好，我昨天收到了订购的水壶，拆开包装后发现壶盖有裂纹。可以帮我更换一个新的壶盖吗？谢谢。','Hello, my kettle arrived yesterday. When I opened the box, I found a crack in the lid. Could you send a replacement lid? Thank you.')+'</p></section></div>'
}
function toggleReader(btn){
 const active=btn.closest('.reading').classList.toggle(btn.dataset.option)
 btn.setAttribute('aria-pressed',String(active))
}
