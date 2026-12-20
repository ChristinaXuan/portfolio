/* ===== Works data ===== */
const WORKS = {
  film: {
    title: '《豪士 OR 好吃？》', en: '豪士微电影广告 · 70 秒',
    cover: 'assets/works/horsh-cover.jpg',
    tags: ['第 18 届大广赛 省级二等奖', '第一作者', '2026'],
    summary: [
      '为豪士藜麦吐司做的微电影广告。灵感源于儿时上课总是偷吃东西的经历，再结合悬疑感与教室场景，让受众自然地将“豪士”与“好吃”关联起来。',
      '我负责创意、导演、摄影和剪辑全程。'
    ],
    meta: [
      ['角色', '创意 / 导演 / 摄影 / 剪辑'],
      ['设备', 'DJI Osmo Pocket 3'],
      ['课程', '影视广告、广告摄像与非线编辑']
    ],
    video: 'assets/video/horsh.mp4',
    caption: '拍摄花絮与剧照',
    galleryCols: 3,
    gallery: ['bts', 'still-03', 'still-16', 'still-30', 'still-45', 'still-logo'].map(n => ({ src: `assets/works/horsh-${n}.jpg`, cls: 'wide' })),
    videos: [
      {
        src: 'assets/video/lixing.mp4', poster: 'assets/works/lixing-poster.jpg', title: '《冻干巧克力，就选立兴！》', ar: '9/16', duration: '37 秒',
        tags: ['学院奖 2025 秋季征集 优秀奖', '第一作者', '2025'],
        text: '以热梗“技能五子棋”为原型重新填词，为立兴冻干巧克力创作的唱跳广告，用轻松诙谐的形式贴近年轻受众。作为第一作者，负责创意、统筹、道具、参演与剪辑。'
      },
      {
        bvid: 'BV1erWw6xE2m', title: '《云南琼楼纪》', duration: '12 分钟',
        tags: ['考察纪录片', '组长', '第七组'],
        text: '云南考察时作为组长创作的纪录片，从前期调研、脚本打磨到实地拍摄、后期剪辑全程主管，成为系主任唯一一部公开转发的学生作品。'
      }
    ],
    videosMore: [
      { src: 'assets/video/bill.mp4', poster: 'assets/works/bill-poster.jpg', title: '《杀死比尔》仿拍', duration: '2 分钟', note: '广告摄像课程作业' },
      { src: 'assets/video/xintou.mp4', poster: 'assets/works/xintou-poster.jpg', title: '《小偷送温暖》', duration: '1.5 分钟', note: '广告摄像课程作业' },
      { src: 'assets/video/chaoneng-coffee.mp4', poster: 'assets/works/chaoneng-coffee-poster.jpg', title: '《天然的爱》超能咖啡', duration: '2 分钟', note: '影视广告课程作业' },
      { src: 'assets/video/chaoneng-outdoor.mp4', poster: 'assets/works/chaoneng-outdoor-poster.jpg', title: '《愈见自然》超能户外', duration: '30 秒', note: '影视广告课程作业' }
    ]
  },
  campaign: {
    title: '《近而无界，爱有分寸》', en: '赤尾品牌整合营销策划案',
    cover: 'assets/works/regenex-p01.jpg',
    tags: ['第 18 届大广赛 省级三等奖 · 国家级优秀奖', '第四作者', '2026'],
    summary: [
      '为朗圣药业赤尾品牌写的整合营销策划案。我们用“拼图”做核心意象：两块拼图靠近、但不强贴合，把产品的“薄”说成恋爱里的分寸感。',
      '我主要负责传播方向、拼图概念与阶段活动的推导，独立完成 PEST、SWOT、预算和部分视觉效果制作。'
    ],
    meta: [
      ['角色', '传播方向 / 创意概念 / PEST·SWOT·预算'],
      ['工具', 'Photoshop、PowerPoint'],
      ['课程', '广告经营与管理']
    ],
    caption: '策划案部分页面',
    galleryCols: 3,
    gallery: [1, 3, 11, 13, 17, 19, 22, 29, 34].map(n => `assets/works/regenex-p${String(n).padStart(2, '0')}.jpg`),
    more: [
      {
        title: '《为爱发电》策划案', tags: ['品牌战略课程', '团队作品', '2025'],
        text: '负责概念、主题推导、卷首语、部分活动选择与视觉设计。',
        pages: [1, 2, 5, 16, 21, 31].map(n => `assets/works/afd-p${String(n).padStart(2, '0')}.jpg`)
      },
      {
        title: '《这一"袋"，有"福"啦！》三福整合营销方案', tags: ['参与学姐毕业设计', '2025'],
        text: '负责问卷调查、PEST 和 SWOT 分析、物料设计与效果图、阶段活动。该设计在毕业答辩中取得 90+ 分数。',
        pages: [1, 3, 4, 9, 14, 28].map(n => `assets/works/sanfu-p${String(n).padStart(2, '0')}.jpg`)
      },
      {
        title: '《一键"焕活"，超能"衣"动》超能 SupNice 营销策划案', tags: ['第 17 届大广赛 参赛作品', '组长', '2025'],
        text: '整体把控，组织组员分配任务并对接老师，负责市场分析、活动、公益广告脚本，以及整份 PPT 的最终优化。',
        pages: [1, 3, 6, 12, 13, 22].map(n => `assets/works/chaoneng-p${String(n).padStart(2, '0')}.jpg`)
      }
    ]
  },
  book: {
    title: '《我来人间走一遭》', en: '自制图文书 · 印刷与图文编辑课程',
    cover: 'assets/works/book-photo1.jpg',
    tags: ['课程作品 获优秀等次', '独立完成', '2025'],
    summary: [
      '印刷与图文编辑课程作业，为自己人生前二十年做的一本总结性图文书。',
      '共有七个章节，从童年、校园写到家人和自己。'
    ],
    caption: '部分内页展示',
    meta: [
      ['角色', '文案 / 图片 / 排版 / 印刷'],
      ['规格', '43 页 · 7 个章节'],
      ['工具', 'Photoshop、InDesign']
    ],
    galleryCols: 1,
    gallery: [
      { src: 'assets/works/book-toc.jpg', cls: 'page' },
      'assets/works/book-photo2.jpg',
      { src: 'assets/works/book-p12.jpg', cls: 'page' },
      { duo: ['assets/works/book-photo3.jpg', 'assets/works/book-25.jpg'] }
    ]
  },
  print: {
    title: '平面广告', en: 'Print & Graphic Design',
    summary: [
      '广告摄影、平面广告设计、企业形象设计与视觉思维课程的作业，包括奶粉主题摄影、海报、字体与衍生设计、CIS 手册和文创设计。'
    ],
    meta: [['课程', '平面广告设计、企业形象设计、视觉思维、广告摄影'], ['工具', 'Photoshop、Illustrator']],
    galleryGroups: [
      { caption: '广告摄影 · a2 奶粉系列', cols: 3, items: [1, 2, 3].map(n => `assets/works/print-naifen-${n}.jpg`) },
      { caption: '海报设计', cols: 3, items: ['zizhu', 'panlong-tang', 'panlong-ye'].map(n => ({ src: `assets/works/print-${n}.jpg`, cls: 'poster' })) },
      { caption: '字体与衍生设计 · 绿杨春', cols: 3, items: [1, 2, 3].map(n => `assets/works/print-lyc-${n}.jpg`) },
      { caption: '企业形象设计 · CIS 设计手册', cols: 3, items: [1, 19, 38, 43, 44, 55].map(n => `assets/works/print-cis-${String(n).padStart(2, '0')}.jpg`) },
      { caption: '标志与吉祥物设计', cols: 2, items: [
        { src: 'assets/works/print-qishi.jpg', cls: 'tile' }, { src: 'assets/works/print-school.jpg', cls: 'tile' }
      ] },
      { caption: '文创设计 · AI 辅助设计', cols: 2, items: [
        { src: 'assets/works/print-duanyan.png', cls: 'tile' }, { src: 'assets/works/print-panzi.png', cls: 'tile' }
      ] }
    ]
  },
  radio: {
    title: '三九胃泰广播广告 · 社交篇', en: '广播广告 · Radio Advertisement',
    cover: 'assets/works/radio-cover.jpg',
    tags: ['第 17 届大广赛 省级三等奖', '第二作者', '2025'],
    summary: [
      '聚焦年轻人吃火锅、烧烤、下午茶这些高频社交场景，针对辛辣饮食带来的胀气、反酸和肠胃不适，创作的年轻化胃药广播广告。',
      '我独立设计了广播亮点（拟人化的怪兽音效），把肠胃躁动的不适感变成听得见的声音；执行过程中根据剧本协调团队录制整体节奏；最后指导组长共同完成旁白语速、音效节点和背景音乐的匹配工作。'
    ],
    meta: [
      ['角色', '脚本 / 音效设计录制 / 后期剪辑'],
      ['时长', '30 秒']
    ],
    audioCaption: '作品音频 · 点击播放',
    audios: [
      { src: 'assets/audio/sanjiu.mp3', title: '三九胃泰 · 社交篇', tag: '获奖作品' },
      { src: 'assets/audio/weiwei.mp3', title: '喂喂，胃！', tag: '第一作者' },
      { src: 'assets/audio/wangcai.mp3', title: '纳爱斯 · 旺财篇', tag: '第一作者' }
    ]
  },
  copy: {
    title: '广告文案', en: 'Advertising Copy',
    slogan: { text: '伤眼不新奇，及时用兴齐', sub: '兴齐眼药 · 学院奖 2024 秋季征集 优秀奖' },
    tags: ['学院奖 2024 秋季征集 优秀奖', '2024'],
    summary: [
      '给兴齐眼药写的广告语“伤眼不新奇，及时用兴齐”，拿到学院奖 2024 秋季征集大赛优秀奖。',
      '下面是其他几个品牌的参赛文案和课程作业，有广告口号、长文案，也有短篇小说。'
    ],
    meta: [
      ['成果', '学院奖 2024 秋季征集 优秀奖'],
      ['形式', '广告口号 / 长文案 / 短篇小说 / 新媒体文案']
    ],
    copyGroups: [
      { sub: '大广赛参赛文案 · 2025', items: [
        { title: '《永不闭馆的冰场》', brand: '赤尾 · 短篇小说', text:
`市立滑冰馆的穹顶下，陈屿总遇见穿淡粉色速滑服的苏晓。
她过弯的弧度，与他苦练三年的轨迹重合。
“第十次相遇快乐！”休息区她递来热可可，“比双人滑同步率吗？”
他轻笑：“输了的人教对方新技巧。”
闭馆广播响起时，他们总是最后离开的人。
橘色黄昏浸透冰面，苏晓噘嘴磨蹭冰鞋：“还没滑够呢…”
陈屿蹲身解她卡扣，指尖温度熨帖脚踝：“这么贪滑？”
“现在就要滑！一秒不停。”她眼底盛满晚霞。
他忽然凑近耳畔，气息拂过她发烫的耳垂：
“换地方继续？保证让你滑到尽兴。”
苏晓的脸颊瞬间飞起一片红霞。
药店白光下，她假装研究维生素瓶。
陈屿举着两个盒子走近——
一只夜黑盒身跃动冰蓝炽红纹路；另一只纯黑底上浮着鎏金面具。
“挑剔的选手，”他声音浸着蜜，“今晚体验哪种滑？瞬时滑，还是持久滑？”
苏晓的目光扫过盒子上优雅的“赤尾”标志，心跳如鼓。她抢过双盒塞进他外套口袋，飞速付过钱，牵起手就外走：
“小孩才做选择，赤尾二者兼得！”
他反手扣紧她掌心，十指紧扣，像冰面上最完美的托举。
晚风拂过，带着自由的气息。
她知道，属于他们的冰场，永不闭馆。而那份滑向未来的心动，才刚刚开始。` },
        { title: '《粉色的选择权》', brand: '朗圣药业 丹媚 · 短篇小说', text:
`晨光刺破窗帘缝隙时，林婉摸到身侧冰凉潮湿的床单。
宿醉的钝痛中，记忆碎片翻涌：酒吧迷离的灯光，他落在耳畔的呼吸，还有那句模糊的——“忘记买了，我会对你和宝宝负责。”
她蜷进满是皱褶的床单，胃里翻搅着尚未消化的酒精与此刻冰冷的恐慌。手机屏幕亮起，弹出一条新消息：
“公司急事，先走了”
林婉的指尖在搜索框颤抖着输入关键词，网页瀑布般冲刷视线：
#意外怀孕怎么办
#紧急避孕药副作用
……
一条科普帖跳进眼帘：丹媚小粉片·肠溶黑科技
文字像救命稻草抓住她：
药片覆上肠溶衣甲，抵达小肠才温柔释放；
呕吐率降低80%，药效稳如护航舰。
沉重的步伐，药房里，她一眼看到丹媚包装上红蓝相间的图案。回想起那句slogan：“择育权，是生育选择权+生育时序权”
她冷笑一声，那么确切地明白，真正的负责，是让意外永不发生。
咽下小粉片，铝箔纸在她掌心里蜷成星星。只感一股暖流漫过胸腔——那是掌控感重生的温度。
三天后，他捧着玫瑰敲开门：“那晚只是个意外……”
林婉将空药盒扔进他怀里，铝箔星星硌在二人之间：
“我的身体，我的身边，不允许有意外。”
关门声落下，最后一丝执念随药盒一同散去。留下的，只有安心和洒脱。
肠溶层守护胃，科学守护子宫。而清醒的爱，终将守护她自己。` },
        { title: '《三福的内心独白》', brand: '三福 · 品牌独白', text:
`我是三福，立在城市街角三十二年
看人们拎着袋子进进出出，或喜或悲
十年前·周三放学的黄昏
两个校服女孩的到来给店里带来朝气
“这条星星项链才十块！”
“碎花裙很配你新剪的刘海呀——”
她们凑出几张皱巴巴的零钱
购物袋快要撑破
蹦跳离开的身影融进晚霞里
那串项链在她锁骨上闪着光
十年后·加班的雨夜
她推门时风铃喑哑
颈间旧项链蒙了层雾
对着空气解释方案的声音发颤
电话掐断时
试衣间成了临时避难所
五分钟后
鹅黄连衣裙扫过她小腿
像把阳光穿在身上
“直接穿着走吧”
她脸上重新泛起淡淡笑容
我接过那套压痕深刻的西装
叠进纸袋时触到未干的泪渍
“慢走，祝您生活愉快”
这句话我说了三十二年
纸袋沙沙响着
这一袋，既能装下你的所有确幸，也能袋走你的所有委屈
左边兜住少女时代的星星，右边盛着成年世界的雨滴` },
        { title: '《镜子从不说谎，你需要一份底气》', brand: 'HBN · 长文案', text:
`凌晨2点保存完方案，你瞥见镜子里那张脸
暗沉像蒙了灰的玻璃，眼角细纹在冷光下无所遁形
敷上最贵的面膜，只像在给漏水的池子注水
初老最狡猾的谎言，是让你觉得“努力无效”
我们渴望的从来不是成分表上冰冷的数字
而是熬夜后，同事仍会问“怎么气色这么好”的窃喜
是素颜约会，他忽然凑近说“你的脸颊在发光”的心跳
是某天照镜子，发现细纹变淡时的“真的有用！”
—— 肌肤的底气，是敢对初老痕迹说“不”的瞬间。
毋庸置疑，这份底气，HBN陪你找回
作为国内真功效护肤的先行者，我们执拗地相信
护肤不该是玄学，而是看得见的答案
于是，我们把实验室的“较真”化作你脸上的“真实”
当暗沉想偷走你的光
发光水用α-熊果苷+乙基VC织成一张抗氧网
把熬夜后的浊黄挡在皮脂层外，肌底剥皮鸡蛋般透亮
你看到，洗脸后不擦粉底，肤色也匀净得像睡了8小时
当细纹企图定居眼角
双A醇精华乳的黄金微粒包裹技术，
像精准的夜间修理工，把A醇鲜活送达胶原断层
你摸到，曾经松垮的眼周，如今弹润得想多按几下
当黑眼圈谎称“没睡醒”
咖啡因眼霜里的云南小粒咖啡发酵滤液
是给眼周的浓缩冰美式，淡褪淤青快得像调了个色盘
你听到，“你最近眼睛好亮”取代了“昨晚又加班？”
HBN的“专业”，不是实验室里的孤芳自赏
而是甘愿让每款产品经历上千次人体实测的笨功夫
是把“真功效”刻进品牌DNA，敢让第三方机构验证每一句承诺的硬骨头
这份底气，经得起你照镜子的每一次检验
别和初老谎言较劲
把护肤的底气，交给“看得见效果”的专业派
28天后，让镜子诚实地告诉你
透亮、紧致、神采飞扬
——这就是现在的你` },
        { title: '《测测你的设计基因——藏在童年里的创作密码》', brand: 'Canva 可画 · 新媒体文案', text:
`【测试题1】小时候给课本人物画墨镜，你会？
A. 被老师罚抄课文
B. 同学争相传阅
C. 发明可擦彩笔专利
【测试题2】
第一次做大学社团海报那晚：
A. 搜PS教程到凌晨三点
B. 用Word艺术字凑合
C. 在打印店加钱请人设计
【测试题3】
老板说“做个高级感PPT”时：
A. 偷偷下载模板水印没去干净
B. 把20页文字缩成10页
C. 问AI“什么是高级感”
>>> 生成你的设计基因报告
……正在解码童年创作记忆……
无论你选了多少个A/B/C
那些被嘲笑的涂鸦、做废的海报、焦虑的深夜
都在证明一件事——
你体内一直住着个未被唤醒的设计师
只是缺了把打开灵感的钥匙
设计本就不是高高在上的
而应该是人类的出厂配置
就像外婆用粉笔画价目表
孩子用橡皮泥捏宇宙
那些被称作“不专业”的创作
本就有改变世界的力量
>>> 现在激活你的设计基因
登录Canva可画魔力工作室
像呼吸般自然地：
对空白画布说出念头
点击AI魔法棒
拖拽发布
#人人都是设计师 #设计基因检测 #所想皆可画
“你的设计天赋，只是睡得太久”` },
        { title: '《超能力，“超能”力》', brand: '超能 SupNice · 长文案', text:
`夸父逐日赋予人类向前奔跑的勇气。每次跑步，都仿佛拥有超能力，汗如雨下，释放浑身压力；
愚公移山教会人们勇于担当的奥义。每次举重，都仿佛拥有超能力，力拔山河，提高肌肉耐力；
湿婆苦修启示我们保持身心的平衡。每次瑜伽，都仿佛拥有超能力，以柔克刚，感受宁静魅力。
酣畅淋漓地运动后，轮到超能展现“超能”力：
油污隔离技术，去除汗渍油脂超给力，运动出汗不油腻；
根源去味配方，去除异味分子强有力，酸臭汗味影无踪；
长效抑菌技术，破除增殖环境有实力，运动健康有保障。
只管享受运动超能力，剩下的交给“超能”力！` }
      ] },
      { sub: '学院奖 2025 秋季征集', items: [
        { title: '《声声慢 · 可心柔》', brand: '可心柔 · 诗词改编', text:
`寻寻觅觅，柔柔软软，清清爽爽甜甜。
乍暖还寒时候，最难护鼻。
三抽两张轻拭，怎敌他、鼻干风急？
鼻红也，正伤心，幸是可心柔相救。
满鼻棉柔堆积，亲肤损？如今有它堪倚！
手有柔儿，鼻塞怎生得红？
柔巾更兼青涕、到黄昏，再无点滴。
这次第，怎一个“柔”字了得！` },
        { title: '《电是什么颜色？》', brand: '双鹿电池 · 新媒体文案', text:
`你从未见过的电，藏在双鹿的每一节电池里
人们有时会好奇，电到底是什么颜色？
严格来说，它既不算是闪电的蓝紫，也不是全霓虹的绚烂。
它藏在生活的每个角落。
它是玩具上的童真红，是智能锁后的安心蓝；
是手表里的精致银，是取暖器旁的炽热橙；
更是医疗设备上的希望白......
双鹿知道，电虽是无形的能量，却能焕发看得见、摸得着的生活微光。
从日常家用的碱性电池，到守护家门的智能锁电池；
从点亮精致的纽扣电池，到驱动硬核场景的蓝焰1号，再到守护生命的医疗电池......
双鹿用50年的匠心，把无形的电能，悄悄转变成生活中十分珍贵的色彩。
电本无色，
但因为双鹿，因为每一个你，
它才有了温暖、安心、精致、热爱与希望的颜色。
双鹿电池，让每一份能量，闪耀着生活的光。` },
        { title: '《性福不要性“辐”，谨防HPV病毒》', brand: '默沙东 · 公益文案', text:
`爱，是零距离的亲密。但有一种无形的“辐射”，可能潜伏其中。
它不是核物质，却同样拥有“无形、潜伏、累积”的特性——它就是HPV（人乳头瘤病毒）。这种主要通过亲密接触传播的病毒，就像一种“性辐射”，感染时常常毫无征兆，大多数人甚至浑然不觉。
它是宫颈癌的元凶，它危害着两性健康，HPV，不是遥远的传说，而是我们每个人都可能面对的真实风险。
真正的性福，源于安心与责任。主动防护，是对自己，也是对伴侣最好的爱。
接种HPV疫苗能精准预防疫苗所涵盖的病毒亚型，为身体建立坚固的免疫屏障。
正确使用安全套虽然无法100%阻断，但它仍能显著降低病毒传播风险。
此外，女性定期进行宫颈癌筛查，是及时发现并阻断“辐射”危害的关键防线。请记住，宫颈癌是一种可防可治的癌症。
爱是零距离，但健康需要安全距离。
主动防护，远离HPV“辐射”，让性福，只有幸福，没有风险。
为了你，和你所爱的人。` }
      ] }
    ],
    slogans: [
      ['毓美丽', 'EC协同，美丽不愁'], ['毓美丽', 'E变美丽，二补维C'],
      ['三金西瓜霜', '三金西瓜霜，口嗓倍健康'], ['香之派', '无论你是哪一派，鸡爪就吃香之派！'],
      ['香之派', '鸡爪多味，皆是美味'], ['双鹿电池', '鹿鹿有为'],
      ['传奇今生', '18克中国美，70国绽放'], ['HBN', '精敷HBN，肌肤"好白嫩"'],
      ['超能 SupNice', '你负责征服山海，我们负责让每一次出发，都清新如初']
    ]
  },
  h5: {
    title: 'H5 交互', en: 'Interactive H5',
    summary: [
      '使用木疙瘩（Mugeda）制作的两个 H5 交互作品：参赛作品《舞台》以西游记为题材，日常练习《测试题》围绕情绪主题展开。从脚本编排、素材整理到动效与交互逻辑搭建，完整体验了 H5 从创意到发布的制作流程。'
    ],
    meta: [['工具', '木疙瘩 Mugeda'], ['类型', '参赛作品 / 交互练习']],
    h5works: [
      { title: '《一卷西游，一味豪士》', tag: '参赛作品', url: 'https://1.u.h5mc.com/c/nhtq/ds5h/index.html', text: '以西游记为题材的互动 H5，点击画面即可体验。' },
      { title: '《测试题》', tag: '交互练习', url: 'https://1.u.h5mc.com/c/nhtq/yuqr/index.html', text: '情绪主题测试 H5，答题后对应不同情绪角色结果页。' }
    ]
  },
  ppt: {
    title: '课程汇报 PPT', en: 'Course Presentations',
    summary: [
      '广告学专业课的课程汇报课件，涵盖影视广告、消费者行为与营销策划、平面广告设计、品牌战略、中国民俗与中国元素、新闻学概论和英语等课程。'
    ],
    meta: [['类型', '课程汇报 / 案例分析 / 方案提案'], ['工具', 'PowerPoint']],
    decks: [
      { title: '英国影视广告风格分析', tags: ['影视广告课程', '案例研究'], slides: [1, 4, 9, 12].map(n => `assets/works/ppt-film-${String(n).padStart(2, '0')}.jpg`) },
      { title: 'Jellycat 营销分析', tags: ['消费者行为与营销策划课程'], slides: [1, 7, 17, 19].map(n => `assets/works/ppt-consumer-${String(n).padStart(2, '0')}.jpg`) },
      { title: '盘龙大观园策划案', tags: ['平面广告设计课程'], slides: [2, 8, 11, 16].map(n => `assets/works/ppt-ad-${String(n).padStart(2, '0')}.jpg`) },
      { title: 'NewSnow 创业计划', tags: ['品牌战略课程'], slides: [11, 13, 22, 35].map(n => `assets/works/ppt-brand-${String(n).padStart(2, '0')}.jpg`) },
      { title: '中国民俗与中国元素课程汇报', tags: ['中国民俗与中国元素课程'], slides: [1, 4, 9, 15].map(n => `assets/works/ppt-minsu-${String(n).padStart(2, '0')}.jpg`) },
      { title: '蛋仔元梦之战', tags: ['新闻学概论课程'], slides: [1, 15, 34, 36].map(n => `assets/works/ppt-journalism-${String(n).padStart(2, '0')}.jpg`) },
      { title: 'Stereotypes & Prejudice', tags: ['英语课堂展示'], slides: [1, 2, 10, 14].map(n => `assets/works/ppt-english-${String(n).padStart(2, '0')}.jpg`) },
      { title: '新闻采访与写作作品长图', tags: ['新闻采访与写作课程'], slides: [{ src: 'assets/works/ppt-news-long.jpg', cls: 'tall' }] }
    ],
    downloads: [
      { title: '广告效果评估报告', en: 'Advertising Effectiveness Evaluation · 40 页', cover: 'assets/works/ppt-effect-cover.jpg', file: 'assets/docs/ad-effect-report.pdf', size: '2.4 MB' }
    ]
  }
};

/* ===== Modal ===== */
const modal = document.getElementById('workModal');
const body = document.getElementById('modalBody');
const lightbox = document.getElementById('lightbox');

function renderWork(key) {
  const w = WORKS[key];
  if (!w) return;
  const isDeep = !!w.summary;
  let html = '';
  if (w.cover) html += `<img class="mb-cover" src="${w.cover}" alt="${w.title}" loading="lazy">`;
  else if (w.slogan) html += `<div class="mb-slogan"><b>${w.slogan.text}</b><span>${w.slogan.sub}</span></div>`;
  html += `<div class="mb-head">
    <p class="eyebrow">作品详情 · Work</p>
    <h3>${w.title}</h3>
    <p class="en">${w.en}</p>
    ${w.tags ? `<div class="mb-tags">${w.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
  </div>`;
  const text = isDeep ? w.summary.map(p => `<p>${p}</p>`).join('') : `<p>${w.brief}</p>`;
  html += `<div class="mb-body">
    <div>${text}</div>
    <ul class="mb-meta">${w.meta.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join('')}</ul>
  </div>`;
  if (w.video) html += `<div class="mb-media"><video src="${w.video}" controls playsinline preload="metadata" poster="${w.cover}"></video></div>`;
  const img = it => typeof it === 'string'
    ? `<img src="${it}" loading="lazy" alt="${w.title}">`
    : it.duo
      ? `<div class="mb-duo">${it.duo.map(src => `<img src="${src}" loading="lazy" alt="${w.title}">`).join('')}</div>`
      : `<img class="${it.cls || ''}" src="${it.src}" loading="lazy" alt="${w.title}">`;
  if (w.gallery) {
    const cols = w.galleryCols || (w.gallery.length > 4 ? 3 : 2);
    html += `<div class="mb-media"><p class="mb-caption">${w.caption || '部分页面展示'}</p><div class="mb-gallery cols-${cols}">${w.gallery.map(img).join('')}</div></div>`;
  }
  if (w.h5works) {
    html += `<div class="mb-more"><p class="eyebrow">在线体验 · Live H5</p><div class="mb-h5">${w.h5works.map(h => `
      <div class="mb-h5-item">
        <div class="mb-h5-head"><h4>${h.title}</h4>${h.tag ? `<span class="mb-dur">${h.tag}</span>` : ''}</div>
        <p>${h.text}</p>
        <div class="mb-h5-frame"><iframe src="${h.url}" loading="lazy" title="${h.title}"></iframe></div>
        <a class="mb-h5-link" href="${h.url}" target="_blank" rel="noopener">新窗口完整体验 ↗</a>
      </div>`).join('')}</div></div>`;
  }
  if (w.galleryGroups) {
    html += w.galleryGroups.map(g => `<div class="mb-media"><p class="mb-caption">${g.caption}</p><div class="mb-gallery cols-${g.cols}">${g.items.map(img).join('')}</div></div>`).join('');
  }
  if (w.audios) {
    html += `<div class="mb-media"><p class="mb-caption">${w.audioCaption || '作品音频'}</p><div class="mb-audios">${w.audios.map(a => `
      <div class="mb-audio"><div class="mb-audio-head"><b>${a.title}</b>${a.tag ? `<span>${a.tag}</span>` : ''}</div>
      <audio src="${a.src}" controls preload="none"></audio></div>`).join('')}</div></div>`;
  }
  if (w.videos) {
    html += `<div class="mb-more"><p class="eyebrow">其他视频作品 · More Videos</p><div class="mb-videos">${w.videos.map(v => `
      <div class="mb-video-item">
        <div class="mb-video-head"><h4>${v.title}</h4>${v.duration ? `<span class="mb-dur">${v.duration}</span>` : ''}</div>
        ${v.tags ? `<div class="mb-tags">${v.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
        <p>${v.text}</p>
        ${v.bvid
          ? `<iframe src="https://player.bilibili.com/player.html?bvid=${v.bvid}&autoplay=0&danmaku=0&high_quality=1" scrolling="no" allowfullscreen="true" title="${v.title}"></iframe>`
          : `<video src="${v.src}"${v.poster ? ` poster="${v.poster}"` : ''} controls playsinline preload="none" ${v.ar ? `class="tall"` : ''}></video>`}
      </div>`).join('')}</div>`;
  }
  if (w.videosMore) {
    html += `<div class="mb-more"><p class="eyebrow">课程作业 · Coursework</p><div class="mb-videos mini">${w.videosMore.map(v => `
      <div class="mb-video-item">
        <div class="mb-video-head"><h4>${v.title}</h4><span class="mb-dur">${v.duration} · ${v.note}</span></div>
        <video src="${v.src}"${v.poster ? ` poster="${v.poster}"` : ''} controls playsinline preload="none"></video>
      </div>`).join('')}</div></div>`;
  }
  if (w.copyGroups) {
    html += `<div class="mb-more">${w.copyGroups.map(g => `
      <p class="eyebrow">${g.sub}</p>${g.items.map(it => `
      <div class="mb-copy-item">
        <div class="mb-copy-head"><h4>${it.title}</h4><span>${it.brand}</span></div>
        <div class="mb-copy-text">${it.text}</div>
        <button class="mb-copy-toggle" type="button">展开全文</button>
      </div>`).join('')}`).join('')}</div>`;
  }
  if (w.slogans) {
    html += `<div class="mb-more"><p class="eyebrow">广告口号 · Slogans</p><div class="mb-slogans">${w.slogans.map(([b, s]) => `
      <div class="mb-slogan-card"><b>${s}</b><span>${b}</span></div>`).join('')}</div></div>`;
  }
  if (w.decks) {
    html += `<div class="mb-more"><p class="eyebrow">课件节选 · Selected Slides</p>${w.decks.map(d => `
      <div class="mb-more-item">
        <h4>${d.title}</h4>
        ${d.tags ? `<div class="mb-tags">${d.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
        <div class="mb-gallery cols-4">${d.slides.map(img).join('')}</div>
      </div>`).join('')}</div>`;
  }
  if (w.downloads) {
    html += `<div class="mb-more"><p class="eyebrow">完整报告 · Download</p>${w.downloads.map(d => `
      <div class="mb-dl">
        <img src="${d.cover}" loading="lazy" alt="${d.title}">
        <div><h4>${d.title}</h4><p class="mb-dl-en">${d.en}</p></div>
        <a class="mb-dl-btn" href="${d.file}" download>下载 PDF · ${d.size}</a>
      </div>`).join('')}</div>`;
  }
  if (w.more) {
    html += `<div class="mb-more"><p class="eyebrow">其他策划案 · More Proposals</p>${w.more.map(m => `
      <div class="mb-more-item">
        <h4>${m.title}</h4>
        ${m.tags ? `<div class="mb-tags">${m.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
        <p>${m.text}</p>
        <div class="mb-gallery cols-3">${m.pages.map(src => `<img src="${src}" loading="lazy" alt="${m.title}">`).join('')}</div>
      </div>`).join('')}</div>`;
  }
  body.innerHTML = html;
  body.scrollTop = 0;
  modal.showModal();
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.orb').forEach(btn => {
  btn.addEventListener('click', () => renderWork(btn.dataset.work));
});
function closeModal() {
  if (!modal.open || modal.classList.contains('closing')) return;
  modal.classList.add('closing');
  // 动画结束当帧关闭；动画被禁用（减少动效）时用定时器兜底
  let done = false;
  const finish = () => { if (done) return; done = true; modal.close(); modal.classList.remove('closing'); };
  modal.addEventListener('animationend', finish, { once: true });
  setTimeout(finish, 260);
}
modal.addEventListener('click', e => {
  const r = modal.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!inside) closeModal();
});
modal.addEventListener('close', () => {
  document.body.style.overflow = '';
  body.querySelectorAll('video, audio').forEach(m => m.pause());
  // 清空内容：B 站嵌入的 iframe 需要移除才会停止播放
  body.innerHTML = '';
});
/* 同一时间只播放一个音视频 */
body.addEventListener('play', e => {
  body.querySelectorAll('video, audio').forEach(m => { if (m !== e.target) m.pause(); });
}, true);
/* 文案卡片：展开 / 收起全文 */
body.addEventListener('click', e => {
  const t = e.target.closest('.mb-copy-toggle');
  if (!t) return;
  const item = t.closest('.mb-copy-item');
  const open = item.classList.toggle('open');
  t.textContent = open ? '收起' : '展开全文';
});
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('cancel', e => { e.preventDefault(); closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (lightbox.open) return; closeModal(); return; }
  if (!lightbox.open) return;
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
});

/* Lightbox（环形画廊：当前图居中最大最清晰，两侧缩小变暗；首尾相接，左右拖拽 / 键盘方向键切换）
   两端各放 LB_CLONE 组重复图，翻页永远发生在屏幕外；动画结束后把"虚拟位置"平移回中间一组，肉眼不可见 */
lightbox.innerHTML = '<div class="lb-strip"></div><button class="lb-close" aria-label="关闭"><svg viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button><span class="lb-hint">左右滑动查看</span>';
const strip = lightbox.querySelector('.lb-strip');
const lbHint = lightbox.querySelector('.lb-hint');
const LB_GAP = 28, LB_SIDE = .86, LB_DIM = .38, LB_CLONE = 3;
let lbItems = [], lbN = 0, lbV = 0, lbPos = [], drag = null, suppressClick = false, lbSettle = 0, lbOpenT = 0, lbRevealT = 0;

/* 图片全部到位（或等待超时）后，整排摊好一起淡入，避免逐张加载时"叠放再摊开" */
function lbReveal() {
  clearTimeout(lbRevealT);
  if (lightbox.classList.contains('ready')) return;
  lbLayout(false);
  lightbox.classList.add('ready');
}

const lbSize = new Map();   /* src -> [原始宽, 原始高]，跨次打开复用，布局不再读取 DOM 尺寸 */
function lbLoad(list) {
  strip.innerHTML = '';
  lightbox.classList.remove('ready');
  lbN = list.length; lbV = 0; lbPos = []; drag = null;
  lbItems = [];
  const allDone = () => lbItems.every(r => !r.im || r.im.complete);
  for (let off = -LB_CLONE; off <= LB_CLONE; off++) {
    list.forEach(it => {
      const box = document.createElement('div'); box.className = 'lb-item';
      const view = document.createElement('div'); view.className = 'lb-img';
      view.style.backgroundImage = `url("${it.src}")`;
      box.appendChild(view); strip.appendChild(box);
      const rec = { box, view, src: it.src, im: null, cw: 0, ch: 0 };
      lbItems.push(rec);
      if (lbSize.has(it.src)) return;
      /* Image 对象只用于读取原始尺寸 / 解码状态，不进 DOM */
      const im = new Image(); im.decoding = 'async'; rec.im = im;
      im.onload = () => {
        lbSize.set(rec.src, [im.naturalWidth, im.naturalHeight]);
        try { im.decode && im.decode().catch(() => {}); } catch {}
        if (!lightbox.classList.contains('ready')) { if (allDone()) lbReveal(); return; }
        if (!drag) lbShow(lbV, false);   /* 尺寸到位后静默校正，不做动画 */
      };
      im.onerror = () => { if (!lightbox.classList.contains('ready') && allDone()) lbReveal(); };
      im.src = it.src;
    });
  }
}

/* dx：拖拽中的实时位移。按"离当前图的距离"依次向两侧累加摆放，距离不取模 */
function lbLayout(animate = true, dx = 0, force = false) {
  if (!lbItems.length) return;
  const vw = innerWidth, vh = innerHeight;
  const maxW = Math.min(vw * .72, 980), maxH = vh * .82;
  const m = lbItems.length;
  const w = new Array(m);
  lbItems.forEach((it, j) => {
    const s = lbSize.get(it.src);
    let cw, ch;
    if (s) { const k = Math.min(1, maxW / s[0], maxH / s[1]); cw = s[0] * k; ch = s[1] * k; }
    else { cw = Math.min(maxW, 720) * .8; ch = cw * .8; }
    w[j] = cw;
    if (it.cw !== cw || it.ch !== ch) {
      it.cw = cw; it.ch = ch;
      it.view.style.width = cw + 'px'; it.view.style.height = ch + 'px';
      if (s) it.view.style.aspectRatio = `${s[0]} / ${s[1]}`;
    }
  });
  const pos = new Array(m);
  pos[lbV] = 0;
  for (const dir of [1, -1]) {
    let x = 0, prev = w[lbV];
    for (let d = 1; ; d++) {
      const j = lbV + dir * d;
      if (j < 0 || j >= m) break;
      const cur = w[j] * LB_SIDE;
      x += prev / 2 + cur / 2 + LB_GAP;
      pos[j] = dir * x;
      prev = cur;
    }
  }
  lbPos = pos;
  const s1 = m > 1 ? Math.abs(pos[lbV + 1] ?? pos[lbV - 1]) || 1 : 1;
  // 打开后 0.9 秒内由加载引起的重排不做动画；归位（force）永远无动画
  const still = force || ((!animate || performance.now() - lbOpenT < 900) && !drag);
  if (still) lightbox.classList.add('noanim');
  lbItems.forEach((it, j) => {
    const x = pos[j] + dx;
    /* 位置必须始终更新；只是视野外的项不绘制（否则重新入屏时会从旧坐标动画飞过来） */
    it.box.style.visibility = Math.abs(x) > vw * 1.6 ? 'hidden' : '';
    const t = Math.max(0, Math.min(1, 1 - Math.abs(x) / s1));
    const on = j === lbV && !drag;
    it.box.classList.toggle('on', on);
    it.box.style.transform = `translate(-50%,-50%) translateX(${x}px) scale(${on ? 1 : LB_SIDE + (1 - LB_SIDE) * t})`;
    it.box.style.opacity = on ? 1 : LB_DIM + (1 - LB_DIM) * t;
  });
  if (still) { void strip.offsetHeight; lightbox.classList.remove('noanim'); }
}

/* 动画结束后，若虚拟位置已跑到两侧的重复组里，则平移回中间一组（位置等价，无动画） */
function lbRecenter(animate) {
  clearTimeout(lbSettle);
  const core = LB_CLONE * lbN;
  const inCore = () => { lbV = core + ((lbV % lbN) + lbN) % lbN; lbLayout(false, 0, true); };
  if (lbV >= core && lbV < core + lbN) return;
  /* animate 时先不动 lbV，等过渡结束再平移，避免这 500ms 内 lbV 与画面错位 */
  if (animate) { lbSettle = setTimeout(inCore, 500); return; }
  inCore();
}

function lbShow(i, animate = true) {
  if (!lbItems.length) return;
  lbV = Math.max(0, Math.min(lbItems.length - 1, i));
  const sz = lbSize.get(lbItems[lbV].src);
  lightbox.classList.toggle('long', !!(sz && sz[1] > sz[0] * 2.2));
  lightbox.scrollTop = 0;
  lbLayout(animate);
  lbRecenter(animate);
}
function lbStep(d) { lbShow(lbV + d); }
function closeLightbox() {
  if (!lightbox.open || lightbox.classList.contains('closing')) return;
  lightbox.classList.add('closing');
  let done = false;
  const finish = () => { if (done) return; done = true; lightbox.close(); lightbox.classList.remove('closing'); };
  lightbox.addEventListener('animationend', finish, { once: true });
  setTimeout(finish, 260);
}

function openLightbox() {
  lbOpenT = performance.now();
  lightbox.showModal();
  lightbox.classList.add('opening');
  lbHint.classList.remove('used');
  setTimeout(() => lightbox.classList.remove('opening'), 380);
  // 最多等 650ms：图片没全部到位也先淡入，后续到位的悄悄补位（无动画）
  lbRevealT = setTimeout(lbReveal, 650);
  // 图片尺寸都在缓存里（第二次打开）时不必等，下一拍直接摊好淡入
  if (lbItems.every(r => !r.im || r.im.complete)) { clearTimeout(lbRevealT); lbRevealT = setTimeout(lbReveal, 30); }
  document.body.style.overflow = 'hidden';
}
body.addEventListener('click', e => {
  const img = e.target.closest('.mb-gallery img');
  if (!img) return;
  const imgs = [...body.querySelectorAll('.mb-gallery img')];
  lbLoad(imgs.map(el => ({ src: el.src })));
  lbShow(LB_CLONE * imgs.length + imgs.indexOf(img), false);
  if (!lightbox.open) openLightbox();
});

/* 拖拽 / 触摸左右滑动 */
lightbox.addEventListener('pointerdown', e => {
  if (e.target.closest('.lb-close') || lightbox.classList.contains('long') || lbN < 2) return;
  if (drag) return;
  /* 阻止浏览器默认行为（选中文字 / 发起原生拖拽去搜索），否则拖拽会被系统接管而中断 */
  e.preventDefault();
  lbRecenter(false);
  drag = { x: e.clientX, t: performance.now(), dx: 0, vx: 0, moved: false, id: e.pointerId };
  lightbox.classList.add('dragging');
});
let lbRaf = 0;
window.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const now = performance.now(), dt = now - drag.t;
  const dx = e.clientX - drag.x;
  if (dt > 0) drag.vx = drag.vx * .7 + ((dx - drag.dx) / dt) * .3;
  drag.dx = dx; drag.t = now;
  /* 移动超过 5px 才捕获指针：保证松手在窗口外也能收到 pointerup，同时不影响未拖动时的点击 */
  if (!drag.moved && Math.abs(dx) > 5) {
    drag.moved = true;
    try { strip.setPointerCapture(e.pointerId); } catch {}
  }
  /* rAF 节流：一帧最多重排一次，避免高频 pointermove 造成渲染卡顿 */
  if (!lbRaf) lbRaf = requestAnimationFrame(() => { lbRaf = 0; if (drag) lbLayout(false, drag.dx); });
});
function lbEnd(e) {
  if (!drag) return;
  if (e && e.pointerId !== undefined && e.pointerId !== drag.id) return;
  const { dx, vx, moved } = drag;
  drag = null;
  cancelAnimationFrame(lbRaf); lbRaf = 0;
  lightbox.classList.remove('dragging');
  suppressClick = moved;
  setTimeout(() => { suppressClick = false; }, 50);
  if (!moved) { lbShow(lbV); return; }
  /* 步数按拖动方向那侧的邻居间距换算：左右邻居宽窄不同也对称 */
  const dir = dx < 0 ? 1 : -1;
  const s1 = Math.abs(lbPos[lbV + dir] ?? lbPos[lbV - dir]) || 1;
  let steps = -Math.round(dx / s1);
  if (steps === 0 && Math.abs(dx) > 10 && Math.abs(vx) > .35) steps = vx < 0 ? 1 : -1;
  if (steps) lbHint.classList.add('used');
  lbShow(lbV + steps);
}
window.addEventListener('pointerup', lbEnd);
window.addEventListener('pointercancel', lbEnd);
/* 禁掉 Chrome 触摸长按图片弹出的 Lens 浮层（会打断拖拽） */
lightbox.addEventListener('contextmenu', e => e.preventDefault());
lightbox.addEventListener('dragstart', e => e.preventDefault());

lightbox.addEventListener('click', e => {
  if (suppressClick) return;
  if (e.target.closest('.lb-close')) return closeLightbox();
  if (e.target.closest('.lb-hint')) return;
  const box = e.target.closest('.lb-item');
  if (box && !lightbox.classList.contains('long')) {
    const i = lbItems.findIndex(it => it.box === box);
    if (i >= 0 && i !== lbV) { lbHint.classList.add('used'); return lbShow(i); }
  }
  closeLightbox();
});
lightbox.addEventListener('cancel', e => { e.preventDefault(); closeLightbox(); });
lightbox.addEventListener('close', () => {
  lightbox.classList.remove('long', 'closing', 'opening', 'dragging', 'ready');
  drag = null; clearTimeout(lbSettle); clearTimeout(lbRevealT);
  if (!modal.open) document.body.style.overflow = '';
});


/* ===== Projects data (photos: exp/ = experience photos, media/ = account screenshots) ===== */
const PROJECTS = {
  intern: {
    title: '实习经历', en: 'Internships & Part-time', tag: '商业实战 · Pro',
    text: '对接外企甲方，负责海外 GEO 数字营销内容撰写与关键词矩阵搭建、内容迭代优化；另参与企业家 IP 打造项目，产出 IP 内容策划与宣传物料构思。',
    groups: [
      { sub: '', items: ['int-01-set','int-02-event','int-04-studio','int-05-vlog','int-06-desk','int-07-desk2'].map(n => ({ src: `assets/exp/${n}.jpg`, shot: n === 'int-05-vlog' })) },
      { sub: '兼职与活动执行', items: ['pt-01-booth','pt-02-cssa','pt-03-office'].map(n => ({ src: `assets/exp/${n}.jpg` })) }
    ]
  },
  media: {
    title: '自媒体运营', en: 'Social Media', tag: '运营 · Growth',
    text: '小红书多篇 10 万+ 爆款笔记，总共 3.8 万+ 点赞；抖音短视频；运营冷门游戏账号 1 万+ 播放、2500+ 获赞。用真实后台数据体现受众洞察与内容迭代能力。',
    groups: [
      { sub: '', items: [
        { src: 'assets/media/media-05-profile.jpg', shot: true }, { src: 'assets/media/media-06-milestone.jpg' },
        { src: 'assets/media/media-01-data.jpg', shot: true }, { src: 'assets/media/media-02-account.jpg', shot: true },
        { src: 'assets/media/media-03-notes.jpg', shot: true, wide: true }, { src: 'assets/media/media-04-overview.jpg', shot: true, wide: true },
        { src: 'assets/media/media-07-p04.jpg', wide: true }, { src: 'assets/media/media-08-p06.jpg', wide: true },
        { src: 'assets/media/media-09-p10.jpg', wide: true }
      ] }
    ]
  },
  org: {
    title: '部门任职', en: 'Student Organisations', tag: '组织 · Leadership',
    text: '创新创业协会宣传部副部长，负责物料统筹、宣传策划、团队协作与活动宣传落地；另参与校艺术团樱花音乐节的现场工作。',
    groups: [
      { sub: '', items: [
        { src: 'assets/exp/org-01-badge.jpg' }, { src: 'assets/exp/org-03-flyer.jpg' }, { src: 'assets/exp/org-02-video.jpg', shot: true },
        { src: 'assets/exp/org-08-news.jpg' }, { src: 'assets/exp/org-04-host.jpg' }
      ] },
      { sub: '心理班会', items: [{ src: 'assets/exp/org-07-banhui.jpg' }] },
      { sub: '樱花音乐节场务', items: ['org-06-badge2','org-05-festival'].map(n => ({ src: `assets/exp/${n}.jpg` })) }
    ]
  }
};

document.querySelectorAll('.pcard').forEach(card => {
  const openPhotos = () => {
    const p = PROJECTS[card.dataset.proj];
    if (!p) return;
    lbLoad(p.groups.flatMap(g => g.items.map(it => ({ src: it.src }))));
    lbShow(0, false);
    if (!lightbox.open) openLightbox();
  };
  const triggers = card.querySelectorAll('.pcard-img, .more');
  triggers.forEach(el => {
    el.addEventListener('click', openPhotos);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhotos(); } });
  });
});

/* ===== Header / nav ===== */
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }));

/* ===== Reveal ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* 我的广告观：入场放大后亮光 siu 一次；此后每次鼠标经过再触发一次 */
const beliefCard = document.querySelector('.belief-card');
if (beliefCard && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    setTimeout(() => beliefCard.classList.add('shine', 'settled'), 850);
  }, { threshold: 0.45 }).observe(beliefCard);
  beliefCard.addEventListener('mouseenter', () => {
    if (!beliefCard.classList.contains('settled')) return;
    beliefCard.classList.add('reset');
    beliefCard.classList.remove('shine');
    void beliefCard.offsetWidth;
    beliefCard.classList.remove('reset');
    beliefCard.classList.add('shine');
  });
}

/* ===== About: contact pills (hover to peek, click to pin) ===== */
(() => {
  const info = document.getElementById('aboutInfo');
  const btns = [...document.querySelectorAll('#aboutPills button')];
  if (!info || !btns.length) return;
  const data = {
    email: '邮箱 Email：<a href="mailto:13715088616@163.com">13715088616@163.com</a>',
    wechat: '微信 WeChat：<b>LJX258818067</b>',
    base: '所在地 Based in：<b>深圳 · 长沙 Shenzhen · Changsha</b>'
  };
  let pinned = null;
  const paint = k => {
    btns.forEach(b => b.classList.toggle('on', b.dataset.k === k));
    info.innerHTML = k ? data[k] : '';
    info.classList.toggle('show', !!k);
  };
  btns.forEach(b => {
    const k = b.dataset.k;
    b.addEventListener('mouseenter', () => paint(k));
    b.addEventListener('mouseleave', () => paint(pinned));
    b.addEventListener('click', () => { pinned = (pinned === k) ? null : k; paint(pinned); });
  });
})();

/* ===== Honors: hover pill to peek certificate ===== */
(() => {
  const pills = [...document.querySelectorAll('.pill[data-img]')];
  if (!pills.length) return;
  const peek = document.createElement('div');
  peek.className = 'pill-peek';
  document.body.appendChild(peek);
  const ratio = {};
  let hideTimer = null;
  const place = p => {
    const r = p.getBoundingClientRect();
    const w = peek.offsetWidth || 300;
    const h = peek.offsetHeight || 300;
    let x = r.left + r.width / 2 - w / 2;
    x = Math.min(Math.max(16, x), innerWidth - w - 16);
    let y = r.top - h - 14;
    y = Math.max(16, y);
    peek.style.left = x + 'px';
    peek.style.top = y + 'px';
  };
  pills.forEach(p => {
    p.dataset.img.split('|').forEach(s => {
      const i = new Image();
      i.onload = () => { ratio[s] = i.naturalWidth / i.naturalHeight; };
      i.src = s;
    });
    p.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);
      peek.classList.remove('show');
      void peek.offsetWidth;
      peek.innerHTML = p.dataset.img.split('|').map(s =>
        `<img src="${s}"${(ratio[s] || 0) > 2.2 ? ' class="wide"' : ''} alt="奖状">`).join('');
      peek.classList.add('show');
      place(p);
      peek.querySelectorAll('img').forEach(im => { im.onload = () => place(p); });
    });
    p.addEventListener('mousemove', () => place(p));
    p.addEventListener('mouseleave', () => {
      hideTimer = setTimeout(() => peek.classList.remove('show'), 60);
    });
  });
})();

/* ===== Email 按钮：mailto 跳转 + 复制邮箱反馈 ===== */
(() => {
  const toast = document.createElement('div');
  toast.className = 'copy-toast';
  document.body.appendChild(toast);
  let t = null;
  const show = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
    a.addEventListener('click', () => {
      const addr = a.getAttribute('href').replace('mailto:', '');
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(addr)
          .then(() => show('邮箱已复制：' + addr))
          .catch(() => {});
      }
    });
  });
})();
