const $=s=>document.querySelector(s)
const icons={
 up:'M5 4h14 M12 21V8 M5 15l7-7 7 7',
 mail:'M2 5h20v14H2z M2 6l10 8L22 6',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18',brief:'M3 7h18v14H3z M8 7V4h8v3 M3 12q9 4 18 0M12 13v3',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20',pin:'M19 10Q19 14 12 22Q5 14 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',photo:'M3 6h5l2-3h4l2 3h5v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',book:'M3 4h5q4 0 4 3 0-3 4-3h5v15h-5q-4 0-4 2 0-2-4-2H3z M12 7v13',cap:'M1 9l11-6 11 6-11 5z M5 11v6q7 5 14 0v-6 M22 10v7',check:'M4 12l5 5L20 6',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',plus:'M4 12h16M12 4v16',menu:'M2 7h20M2 17h20',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5L5 19',chart:'M3 20h18M5 16V9M12 16V4M19 16v-5',user:'M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'}
function ic(n){return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`}
const mail='13059432729@163.com'
let page,lang
const tr=(zh,en)=>lang==='en'?en:zh
function link(id,body,cls=''){return `<a href="#/${lang}/${id}" class="${cls}" ${cls==="active"?'aria-current="page"':""}>${body}</a>`}
const nameOf=k=>data[k][Number(lang==='en')]
function nav(){
let navs=[['home','首页','Home'],['projects','项目','Projects'],['work','实习','Experience'],['lab','实验室','Lab'],['about','关于我','About']]
return `<header><div class="wrap bar">${link('home','<b class="techLogo">&lt;Shawn<span>/</span>&gt;</b>','logo')}
<nav id="nav" aria-label="${tr('主导航','Primary navigation')}">${navs.map(([id,zh,en])=>link(id,tr(zh,en),page===id||data[page]?.[5]===(id==='projects'?'project':id==='work'?'intern':'--')?'active':'')).join('')}</nav><div class="tools">
<a class="language" href="#/${tr('en','zh')}/${page}${page==='about'&&location.hash.endsWith('/awards')?'/awards':''}">${ic('globe')}${tr('EN','中文')}</a>
<a class="contact" href="mailto:${mail}">${ic('mail')}${tr('联系我','Contact')}</a>
<button class="mob" aria-label="${tr('导航菜单','Menu')}" aria-controls="nav" aria-expanded="false" onclick="this.setAttribute('aria-expanded',$('nav').classList.toggle('open'))">${ic('menu')}</button></div></div></header>`}
function foot(){return `<footer class="wrap"><strong>Shawn · 黄书洋</strong>${resume()}<a href="mailto:${mail}">${mail}</a><a href="https://github.com/Shawn778-Wong" target="_blank" rel="noopener">GitHub</a></footer>`}
function heading(zh,en){return `<div class="heading"><h2>${tr(zh,en)}</h2><small>${tr(en,zh)}</small></div>`}
function actions(){return `<div class="actions">${link('projects',ic('grid')+tr('探索项目','Projects'),'btn')}${link('work',ic('brief')+tr('实习经历','Experience'),'btn alt')}${resume()}</div>`}
function waves(){let lines='';for(let j=0;j<37;j++){let path='';for(let i=0;i<=150;i++){let x=i*6,y=254+Math.sin(i/21+j/18)*98+Math.sin(i/11-j/18)*40+j*4;path+=(i?'L':'M')+x+','+y.toFixed(1)}lines+='<path d="'+path+'"/>'}return '<svg aria-hidden="true" class="waves" viewBox="0 0 900 650" fill="none" stroke="currentColor" stroke-width=".96">'+lines+'</svg>'}
function intro(){return `<section class="dark"><div class="wrap engineer"><div class="copy"><div class="mono">// SOFTWARE & DATA</div><h1>Shawn<span>_</span></h1><h3>${tr('黄书洋 · 软件开发与金融科技','Software development & fintech')}</h3><p>${tr('本科主修投资学，硕士就读于新南威尔士大学信息技术专业。拥有金融研究与软件开发的复合背景，关注数据分析、人工智能与金融科技在实际业务中的应用。','I studied investment as an undergraduate and pursued a master’s in information technology at UNSW Sydney. My work in financial research and software development sparked my interest in how businesses use data analytics, AI and fintech.')}</p>${actions()}</div>
<div class="mesh">${waves()}<div class="portrait"><img fetchpriority="high" src="assets/shawn.webp" alt="Shawn"><small>UNSW &nbsp; / &nbsp; SYDNEY</small></div></div></div></section>`}
function mini(k){if(k==='vision')return '<img class="cardShot" data-shot="boxes" alt="'+nameOf(k)+'">';if(shots[k])return '<img class="cardShot" data-shot="'+shots[k][0]+'" alt="'+nameOf(k)+'">';if(paths[k])return chart(k);return k==='jira'?`<div class="miniJ"><strong><i>◆</i> Road Map Widget</strong>${[76,46,92].map((x,i)=>`<div>Release &nbsp; v2.${3+i} <b>${x}%</b><div><i style="width:${x}%"></i></div></div>`).join('')}</div>`:k==='gf'?`<svg class="miniG" viewBox="0 0 360 222"><g fill="none" stroke="#66aaa0" stroke-width="1.6"><path d="M180 34V75H85V110M180 75H275V110M85 110V157H180V193M275 110V157H180" /><path d="M180 34H332V193H180" stroke-dasharray="5 5"/></g>${[[180,34],[85,110],[275,110],[180,193]].map(([x,y],i)=>`<rect x="${x-43}" y="${y-19}" width="86" height="38" rx="8" fill="${i===0?'#086555':'white'}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" fill="${i===0?'white':'#175b4a'}">${['Investor','A Corp','B Corp','Target'][i]}</text>`).join('')}</svg>`:k==='aid'?'<div class="miniA"><b>Legal Aid<br>for Seniors</b><span>✳</span></div>':'<div class="miniQ"><i></i><i></i><i></i><b>Quantum<br>Australia</b></div>'}
function cards(keys){return `<div class="cards ${keys.length%2===0?'pair':''}">${keys.map(k=>link(k,`<div class="art ${k}">${mini(k)}</div><div class="under"><small>${k==='qa'?tr('量子产业数据检索','Company directory'):k==='gf'?tr('股权穿透分析','Ownership analysis'):data[k][5]==='project'?data[k][2]+' · '+detail[k].time:data[k][2]}</small><h3>${nameOf(k)}</h3><p>${data[k][3]}</p>${page==='home'?'':'<p class="teaser">'+(extra[k]?tr(...extra[k].desc):{jira:tr('协调六人团队交付版本看板，和客户一起确认部署方案。','A six-person team, a change in permissions and a new path to delivery.'),aid:tr('把投诉信拆成几个简单的问题，让长者能边填边检查。','Helping older adults draft and check a complaint, one question at a time.'),gf:tr('整理 6 家上市公司的财务数据，用交互图解释多层持股是怎样计算的。','Financial data for six listed companies and an interactive ownership example.'),qa:tr('核对 200 多条合作方记录，为产业研究搭建可检索的企业目录。','Reconciling over 200 records and prototyping a searchable company directory.')}[k])+'</p>'}</div>`,'case')).join('')}</div>`}
function home(){return intro()+`<section class="wrap picks">${heading('精选案例','Selected Work')}${cards(['jira','gf','qa'])}</section><section class="wrap moreHome"><div><h2>${tr('试算一条持股路径','Trace a shareholding')}</h2><p>${tr('甲直接持有丙的 5%，又通过乙间接持股。改变甲对乙的持股比例，看看总比例如何变化。','A holds 5% of C directly and also has a stake through B. Change A’s stake in B to see the total move.')}</p>${link('lab',tr('进入交互实验室','Open interactive lab')+ic('next'),'more')}</div>${equity()}</section>`}
function detailPage(k){
let d=detail[k],p=data[k][5]==='project',r=({jira:'gf',gf:'qa',qa:'sq',sq:'wine',wine:'vision',vision:'pest',pest:'sim',sim:'aid',aid:'cathode',cathode:'ceramic',ceramic:'jira'})[k]
let photos=d.photos?.map(([f,z,e])=>`<figure><button onclick="zoom(this)"><img src="assets/${f}" alt="${tr(z,e)}"></button><figcaption>${tr(z,e)}</figcaption></figure>`).join('')
return `<article class="wrap">
${link(p?'projects':'work',ic('back')+ (p?tr('全部项目','All projects'):tr('实习经历','Experience')),'crumb')}
<div class="topcase">
<div class="bio"><div class="over">${({pest:'UNSW / COMPUTER VISION',sim:'UNSW / PERFORMANCE ANALYSIS',cathode:'DONGGUAN / ENTREPRENEURSHIP',ceramic:'DONGGUAN / ENTREPRENEURSHIP',jira:'UNSW / CAPSTONE PROJECT',aid:'UNSW / INTERACTION DESIGN',wine:'UNSW / MACHINE LEARNING',vision:'UNSW / COMPUTER VISION',gf:'FINTECH / INTERNSHIP',qa:'INDUSTRY DATA / INTERNSHIP',sq:'INVESTMENT RESEARCH / INTERNSHIP'})[k]}</div>
<h1>${tr(...d.title)}</h1><p>${tr(...d.desc)}</p>
<dl>${[[tr('我的角色','Role'),tr(...d.role)],[p?tr('项目背景','Context'):tr('工作地点','Location'),tr(...d.where)],[tr('年份','Year'),d.time]].map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl>
<div class="tags">${data[k][3].split(' · ').map(x=>'<span>'+x+'</span>').join('')}</div></div>
<div class="stage ${k}Stage">${shots[k]?picture(shots[k][0],tr(...shots[k].slice(1)),'heroShot'):visual(k)}<div class="note">${shots[k]?tr(...shots[k].slice(1)):visualNote(k)}</div></div></div>
<div class="stats">${d.stats.map(([n,v])=>`<div><b>${n}</b><span>${tr(...v)}</span></div>`).join('')}</div>
<section class="story"><div><div class="over">${tr(...d.label)}</div><h2>${tr(...d.story)}</h2>${d.body.map(x=>'<p>'+tr(...x)+'</p>').join('')}</div>
${photos?`<div class="photos ${d.photos.length===1?'solo':''}">${photos}</div>`:k==='gf'?`<div class="formulaCard"><small>${tr('持股路径示例','Example paths')}</small><h3>${tr('甲公司持有丙公司多少股份？','What share of C does A own?')}</h3><p>${tr('甲 → 丙','A → C')} <b>5%</b></p><p>${tr('甲 → 乙 → 丙','A → B → C')} <b id="indirect">60% × 40% = 24%</b></p><p>${tr('合计','Total')}<b id="total">29%</b></p></div>`:k==='cathode'?'<figure>'+proofImage('cathodeAward',tr('锂工正极国赛金奖证书','National gold award certificate'),'storyShot')+'<figcaption>'+tr('第八届中国国际“互联网+”大学生创新创业大赛 · 国赛金奖。其他人员姓名及证书编号已遮挡。','National gold at the 8th China International College Students’ Internet+ Competition. Other names and the certificate number are masked.')+'</figcaption></figure>':shots[k]?picture(({pest:'radar',sim:'arrival',ceramic:'institute',sq:'markets'})[k],tr(...d.story),'storyShot'):paths[k]?evidence(k):`<div class="art aid">${mini('aid')}</div>`}</section>
${spread(k)}${projectAwards(k)}<section class="notes"><h2>${tr(...d.tech)}</h2>${d.notes.map(([a,b,c,e],i)=>`<details ${i?'':'open'}><summary>${tr(a,b)}${ic('plus')}</summary><p>${tr(c,e)}</p></details>`).join('')}</section>
${link(r,`<small>${tr('接着看','Up next')}</small> <b>${nameOf(r)}</b>${ic('next')}`,'more')}</article><dialog id="viewer" aria-label="Preview" onclick="this.close()"><img alt="Preview"><button aria-label="Close">${ic('close')}</button></dialog>`}

function inner(){
 if(Object.hasOwn(detail,page))return detailPage(page)
 if(page==='about')return profile()
 if(page==='lab')return laboratory()
 return '<section class="wrap list">'+(page==='projects'?heading('工程与设计','Projects')+cards(['jira','vision','pest','wine','sim','aid'])+'<section class="venture">'+heading('创新创业','Entrepreneurship')+cards(['cathode','ceramic'])+'</section>':heading('实习经历','Experience')+cards(['gf','qa','sq']))+'</section>'
}
function backToTopButton(){
 const label=tr('返回顶部','Back to top')
 return '<button type="button" id="backToTop" aria-label="'+label+'" title="'+label+'" hidden>'+ic('up')+'</button>'
}
function syncTopButton(){
 const button=$('#backToTop')
 const threshold=Math.min(200,(document.documentElement.scrollHeight-innerHeight)/2)
 button.hidden=scrollY<=Math.max(0,threshold)
}
function returnToTop(){
 $('header .logo').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
addEventListener('scroll',syncTopButton,{passive:true})
addEventListener('resize',syncTopButton)
function render(){
 const [,locale,key]=location.hash.split('/')
 lang=locale==='en'?'en':'zh'
 const names={home:['软件开发与金融科技','Software development & fintech'],projects:['项目','Projects'],work:['实习','Experience'],lab:['实验室','Lab'],about:['关于我','About']}
 page=Object.hasOwn(names,key)||Object.hasOwn(detail,key)?key:'home'
 document.documentElement.lang=tr('zh-CN','en')
 document.title=(Object.hasOwn(names,page)?tr(...names[page]):nameOf(page))+' · Shawn 黄书洋'
 galleries=[]
 $('#app').innerHTML=nav()+'<main id="main" tabindex="-1">'+(page==='home'?home():inner())+'</main>'+foot()+backToTopButton()
 $('#backToTop').addEventListener('click',returnToTop)
 if(typeof resources !== 'undefined') for(const el of document.querySelectorAll('img[src],a[download]')){
  const attr=el.tagName==='IMG'?'src':'href',key=el.getAttribute(attr)
  if(resources[key]){el.setAttribute(attr,resources[key]);if(attr==='href')el.download=key.split('/').pop()}
 }
 mountPictures()
 if(page==='sq')chooseMarket($('.exhibit button'),0)
 if(page==='gf')startFinance()
 if(page==='lab')showReleases()
 $('#main').focus({preventScroll:true})
 if(page==='about'&&location.hash.endsWith('/awards'))$('#awards').scrollIntoView()
 else window.scrollTo(0,0)
 syncTopButton()
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav.open')){$('.mob').click();$('.mob').focus()}
})
addEventListener('click',e=>{
 if($('nav.open')&&!e.target.closest('header'))$('.mob').click()
 if(e.target.closest('a')?.hash===location.hash&&location.hash&&(e.target.closest('nav')||location.hash.endsWith('/awards')))render()
})
addEventListener('hashchange',render)
render()
