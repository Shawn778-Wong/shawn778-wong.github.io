const data={
 jira:['Jira 版本追踪组件','Jira Road Map Widget','UNSW','Forge · React · TypeScript','2026','project'],
 aid:['适老化法律援助平台','Legal Aid for Seniors','UNSW','Figma · JavaScript · UX','2025','project'],
 gf:['广发证券','GF Securities','GF Securities','Python · Pandas · DFS','2026','intern'],
 qa:['Quantum Australia','Quantum Australia','量子产业数据检索','Streamlit · SQLite · Pandas','2025–2026','intern']
}
const detail={
 jira:{
 title:['Jira 版本追踪组件','Jira Road Map Widget'],
 desc:['哪些版本已经逾期？未来 30 天还有哪些要发布？我们把分散在各个项目里的信息，整理到同一个 Jira 看板上。','Which releases are overdue, and what ships in the next 30 days? Our team put the answers on a single Jira dashboard.'],
 role:['Scrum Master','Scrum Master'],where:['UNSW · 六人团队','UNSW · Team of six'],time:'2026',
 stats:[['6',['项目组成员','Team members']],['32/32',['测试用例通过','Test cases passed']],['26/26',['服务层断言通过','Service assertions passed']]],
 label:['项目现场','In the room'],story:['为什么改用专用 Jira 看板','Changing our deployment plan'],
 body:[['最初，我们希望用户从 Atlassian Home 直接打开组件。联调时，站点权限限制了这个入口。作为 Scrum Master，我和客户重新梳理了最重要的使用场景。用户首先需要在一个地方看到哪些版本可能延误，并能回到原项目。','We initially planned an Atlassian Home entry point, but site permissions limited where we could deploy. As Scrum Master, I revisited the main task with the client. Users needed to spot late releases and open the source project.'],['我和客户确认改用专用 Jira 看板，把逾期版本、未来 30 天的发布计划和进度计算列为验收重点。团队也做好了项目和版本链接。最终演示前，客户确认这条路径满足核心需求。','I agreed on a dedicated Jira dashboard with the client. We prioritised overdue and upcoming releases, progress calculations and links to native Jira pages. Before the final demo, the client confirmed the dashboard met the core requirements.']],
 photos:[['demo.webp','Demo A · 课堂演示','Demo A · In class'],['team.webp','六人项目组','Our project team']],
 tech:['我们如何验证结果','How we tested it'],
 notes:[['发布窗口','Release window','按日期升序展示逾期和未来 30 天内的版本。不显示未设置发布日期的版本。','We sorted overdue and upcoming releases by date and excluded entries without release dates.'],['进度边界','Edge cases','完成率按已完成事项数除以总事项数计算。没有事项时显示 0%，避免误判为全部完成。','We divided completed issues by all issues and displayed 0% for releases with no issues.'],['规模测试','Scale checks','团队用 50、100、200 个模拟版本测试，每个版本最多 1,000 个事项。未进行生产环境压测。','We tested 50, 100 and 200 synthetic releases with up to 1,000 issues each. Production load testing was outside the scope.']]
 },
 gf:{title:['广发证券','GF Securities'],desc:['我用 Python 整理上市公司的财务与估值数据，并开发股权穿透工具，沿多层股东关系计算直接和间接持股比例。','As a development intern in Shenzhen, I worked with public financial reports and built a Python tool to trace ownership through layers of shareholders.'],role:['数字化开发实习生','Development intern'],where:['深圳 · 中国','Shenzhen · China'],time:'2026',
 stats:[['6',['家上市公司','Listed companies']],['4',['份研究简报','Research briefs supported']],['2',['项开发任务','Workstreams']]],
 label:['业务问题','The problem'],story:['同一个股东，可能经过多条路径','One investor, several paths'],
 body:[['只查看直接股东，会漏掉通过中间公司形成的间接持股。核对时还需要知道每一个数值从哪条路径算出，尤其是多家企业相互持股时。','A direct shareholder list can miss indirect holdings. Reviewers also need to know how each figure was derived, especially when companies own shares in one another.'],['我用邻接表记录企业之间的关系，通过深度优先搜索逐层展开。当前路径上再次遇到同一家企业就停止该分支并提示复核，其他独立路径仍然保留。','I stored the relationships in an adjacency list and traced them using depth-first search. If a company recurred on the current path, I flagged that branch for review while keeping independent paths intact.']],
 tech:['从财务报表到研究简报','From financial statements to research briefs'],notes:[['统一字段','Map fields','将各公司不同的报表字段映射到统一指标，按公司、报告期和指标组织数据。','I mapped different labels to common metrics and organised data by company and reporting period.'],['核验记录','Validate records','比较同一公司、同一报告期的重复行，区分缺失数据和真实的零值。','I checked duplicate rows for the same company and period, keeping missing entries distinct from zero.'],['交付结果','Deliver results','将财务与估值数据批量导出至 Excel，为 4 份简报准备可核对的明细。','I exported financial and valuation data to Excel for four research briefs.']]},
 qa:{title:['Quantum Australia','Quantum Australia'],desc:['同一家机构，在不同表格里可能有不同的写法。在悉尼实习期间，我整理量子产业数据，搭建了一个能按地区和技术方向查询企业的原型。','During my internship in Sydney, I reconciled inconsistent records and built a prototype for exploring quantum companies by region and technology.'],role:['数据分析实习生','Data analysis intern'],where:['悉尼 · 澳大利亚','Sydney · Australia'],time:'2025 – 2026',
 stats:[['200+',['合作方记录','Partner records']],['≈10',['仪表盘指标','Dashboard metrics']],['10+',['重点跟踪企业','Companies tracked']]],
 label:['实习手记','Field notes'],story:['先把同一家机构认出来','Recognising the same organisation'],body:[['把 Salesforce 导出表和 Excel 名单放在一起时，最麻烦的是名称、地区和技术分类的写法不一致。直接按原始字段统计，可能把一家公司分到两个组里。','Salesforce exports and Excel lists used inconsistent names, locations and technology labels. Grouping by the original fields could count the same company twice.'],['我用 Pandas 统一字段和格式，核对重复项，再把企业资料、融资记录和技术分类放到关联表中，让筛选结果能回到具体企业。','I used Pandas to standardise fields and check duplicates, then linked company profiles to funding and technology records so each result led back to a company.']],
 photos:[['dinner.webp','澳洲实习期间的团队聚餐','Team dinner in Australia']],
 tech:['查询原型如何工作','Inside the prototype'],notes:[['整理','Prepare','统一机构类型、地区和技术方向，更新产业仪表盘。','I standardised organisation types, regions and technologies for dashboard updates.'],['查询','Search','通过 Streamlit 连接 SQLite，结合关键词和筛选条件定位企业。','Streamlit connected to SQLite for keyword searches and filters.'],['比较','Compare','导出筛选结果，方便研究人员横向比较重点企业。','Filtered exports let researchers compare selected companies.']]},
 aid:{title:['适老化法律援助平台','Legal Aid for Seniors'],desc:['从了解消费权益到写出一封投诉信，我们为视力受限的长者设计了更容易阅读和操作的双语界面。','We designed a bilingual interface for older adults with low vision to explore consumer rights and draft a complaint.'],role:['交互设计与前端原型','Interaction design and prototyping'],where:['新南威尔士大学','UNSW Sydney'],time:'2025',
 stats:[['中 / EN',['双语界面','Languages']],['2',['明暗模式','Colour modes']],['PDF',['投诉信预览','Letter preview']]],
 label:['设计思路','Design process'],story:['从一张空白纸开始有多难？','Starting with a blank page'],body:[['一封投诉信要写清发生了什么、什么时候发生、希望怎样解决。直接让用户写一段长文，很容易漏掉其中一项。','A complaint needs a description, a date and a requested outcome. A blank text area makes it easy to miss details.'],['我把投诉信生成过程拆成几个短问题，让使用者先填事实，再检查预览。用 Figma 推敲布局后，通过网页原型验证填写和预览之间的衔接。','I broke the letter into short questions and let users review the draft. I worked through the layout in Figma and the transition to preview in a web prototype.']],
 tech:['设计中的三个取舍','Three design decisions'],notes:[['可读性','Readability','保留大字和深色模式入口，方便用户自行选择。','Make large type and dark mode easy to find.'],['语言','Language','提供中文和英文界面，降低填写门槛。','Offer Chinese and English interfaces.'],['可复核','Review','在生成信件后预览内容，方便回看和修改。','Show a preview so users can check and edit the letter.']]}
}
const extra={
 wine:{
 title:['xRFM 表格学习','Interpretable tabular learning'],
 desc:['在白葡萄酒质量预测中，更关注模型预测偏差较大的样本，能否降低误差？我们把这项实验放在五个表格数据集的模型对比中考察。','Can a model predict wine quality more accurately if it pays extra attention to its largest errors? We explored this question alongside a benchmark on five tabular datasets.'],
 role:['模型对比与实验分析','Model evaluation and analysis'],where:['新南威尔士大学','UNSW Sydney'],time:'2026',stats:[['5',['数据集','Datasets']],['0.5790',['Wine 测试 RMSE','Wine test RMSE']],['−1.48%',['本次相对变化','Relative change']]],
 label:['实验设计','Experimental design'],story:['两种 AGOP 配置的预测误差相差多少？','How did the two AGOP configurations compare?'],
 body:[['我们比较了 xRFM、XGBoost 和线性或逻辑回归，分别用分类与回归指标衡量效果。我参与模型评估，重点比较特征重要性和误差变化。','We compared xRFM and XGBoost with linear or logistic regression. I worked on evaluating the models, looking at feature importance and changes in prediction error.'],['在同一份白葡萄酒测试集上，标准 AGOP 的均方根误差为 0.5877，残差加权配置为 0.5790，后者低了 1.48%。这两组配置在样本权重和矩阵结构上都有差异。','On the same white wine test set, standard AGOP recorded an RMSE of 0.5877. The residual-weighted configuration scored 0.5790, a 1.48% reduction. The two configurations differed in both sample weighting and matrix structure. The two runs also differed in matrix structure, so we could not attribute the full 0.0087 difference to weighting.']],
 tech:['如何理解这组结果','Reading the results'],notes:[['数据范围','Coverage','五个数据集分别是 Bank、Adult、Bike、Student Math 和 White Wine。不同任务的原始分数不能直接横向比较。','The five datasets were Bank, Adult, Bike, Student Math and White Wine. Their raw scores cover different tasks and are not directly comparable.'],['评估指标','Evaluation metrics','分类实验记录准确率和 AUC，回归实验使用 RMSE。后者越小，预测值与真实值的偏差越小。','We used accuracy and AUC for classification and RMSE for regression. Lower RMSE indicates smaller prediction errors.'],['分裂方向','Split directions','两种配置的主分裂方向几乎垂直，余弦相似度为 0.0404。它们对样本的划分方式差异明显。','The two principal split directions were nearly perpendicular, with a cosine similarity of 0.0404.']]
 },
 vision:{
 title:['雾天车牌检测与识别','Reading plates through haze'],
 desc:['一张照片中，先找到车牌，再读出字符。我们分别检查这两个环节，比较去雾处理对最终识别结果的影响。','We separated plate detection from character recognition to measure how much dehazing helped the full pipeline.'],
 role:['标注复核与识别结果分析','Annotation review and OCR analysis'],where:['新南威尔士大学','UNSW Sydney'],time:'2026',
 stats:[['1,001',['原始图像','Images']],['152',['可读测试图像','Readable test images']],['+5.8',['字符准确率提升（百分点）','Percentage point gain']]],
 label:['误差分析','Error analysis'],story:['是框没对准，还是字符读错了？','A bad crop or a misread character?'],
 body:[['我参与标注复核，整理检测示例并分析识别结果。先用人工框裁剪车牌，再换成检测器预测的框，能看到定位偏差给识别带来的影响。','I reviewed annotations, prepared detection examples and analysed recognition errors. We compared manually cropped plates with predicted crops to isolate the effect of localisation.'],['在 152 张文字可读的测试图像上，使用暗通道先验去雾后，EasyOCR 的端到端字符准确率从 51.2% 提高到 57.0%。一块车牌上的部分字符正确，也会计入这项指标。','On 152 readable test images, applying dark channel prior dehazing before EasyOCR raised end-to-end character accuracy from 51.2% to 57.0%. Individual correct characters count even when the full plate is wrong.']],
 tech:['实验边界','Evaluation protocol'],notes:[['数据划分','Dataset split','按车牌身份与相似图像分组，训练、验证和测试集分别有 701、147 和 153 张。测试集中有 152 张文字可读。','We grouped plates and near-duplicates before splitting the images into 701 training, 147 validation and 153 test examples. Of the test set, 152 had readable text.'],['方案对比','Model comparison','检测阶段比较 YOLOv8n 和 Faster R-CNN。识别阶段比较 EasyOCR、去雾后再识别和从零训练的 CRNN。','We compared YOLOv8n with Faster R-CNN for detection. OCR variants included EasyOCR, dehazing followed by EasyOCR and a CRNN trained from scratch.'],['如何复核','How to audit performance','查看定位结果与裁剪边缘，再逐字符比对。若用于整牌匹配，还需单独统计完整车牌的匹配率。','Check the predicted box and crop boundaries, then compare individual characters. A full-plate matching task would need a separate exact-match metric.']]
 },
 sq:{
 title:['深乾投资','Shenqian Investment'],role:['研究员助理','Research assistant'],where:['东莞 · 中国','Dongguan · China'],time:'2021 – 2022',
 desc:['我整理上市公司公告、财报和行业资料，协助拆分业务与更新盈利预测，参与两份研究报告。','I reviewed company filings, financial statements and industry sources, helped update earnings models and contributed to two research reports.'],
 stats:[['2',['参与研究报告','Research reports']],['6',['行业手记','Sector notes']],['Excel',['财务模型','Financial models']]],
 label:['研究过程','Research process'],story:['把收入拆到具体业务','Looking inside the revenue line'],body:[['跟踪动力电池、储能等行业时，我要把公告里的业务描述和财务报表中的数字对应起来。公司收入变化可能来自单价、销量，也可能来自业务结构调整。','While covering batteries and energy storage, I matched business descriptions in announcements with financial statements. Changes in revenue could reflect prices, volume or the mix of business lines.'],['我协助整理各期经营数据，记录调研会议要点，并为估值和盈利预测准备输入。对我来说，模型里的一个数字要能回到它所属的报告期和业务。','I compiled operating figures and research meeting notes to support valuation and forecasting. I wanted each input to be traceable to a reporting period and business line.']],
 tech:['从资料到报告','From source to report'],notes:[['跟踪范围','Coverage','港股物业、动力电池、储能、电网改造、军工 ETF 和锂矿。','Hong Kong property services, EV batteries, storage, the grid, defence ETFs and lithium.'],['模型支持','Modelling support','拆分主营业务，并结合历史财务数据协助更新估值和盈利预测。','I broke down core business segments and helped update valuation inputs and earnings forecasts using historical financials.']]
 },
}
Object.assign(detail,extra)
Object.assign(data,{
 wine:[...detail.wine.title,'UNSW','Python · xRFM · XGBoost','2026','project'],
 vision:[...detail.vision.title,'UNSW','YOLOv8n · EasyOCR · DCP','2026','project'],
 sq:[...detail.sq.title,'2021 – 2022','Excel · Valuation','2021–2022','intern']
})
