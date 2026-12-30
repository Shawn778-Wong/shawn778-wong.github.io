// Only certificates naming Shawn are included in the personal archive.
const awardRecords=[
 ['cathodeAward',1,'2023','cathode',['国赛金奖','National gold'],['第八届中国国际“互联网+”大学生创新创业大赛','8th China International College Students’ Internet+ Competition'],['锂工正极','Ligong Cathode']],
 ['yangTeam',3,'2022','cathode',['杨振宁奖学金','Yang Chen-Ning Scholarship'],['东莞理工学院 · 2021–2022 学年度','Dongguan University of Technology · 2021–22'],['锂工正极 · 团队奖学金','Ligong Cathode · Team scholarship']],
 ['ceramicSilver',1,'2022','ceramic',['广东省银奖','Guangdong silver'],['第八届“互联网+”广东省分赛 · 高教主赛道','8th Internet+ Competition · Higher education track'],['瓷恒科技','Ciheng Technology']],
 ['ceramicBronze',1,'2022','ceramic',['广东省铜奖','Guangdong bronze'],['第十三届“挑战杯”广东大学生创业计划竞赛','13th Guangdong Challenge Cup Business Plan Competition'],['瓷恒科技','Ciheng Technology']],
 ['railAward',2,'2023','',['广东赛区二等奖','Guangdong division · Second prize'],['第九届全国大学生统计建模大赛 · 本科生组','9th National Undergraduate Statistical Modelling Competition'],['中国铁路建设对人民生活质量水平的影响研究','Railway construction and quality of life in China']],
 ['decisionAward',2,'2023','',['区域赛三等奖','Regional third prize'],['第二届全国高校数智化商业决策创新大赛','2nd National Digital Business Decision-Making Competition'],['数智商业决策赛道 · 本科组','Digital business decisions · Undergraduate division']],
 ['erpAward',2,'2023','',['校赛优秀奖','University merit award'],['东莞理工学院第六届企业经营模拟沙盘比赛','6th DGUT Enterprise Management Simulation Competition'],['企业经营模拟','Business simulation']],
 ['ceramicFirst',1,'2022','ceramic',['校赛一等奖','University first prize'],['第八届“互联网+”东莞理工学院选拔赛','8th Internet+ Competition · DGUT selection round'],['瓷恒科技','Ciheng Technology']],
 ['ceramicSecond',1,'2022','ceramic',['校赛二等奖','University second prize'],['第十三届“挑战杯”东莞理工学院选拔赛','13th Challenge Cup · DGUT selection round'],['瓷恒科技','Ciheng Technology']],
 ['homeAiAward',1,'2023','',['院赛三等奖','School third prize'],['第九届“互联网+”经济与管理学院选拔赛','9th Internet+ Competition · School of Economics and Management'],['轻装 · AI 整屋装修与可视化平台','Qingzhuang · AI home design and visualisation']]
]
const cathodeTeamRecords=[
 ['cathodeProvince',0,'2022','cathode',['广东省金奖','Guangdong gold'],['第八届“互联网+”广东省分赛 · 高教主赛道','8th Internet+ Competition · Higher education track'],['项目团队','Project team']],
 ['cathodeCup',0,'2022','cathode',['广东省银奖','Guangdong silver'],['第十三届“挑战杯”广东大学生创业计划竞赛','13th Guangdong Challenge Cup Business Plan Competition'],['项目团队','Project team']]
]
const honourGroups=[
 [['学业与创新','Academic honours'],[
 ['岭南股份奖学金','Lingnan Co. Scholarship'],
 ['东莞理工学院二等奖学金 · 2023','DGUT Second-Class Scholarship · 2023'],
 ['东莞理工学院优秀大学生 · 2023','DGUT Outstanding Student · 2023'],
 ['东莞理工学院大学生创新创业优秀个人 · 2022','DGUT Outstanding Individual in Innovation and Entrepreneurship · 2022'],
 ['东莞理工学院青年五四奖章','DGUT May Fourth Youth Medal']]],
 [['商业与创业竞赛','Business competitions'],[
 ['首届全国高校数智化商业决策创新大赛 · 本科组全国总决赛三等奖、区域赛二等奖','1st National Digital Business Decision-Making Competition · National third prize and regional second prize, undergraduate division'],
 ['第七届企业经营模拟沙盘比赛 · 校赛三等奖、经管学院二等奖','7th Enterprise Management Simulation Competition · University third prize and school second prize'],
 ['“互联网+”经管学院选拔赛 · 本科生创意组优秀奖 · 2022','Internet+ school selection round · Undergraduate creativity merit award · 2022']]],
 [['校园与社会实践','Campus and community'],[
 ['华为开发者大会 HDC.Together · 优秀助力星 · 2022','Huawei Developer Conference · Outstanding Support Star · 2022'],
 ['粤港澳院士峰会暨松山湖科学会议 · 优秀志愿者 · 2021','Greater Bay Area Academicians Summit and Songshan Lake Science Conference · Outstanding Volunteer · 2021'],
 ['莞城大学生暑期社会实践摄影比赛 · 特等奖 · 2021','Guancheng summer fieldwork photography contest · Grand prize · 2021'],
 ['莞城大学生暑期党史知识竞赛 · 二等奖 · 2021','Guancheng student history quiz · Second prize · 2021'],
 ['莞城社会实践分队 · 优秀分队成员','Guancheng fieldwork team · Outstanding member'],
 ['校国旗护卫队 · 优秀队员 · 2020–2021','University flag guard · Outstanding member · 2020–21'],
 ['两院联合运动会男子跳远 · 第六名 · 2021','Inter-school athletics · Sixth place in men’s long jump · 2021'],
 ['新生军训 · 军事训练标兵 · 2020','First-year military training · Exemplary trainee · 2020']]]
]
function honourList(){
 return '<details class="otherHonours"><summary>'+tr('更多荣誉记录','Further honours')+ic('plus')+'</summary><p>'+tr('以下记录来自我的获奖统计、简历和毕业登记表，未附证书。','These entries come from my awards log, résumé and graduation record. Certificates are not attached.')+'</p>'+honourGroups.map(([label,items])=>'<div><h3>'+tr(...label)+'</h3><ul>'+items.map(pair=>'<li>'+tr(...pair)+'</li>').join('')+'</ul></div>').join('')+'</details>'
}
function proofImage(key,label,cls=''){
 return '<button type="button" class="fullpic proofImage '+cls+'" onclick="openProof(this)" aria-label="'+tr('查看大图','Enlarge')+' · '+label+'"><img loading="lazy" data-shot="'+key+'" alt="'+label+'"><span>'+ic('plus')+'</span></button>'
}
function awardCard([key,group,year,project,result,contest,entry],about=false){
 const lead=about&&key==='cathodeAward'
 const subject=tr(...entry),event=tr(...contest),title=tr(...result)
 const when=key==='cathodeAward'?tr('2023 年颁发','Issued 2023'):year
 const label=subject+' · '+event+' · '+title
 return '<figure class="awardCard'+(lead?' topAward':'')+'" data-field="'+group+'">'+proofImage(key,label)+'<figcaption><div class="awardMeta">'+when+' &nbsp; / &nbsp; '+subject+'</div><h3>'+title+'</h3><p>'+event+'</p>'+
 (lead?'<p class="awardStory">'+tr('锂工正极团队研究如何降低磷酸铁锂的生产能耗。我负责市场调研、定价和盈利分析，为 2022 年的国赛答辩准备商业方案。','Our team worked on reducing energy use in lithium iron phosphate production. I researched buyers, pricing and profitability for our 2022 national finals pitch.')+'</p>':'')+
 (about&&project?link(project,tr('查看项目','View project')+ic('next'),'awardLink'):'')+'</figcaption></figure>'
}
function filterAwards(btn,i){
 selected(btn)
 document.querySelectorAll('#awards .awardCard').forEach(card=>card.hidden=i!==0&&Number(card.dataset.field)!==i)
}
function nomination(about){
 return '<section class="nomination">'+proofImage('openDay',tr('UNSW CSE 开放日展示提名邮件节选','UNSW CSE Open Day nomination email excerpt'))+'<div><div class="over">'+tr('展示提名 · 2026','Showcase nomination · 2026')+'</div><h3>'+tr('UNSW CSE 开放日','UNSW CSE Open Day')+'</h3><p>'+tr('我们开发的 Jira 版本追踪组件获提名，成为 2026 年学院开放日的候选展示项目。邮件说明，学院还将评审提名并确定最终展示名单。','Our Jira Road Map Widget was nominated for a potential showcase at the school’s 2026 Open Day. The email explains that the school would review nominations before selecting the projects.')+'</p>'+(about?link('jira',tr('查看 Jira 项目','View the Jira project')+ic('next'),'awardLink'):'')+'</div></section>'
}
function awardsSection(){
 const filters=[['全部证书','All certificates'],['创新创业','Entrepreneurship'],['建模与经营','Modelling & business'],['奖学金','Scholarship']].map((pair,i)=>pair.map(s=>s+' · '+awardRecords.filter(r=>!i||r[1]===i).length))
 return '<section class="wrap archive" id="awards">'+heading('获奖与荣誉','Awards & honours')+
 '<p>'+tr('以下证书均有我的署名，点击可放大查看。','Each certificate below lists me by name. Select an image to enlarge it.')+'</p>'+
 switcher(filters,'filterAwards')+'<div class="awardGrid">'+awardRecords.map(a=>awardCard(a,true)).join('')+'</div>'+honourList()+nomination(true)+'</section>'
}
function projectAwards(k){
 if(!['jira','ceramic','cathode'].includes(k))return ''
 let content
 if(k==='jira')content=nomination(false)
 else {
  const records=awardRecords.filter(r=>r[3]===k&&r[0]!=='cathodeAward')
  if(k==='cathode')records.push(...cathodeTeamRecords)
  content='<h2>'+tr('项目获奖证书','Project awards')+'</h2>'+
   (k==='cathode'?'<p>'+tr('我在国赛金奖和杨振宁奖学金证书上署名。两份省赛证书记录团队此前的成绩，参赛名单中没有我的名字。','I am named on the national gold and scholarship certificates. The two provincial certificates document earlier team results and do not list me as a competitor.')+'</p>':'')+
   '<div class="awardGrid '+k+'Proof">'+records.map(a=>awardCard(a)).join('')+'</div>'
 }
 return '<section class="caseAwards">'+content+link('about/awards',tr('查看全部获奖与荣誉','See all awards and honours')+ic('next'),'awardLink')+'</section>'
}
function proofDialog(){
 return '<dialog class="proofView" aria-label="'+tr('证明预览','Document preview')+'" onkeydown="proofKeys(event)"><div class="proofPane" onclick="toggleProofSize()"><img alt=""></div><div class="proofControls"><button onclick="moveProof(-1)" aria-label="'+tr('上一张','Previous')+'">'+ic('back')+'</button><span aria-live="polite"></span><button onclick="moveProof(1)" aria-label="'+tr('下一张','Next')+'">'+ic('next')+'</button><button onclick="toggleProofSize()"></button><button onclick="this.closest(\'dialog\').close()" aria-label="'+tr('关闭','Close')+'">'+ic('close')+'</button></div></dialog>'
}
function openProof(button){
 button.closest('main').insertAdjacentHTML('beforeend',proofDialog())
 const modal=$('.proofView')
 const viewer=$('#viewer')
 if(viewer)viewer.remove()
 modal.addEventListener('close',()=>{if(viewer)modal.replaceWith(viewer);else modal.remove()},{once:true})
 const group=button.closest('.nomination,article')||button.closest('.awardGrid')
 modal.items=[...group.querySelectorAll('.proofImage')].filter(b=>!b.closest('[hidden]'))
 modal.current=modal.items.indexOf(button)
 moveProof(0)
 modal.showModal()
}
function moveProof(delta){
 const modal=$('.proofView'),count=modal.items.length
 modal.current=(modal.current+delta+count)%count
 const source=modal.items[modal.current].querySelector('img'),img=modal.querySelector('img')
 img.src=source.src
 img.alt=source.alt
 modal.querySelector('span').textContent=(modal.current+1)+' / '+count
 for(let i of [0,1])modal.querySelectorAll('button')[i].hidden=count===1
 toggleProofSize(false)
}
function toggleProofSize(large){
 const pane=$('.proofPane'),expanded=pane.classList.toggle('enlarged',large??!pane.classList.contains('enlarged'))
 $('.proofControls button:nth-of-type(3)').textContent=expanded?tr('适应屏幕','Fit'):tr('放大','Zoom in')
 pane.scrollTo(0,0)
}
function proofKeys(e){
 if(e.target.closest('dialog').querySelector('.enlarged'))return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();moveProof(e.key==='ArrowRight'?1:-1)}
}

