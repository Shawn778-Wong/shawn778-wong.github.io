const shots={
 pest:['pest','验证集预测结果','Validation predictions'],
 sim:['sim','12 台服务器的分配实验','Allocation of 12 servers'],
 cathode:['gold','2022 年 · 锂工正极国赛团队','2022 · National finals team'],
 ceramic:['meet','2022 年创客广东 · 东莞','Maker Guangdong 2022 · Dongguan'],
 sq:['paper','雅生活市盈率 · 手写批注','A-Living valuation notes']
}
Object.assign(extra,{
 pest:{title:['农业害虫检测','Agricultural pest detection'],role:['数据预处理与训练方案讲解','Data preparation and training presentation'],where:['新南威尔士大学','UNSW Sydney'],time:'2025',
 desc:['花瓣、叶片和枝条容易干扰昆虫定位。我们在同一批验证图像上比较三代 YOLO，检查漏检和分类错误。','We compared three YOLO models on insect images, looking for missed detections and misclassifications against cluttered backgrounds.'],
 stats:[['3',['检测模型','Detectors']],['77.60%',['最佳 mAP@0.5','Best mAP@0.5']],['+6.38 pp',['相对 v5 的差值','Gain over v5']]],
 label:['小组答辩','Team presentation'],story:['训练前，先检查标注','Checking labels before training'],
 body:[['我在答辩中负责解释标注清理、类别重采样和模型训练设置。极小的标注框很难提供稳定的训练信号。按项目设定的尺寸和面积阈值筛选后，团队剔除了约 3.8% 的标注。','I presented our label cleaning, class resampling and training setup. We removed about 3.8% of annotations using size and area thresholds to filter out very small boxes.'],['样本最多的类别原本约为最少类别的 2.32 倍。对少数类进行重采样后，比例缩小到 1.43 倍。','Resampling underrepresented classes reduced the ratio between the largest and smallest classes from 2.32 to 1.43.']],
 tech:['如何读检测结果','Reading the results'],notes:[['精确率与召回率','Precision and recall','精确率衡量预测目标中有多少是正确的。召回率衡量标注目标中有多少被找到。','Precision measures how many predictions were correct. Recall measures how many annotated objects were found.'],['定位要求','Localisation','mAP@0.5:0.95 综合多个重叠阈值，能更严格地检查目标框的位置。','Averaging across overlap thresholds from 0.5 to 0.95 places greater emphasis on precise bounding boxes.']]},
 sim:{title:['计算集群调度仿真','Compute cluster simulation'],role:['离散事件仿真与统计分析','Simulation and statistical analysis'],where:['新南威尔士大学','UNSW Sydney'],time:'2026',
 desc:['12 台服务器怎样分给两条队列，能让任务更快完成？我模拟不同分配方案，用加权平均响应时间比较结果。','How should 12 servers be split between two queues? I simulated different allocations and compared weighted mean response times.'],
 stats:[['12',['服务器','Servers']],['6 + 6',['本次最优分配','Best tested split']],['1.0044',['加权平均响应时间','Weighted mean response time']]],
 label:['仿真设计','Design'],story:['超时的任务去哪儿？','Where do timed-out jobs go?'],
 body:[['我基于课程示例加入双队列调度逻辑。第一组服务器只在规定时限内执行任务，未完成的任务会转入第二组，和原本分配到那里的任务一起排队。','I extended the course simulator with two queues. Jobs that exceeded the first group’s time limit joined the second queue alongside jobs routed there directly.'],['给第一组增加服务器可以缩短它的队列，却也可能让第二组积压。我逐一改变分配比例，记录任务从到达到完成的时间。','Adding capacity to the first group can leave the second queue short of servers. I varied the split and measured the time from arrival to completion.']],
 tech:['怎样核对结果','Checking the result'],notes:[['输入校验','Input checks','将随机生成的样本分布与理论分布比较，再用指定输入检查任务流转。','I compared generated samples with theoretical distributions and checked routing against fixed input traces.'],['配对检验','Paired comparison','在报告设定的负载下，7 + 5 与 6 + 6 的响应时间均值之差为 0.0008，差值的 95% 置信区间为 [0.0007, 0.0009]。','Under the tested workload, the paired difference between the 7 + 5 and 6 + 6 splits was 0.0008, with a 95% confidence interval of [0.0007, 0.0009].']]},
 cathode:{title:['锂工正极','Ligong Cathode'],role:['市场调研、定价与盈利分析','Market research, pricing and profitability'],where:['东莞理工学院','Dongguan University of Technology'],time:'2022',
 desc:['团队研发低能耗磷酸铁锂生产工艺。我负责分析电池厂的采购需求、产品定价和盈利空间，参与项目国赛答辩准备。','Our team developed a lower-energy process for making lithium iron phosphate (LFP). I analysed battery manufacturers’ purchasing needs, pricing and profitability for our national competition pitch.'],
 stats:[['Gold',['“互联网+”国赛金奖','National Internet+ award']],['2',['动力与储能市场','Target markets']],['5',['财务预测年数','Forecast years']]],
 label:['市场与定价','Market and pricing'],story:['节省的生产成本，能让报价低多少？','How much room did lower costs leave for a price cut?'],
 body:[['我把动力电池和储能电池分开研究。两类产品对材料性能和价格有不同要求，用同一个报价，很难看清各自的利润空间。','I examined batteries for electric vehicles and stationary storage separately. Different performance and price requirements meant a single quote could obscure the margin for each product.'],['我先把原料、加工、人工、水电和设备费用拆开，再用成本加成法估算基准价。把这个价格与同类产品的报价放在一起，就能讨论给客户让利之后，还能保留多少利润。','I broke down materials, processing, labour, utilities and equipment costs, then estimated a cost-plus price. Comparing it with competing quotes showed how much of the savings we could pass on to customers while retaining a margin.']],
 tech:['商业方案中的取舍','Commercial decisions'],notes:[['客户选择','Customer segments','先区分动力与储能客户的应用要求，再比较同等性能下的采购价格。','I separated EV and storage requirements before comparing prices for equivalent performance.'],['竞争风险','Competitive risk','我在营销方案中梳理了竞争对手降价和需求变化的风险，并提出定期跟踪市场价格、调整产品定位。','My marketing plan covered competitor price cuts and shifts in demand. I proposed regularly reviewing market prices and adjusting product positioning.']]},
 ceramic:{title:['瓷恒科技','Ciheng Technology'],role:['财务管理与项目答辩','Financial planning and pitching'],where:['东莞理工学院','Dongguan University of Technology'],time:'2022',
 desc:['我们探索用光固化 3D 打印制作氧化锆齿科产品。我负责财务部分，把材料用量、试制成本和客户需求写进商业计划。','We explored 3D printing zirconia ceramics for dental applications. I worked on the financial plan, connecting material use and production costs to customer demand.'],
 stats:[['3D',['光固化打印','Photopolymer printing']],['Silver',['互联网+ 省赛银奖','Provincial silver · Internet+']],['Bronze',['挑战杯省赛铜奖','Provincial bronze · Challenge Cup']]],
 label:['商业计划','Business plan'],story:['一公斤膏料能做多少颗牙冠？','How many crowns per kilogram?'],
 body:[['实验室关心的是膏料能否稳定打印出目标形状。做财务测算时，我还要考虑每次打印的耗材、合格率和交付数量。这些参数会改变每件成品分摊的材料成本。','The lab tested how reliably the paste held its shape during printing. For the financial plan, I considered material consumption, yield and delivery volumes to understand the cost per finished part.'],['项目资料里区分了寄送试品、客户试用和意向订单。我在答辩中区分需求预测与销售收入，避免把意向订单计入已实现收入。','I distinguished samples, customer trials and expressions of interest in the pitch, explaining what each could tell us about demand and sales.']],
 tech:['从试制到市场','From prototype to market'],notes:[['应用场景','Applications','商业计划书将贴面、全瓷冠和种植体列为齿科应用方向，重点讨论材料供应。','The business plan considered veneers, crowns and implants as applications for a dental materials supplier.'],['团队与分工','My role','团队与东莞理工学院科技创新研究院合作。我参与市场调研、商业计划和财务答辩。','Our team worked with the university’s Institute of Science and Technology Innovation. I contributed to market research, financial planning and the pitch.']]}
})
for(const [id,origin,tags] of [['pest','UNSW','YOLOv5 · YOLOv7 · YOLOv10'],['sim','UNSW','Python · Simulation · Statistics'],['cathode','Dongguan','LFP · Pricing · Financial Modelling'],['ceramic','Dongguan','3D Printing · Financial Planning']]){
 detail[id]=extra[id];data[id]=[...detail[id].title,origin,tags,detail[id].time,'project']
}
const asset=n=>typeof resources!=='undefined'&&resources['assets/'+n+'.webp']||'assets/'+n+'.webp'
function picture(n,title,cls=''){
 return '<button class="fullpic '+cls+'" onclick="zoom(this)" aria-label="'+tr('放大图片','Enlarge')+' · '+title+'"><img data-shot="'+n+'" alt="'+title+'"><span>'+ic('plus')+'</span></button>'
}
function mountPictures(root=document){root.querySelectorAll('img[data-shot]').forEach(im=>{im.src=asset(im.dataset.shot)})}
function panelTitle(title,en){return '<h2>'+tr(title,en)+'</h2>'}
function panelRow(head,rows){return '<div class="matrix" tabindex="0"><table><thead><tr>'+head.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function switcher(opts,attr){return '<div class="switchers">'+opts.map((a,i)=>'<button type="button" onclick="'+attr+'(this,'+i+')" aria-pressed="'+(i===0)+'">'+tr(...a)+'</button>').join('')+'</div>'}
function selected(btn){for(let b of btn.parentElement.children)b.setAttribute('aria-pressed',b===btn)}
function frameOf([n,z,e,c,d]){return picture(n,tr(z,e))+'<figcaption>'+tr(c,d)+'</figcaption>'}
let galleries=[]
function gallery(list){
 const num=galleries.push(list)-1
 return '<div class="gallery" data-group="'+num+'">'+switcher(list.map(r=>r.slice(1,3)),'pickShot')+'<figure aria-live="polite">'+frameOf(list[0])+'</figure></div>'
}
function pickShot(btn,i){selected(btn);const g=btn.closest('.gallery'),f=g.querySelector('figure');f.innerHTML=frameOf(galleries[g.dataset.group][i]);mountPictures(f)}
function spread(k){
 let content='',title=panelTitle
 switch(k){
 case 'jira':content=title('从版本看板回到项目和工单','From the dashboard to the work items')+gallery([
 ['jira','版本看板','Dashboard','逾期版本排在前面。每一行都列出到期日期、已完成事项数和进度。','Overdue releases come first. Each row shows a due date, completed issue count and progress.'],
 ['project','打开项目 · KAN','Project · KAN','点击项目名进入 Jira 工作项列表，查看工单编号、优先级与状态。','The project link opens the native Jira issue list, including priority and status.'],
 ['release','打开版本 · democ','Release · democ','点击版本名可以查看对应的起止日期和相关工作。','The release link opens scheduled dates and related work in Jira.'],
 ['loading','加载中','Loading','等待 Jira 返回数据时，保留组件位置并显示加载提示。','A loading message keeps the widget visible while Jira responds.'],['empty','无待发布版本','Empty state','没有符合时间窗口的版本时，组件显示空状态。','The widget reports when no releases match the time window.'],
 ['testing','测试记录','Test record','课程交付记录包含 32 项测试，覆盖功能、系统行为和大规模模拟数据。','Our submission records 32 functional, system and scale tests.']
 ])+'<div class="xref">'+link('lab',tr('试用模拟看板','Try the release filter')+ic('next'),'more')+'<a href="https://github.com/unsw-cse-comp99-3900/capstone-project-9900-h11c-almond" target="_blank" rel="noopener noreferrer">GitHub ↗　'+tr('课程私有仓库，需权限','Private course repository')+'</a></div>';break
 case 'gf':content=title('实习工位','At my desk')+gallery([['desk','工位','Workspace','广发证券实习期间的工作环境。客户信息和附件已局部遮挡。','My workstation at GF Securities. Client details and attachments are redacted.'],['meeting','培训现场','Training','内部培训现场。课程内容与人员信息已局部遮挡。','A training session with identifying details and course material masked.']])+financePanel();break
 case 'sq':content=marketPanel();break
 case 'wine':content=title('从特征排名到预测误差','From feature rankings to prediction error')+gallery([['agop','分裂方向与误差','Splits and RMSE','图 3。左图比较分裂方向，中图显示残差分布，右图比较三组测试误差。','Figure 3. Split directions, residual distribution and test error.'],['importance','四种特征排序','Feature rankings','图 1。AGOP 对角线得分中，挥发性酸度排在首位。其余三种方法将密度排在首位。','Figure 1. The AGOP diagonal ranks volatile acidity first. The other three methods rank density first.']])+panelRow([tr('实验配置','Configuration'),'RMSE ↓'],[['xRFM · '+tr('完整树','Full tree'),'0.6165'],[tr('标准 AGOP 分裂','Standard AGOP split'),'0.5877'],[tr('残差加权 AGOP 分裂','Residual-weighted AGOP split'),'0.5790']]);break
 case 'vision':content=title('定位误差如何影响字符识别','How localisation affects recognition')+gallery([['boxes','车牌定位','Detection','绿色为人工标注，红色为预测框。左上图中，模型漏掉车牌右侧，交并比只有 0.44。','Green shows manual boxes and red shows predictions. The first box misses the right end of the plate, with an IoU of 0.44.'],['ocr','字符识别','OCR samples','对照人工真值与不同方法识别出的字符串，检查哪些字符被漏读或误读。','Compare the labels with model outputs to find missing or incorrect characters.'],['latency','准确率与耗时','Accuracy and latency','答辩第 9 页。左图为字符准确率，右图为每张图片的处理时间。','Slide 9 compares character accuracy and processing time per image.']])+panelRow([tr('端到端指标','End-to-end metric'),'EasyOCR','DCP + EasyOCR'],[[tr('字符准确率','Character accuracy'),'51.2%','57.0%'],[tr('字符串相似度','String similarity'),'0.538','0.594'],[tr('整牌完全匹配率','Exact plate match'),'2.0%','2.0%']]);break
 case 'pest':content=title('在同一批图片上核对检测框','Compare boxes on the same images')+gallery([['labels','人工标注','Labels','验证集第一个批次，人工框标记虫体的位置和类别。','The first validation batch with labelled insects.'],['pest','YOLOv10 预测','YOLOv10 predictions','同一批图像上的预测框，数字表示置信度。','Predictions for the same batch, with confidence scores.'],['radar','模型对比','Model comparison','小组报告图 6。YOLOv10 在五项指标上均取得最高得分。','Figure 6. YOLOv10 led across all five metrics in this comparison.']])+panelRow([tr('模型','Model'),tr('精确率','Precision'),tr('召回率','Recall'),'mAP@0.5','mAP@0.5:0.95'],[['YOLOv5','77.65%','68.44%','71.22%','38.93%'],['YOLOv7','74.62%','67.71%','71.01%','40.78%'],['YOLOv10','82.98%','73.14%','77.60%','46.81%']]);break
 case 'sim':content=title('怎样找到响应时间最低的分配方案','Finding the lowest response time')+gallery([['sim','分配方案','Allocation','横轴为分给第一组的服务器数量。6 + 6 的平均值最低，95% 置信区间为 [1.0037, 1.0052]。','The horizontal axis shows servers assigned to group 0. The 6 + 6 split has the lowest mean, with a 95% confidence interval of [1.0037, 1.0052].'],['duration','仿真时长','Run length','延长仿真时间，检查平均响应时间是否趋于稳定。','Increasing the run length shows the mean response time settling.'],['arrival','到达间隔','Arrival intervals','将到达间隔的随机样本与设定分布对照，检查输入生成器。','Comparing the sampled arrival intervals with the specified distribution checks the input generator.']]);break
 case 'cathode':content=title('2022 年参赛方案中的五年预测','Five-year forecast from the 2022 competition entry')+'<p>'+tr('当时的模型预计营业利润在第二年转正，从 2023 年的 −214 万元升至 2024 年的 79 万元。以下数据来自答辩材料中的预测表，实际经营结果未在此展示。','The model projected an operating loss of CNY 2.14 million in 2023 and an operating profit of CNY 790,000 in 2024. These figures are projections from the competition entry. Actual results are outside this analysis.')+'</p>'+switcher(cathodeMetrics,'pickForecast')+'<div class="projection" aria-live="polite">'+forecastView(0)+'</div>';break
 case 'ceramic':content=title('从氧化锆粉体到打印膏料','From zirconia powder to printable paste')+gallery([['paste','试制记录','Lab process','商业计划书中的制备照片。膏料的均匀度和稳定性影响后续打印。','Preparation photos from our business plan. Consistency and stability matter during printing.'],['cover','商业计划书','Business plan','瓷恒科技商业计划书封面，展示齿科用氧化锆膏料的产品方案。','Original Ciheng business plan cover showing the dental paste concept.'],['institute','研究院合照','Institute visit','团队在东莞理工科技创新研究院。','Our team at the Institute of Science and Technology Innovation in Dongguan.']])+title('在研究院试戴冬奥雪车头盔','Trying on a Winter Olympics bobsleigh helmet')+'<p>'+tr('在研究院，我试戴了团队研制的雪车头盔。这款头盔用于中国国家队的北京冬奥会训练和比赛。外壳采用碳纤维，内部缓冲层采用 3D 打印的点阵结构。','At the institute, I tried on a bobsleigh helmet developed for the Chinese national team and used in training and competition for the Beijing Winter Olympics. It combines a carbon-fibre shell with a 3D-printed lattice liner.')+'</p><div class="helm">'+[['tryon','现场试戴','Trying on the helmet'],['helmet','点阵缓冲层','Lattice liners'],['printer','打印设备与头盔','Lab equipment and helmets']].map(([n,z,e])=>'<figure>'+picture(n,tr(z,e))+'<figcaption>'+tr(z,e)+'</figcaption></figure>').join('')+'</div><a class="cite" href="https://dgut.edu.cn/info/1023/11294.htm" target="_blank" rel="noopener noreferrer">'+tr('东莞理工学院 · 雪车头盔项目报道','DGUT · Bobsleigh helmet research')+' ↗</a>　<a class="cite" href="https://www.ourchinastory.com/cn/amp/10073" target="_blank" rel="noopener noreferrer">'+tr('国家队训练与比赛应用','National team use')+' ↗</a>';break
 }
 return content?'<section class="exhibit">'+content+'</section>':''
}


const cathodeMetrics=[['营业收入','Revenue'],['营业成本','Cost of sales'],['营业利润','Operating profit']]
const cathodeValues=[[2992,5493,8143,13963,19057],[2741,4758,6807,11135,13900],[-214,79,432,1510,3343]]
function forecastView(index){
 const vals=cathodeValues[index],lo=Math.min(0,...vals),hi=Math.max(...vals)
 const x=v=>100*(v-lo)/(hi-lo)
 return '<div class="axis"><b>'+tr(...cathodeMetrics[index])+'</b><span>'+tr('预测值 · 万元','Forecast · CNY 10,000')+'</span></div>'+vals.map((v,i)=>'<div class="projectionLine"><span>'+(2023+i)+'</span><div><i style="left:'+x(0)+'%"></i><b style="left:'+x(Math.min(v,0))+'%;width:'+Math.abs(x(v)-x(0))+'%" class="'+(v<0?'loss':'')+'"></b></div><strong>'+v.toLocaleString('en-US')+'</strong></div>').join('')+'<figcaption>'+tr('来源为主赛道与产业赛道财务答辩稿中的 Excel 表。切换指标后，横轴按该组数据调整。','Figures come from the spreadsheets in both pitch decks. Each metric uses its own scale.')+'</figcaption>'
}
function pickForecast(btn,i){selected(btn);$('.projection').innerHTML=forecastView(i)}
