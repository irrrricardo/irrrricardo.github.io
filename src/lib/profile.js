export const profile = {
  name: 'Renxiang (Ricardo) Chu',
  shortName: 'Renxiang Chu',
  handle: 'irrrricardo',
  email: 'ricardo_chu@stu.pku.edu.cn',
  personalEmail: 'r1card0chu1208@gmail.com',
  wechat: 'CRX813655433',
  github: 'https://github.com/irrrricardo',
  linkedin: 'https://www.linkedin.com/in/renxiang-chu-386322333/',
  resume: '/resume',
  resumePdf: '/resume.pdf',
  location: { en: 'Peking University, Beijing', zh: '北京大学，北京' },
  affiliation: {
    en: 'Basic Medical Sciences, Peking University Health Science Center; Dual Degree in Economics, National School of Development',
    zh: '北京大学医学部基础医学专业；国家发展研究院经济学双学位',
  },
  status: { en: 'Basic Medical Sciences · Peking University', zh: '北京大学 · 基础医学' },
  headline: {
    en: 'My long-term goal is to build AI systems that understand, simulate, and design biological systems across molecular, cellular, and patient scales.',
    zh: '我希望构建能理解、模拟和设计生物系统的 AI，从分子、细胞一直延伸到患者个体。',
  },
  intro: {
    en: 'I’m an undergraduate at Peking University studying Basic Medical Sciences and Economics. In Meng Lu’s lab, I work on retinal aging and on how AI agents trace scientific claims back to the evidence behind them. I also intern at LattixOrigin and Huagai Capital.',
    zh: '我是储任翔，在北京大学读基础医学，同时修读经济学双学位。在卢萌老师的课题组，我研究视网膜衰老，也在做科研智能体的记忆系统，让智能体能追溯一项结论背后的证据。我还在格原万维和华盖资本实习。',
  },
  seeking: {
    en: 'Applying for Fall 2027 PhD programs in biomolecular design and AI for science',
    zh: '正在申请 2027 年秋季入学的博士项目，关注生物分子设计与 AI for Science',
  },
  phdIntent: {
    en: 'I’m applying for Fall 2027 PhD programs. I’d love to hear from people working on protein and RNA design with experimental feedback, or on reinforcement learning for scientific agents.',
    zh: '我正在申请 2027 年秋季入学的博士项目。很想认识做蛋白质和 RNA 设计、实验验证，或用强化学习训练科研智能体的朋友。',
  },
};

export const currentDirections = [
  {
    title: { en: 'Memory for AI co-scientists', zh: '科研智能体的记忆' },
    question: {
      en: 'When two papers disagree, can an agent find the experiments behind each claim and explain whether the new evidence changes its conclusion? I study this question with SciEngram.',
      zh: '两篇论文的结论相互矛盾时，智能体能否找到各自依据的实验，说明新证据是否足以改变原来的判断？这是我在 SciEngram 中研究的问题。',
    },
  },
  {
    title: { en: 'Single-cell data and virtual cells', zh: '单细胞数据与虚拟细胞' },
    question: {
      en: 'I’m exploring how an agent could compare a virtual cell’s response to a perturbation with single-cell measurements and decide which prediction to test next.',
      zh: '我在探索如何让智能体对照单细胞实测数据，检查虚拟细胞对扰动的预测，再决定下一步最值得验证什么。',
    },
  },
];

export const researchDirections = [
  {
    title: { en: 'Protein and RNA design', zh: '蛋白质与 RNA 设计' },
    description: {
      en: 'I want to design proteins, RNA, and other molecules for a specific function, then use experimental results from both successful and failed designs to improve the next round.',
      zh: '我想从需要实现的生物学功能出发，设计蛋白质、RNA 和其他分子，再把实验中成功和失败的结果都用来改进下一轮设计。',
    },
  },
  {
    title: { en: 'Reinforcement learning for scientific agents', zh: '用强化学习训练科研智能体' },
    description: {
      en: 'Can a language model learn to investigate a surprising result? I’m interested in how to reward an early decision that only proves useful several experiments later.',
      zh: '遇到意料之外的结果，语言模型能否学会追问原因？我尤其关心，某个决定的价值要到几轮实验后才显现时，如何通过强化学习让模型从中学到经验。',
    },
  },
  {
    title: { en: 'From molecules to cells and tissues', zh: '从分子到细胞与组织' },
    description: {
      en: 'A molecule can have different effects in different cell types. I want to understand which features of a cell’s state help predict that response and how those responses shape tissue function.',
      zh: '同一个分子作用于不同类型的细胞，效果可能很不一样。我想研究哪些细胞状态有助于预测这种差异，以及这些反应如何影响组织功能。',
    },
  },
  {
    title: { en: 'Patient trajectories and virtual trials', zh: '患者轨迹与虚拟试验' },
    description: {
      en: 'I’m interested in when simulations based on patient records can reproduce the differences between treatment groups observed in randomized trials.',
      zh: '我关心的是，用病历数据训练的模型，在什么条件下能够重现随机对照试验中不同治疗组之间的差异。',
    },
  },
];

export const researchApproach = [
  {
    title: { en: 'What did the model learn?', zh: '模型究竟学到了什么？' },
    body: {
      en: 'In PODE, I compared features learned from retinal images with clinical measurements such as blood pressure and creatinine.',
      zh: '在 PODE 中，我把模型从眼底照片里学到的特征与血压、肌酐等临床指标逐一对照。',
    },
  },
  {
    title: { en: 'Where did the claim come from?', zh: '结论的依据在哪里？' },
    body: {
      en: 'In SciEngram, I test whether an agent can trace a claim to the right paper and identify later findings that challenge it.',
      zh: '在 SciEngram 中，我测试智能体能否追溯结论的出处，并找出后来对这一结论提出挑战的研究。',
    },
  },
  {
    title: { en: 'Does the simulation agree with a trial?', zh: '模拟结果与真实试验相符吗？' },
    body: {
      en: 'For our clinical world model, I looked for randomized trials that could serve as independent checks on simulated treatment effects.',
      zh: '在临床世界模型项目中，我筛选合适的随机对照试验，用独立的试验结果检验模拟出的治疗效果。',
    },
  },
];

export const education = [
  {
    period: '2022 - 2027',
    title: { en: 'Bachelor of Medicine in Basic Medical Sciences', zh: '基础医学专业，医学学士' },
    place: { en: 'Peking University Health Science Center', zh: '北京大学医学部' },
    note: { en: 'Expected July 2027', zh: '预计 2027 年 7 月毕业' },
  },
  {
    period: '2023 - 2027',
    title: { en: 'Dual Degree in Economics', zh: '经济学双学位' },
    place: { en: 'National School of Development, Peking University', zh: '北京大学国家发展研究院' },
    note: { en: 'Second degree alongside Basic Medical Sciences', zh: '与基础医学专业同期修读' },
  },
];

export const researchExperience = [
  {
    period: { en: 'Sep 2024 – Jun 2027', zh: '2024.09 – 2027.06' },
    place: { en: 'Institute for Advanced Clinical Medicine, Peking University', zh: '北京大学临床医学高等研究院' },
    summary: {
      en: 'Research assistant with Meng Lu. I study retinal aging (PODE) and scientific memory for AI agents (SciEngram).',
      zh: '在卢萌老师课题组担任研究助理，研究视网膜衰老（PODE）和科研智能体的记忆（SciEngram）。',
    },
  },
  {
    period: { en: 'Mar 2026 – Jun 2027', zh: '2026.03 – 2027.06' },
    place: { en: 'School of Basic Medical Sciences, Peking University', zh: '北京大学基础医学院' },
    summary: {
      en: 'Undergraduate researcher with Guangxi Wang on cancer biomarkers. I also work on HistoSeek, co-supervised by Xiaofan Wei.',
      zh: '在王光熙老师指导下开展肿瘤生物标志物研究，也参与由 Xiaofan Wei 共同指导的组织学教学项目 HistoSeek。',
    },
  },
  {
    period: { en: 'Mar – Dec 2026', zh: '2026.03 – 2026.12' },
    place: { en: 'Khoury College of Computer Sciences, Northeastern University', zh: '美国东北大学 Khoury 计算机科学学院' },
    summary: {
      en: 'Remote research intern with Wengong Jin. I worked on clinical world models and their evaluation against randomized trials.',
      zh: '在 Wengong Jin 老师组里远程实习，参与临床世界模型研究，探索如何用随机对照试验检验模拟结果。',
    },
  },
  {
    period: { en: 'Sep 2023 – Aug 2024', zh: '2023.09 – 2024.08' },
    place: { en: 'Basic Medical Sciences Innovative Talent Program, Peking University', zh: '北京大学基础医学创新人才培养项目' },
    summary: {
      en: 'With Tingting Li, I used R and Python to study the composition of biomolecular condensates and the dynamics of phase separation.',
      zh: '在李婷婷老师指导下，用 R 和 Python 分析生物分子凝聚体的组成和相分离动力学。',
    },
  },
];

const podeRevision = { en: 'Revision requested by Advanced Science', zh: 'Advanced Science 返修中' };
const histoRevision = { en: 'Revision requested by npj Digital Medicine', zh: 'npj Digital Medicine 返修中' };
const frontierIR = { en: 'Accepted at the FrontierIR Workshop at AAAI 2027', zh: 'AAAI 2027 FrontierIR 工作坊已接收' };
const wmhs = { en: 'Accepted at the WMHS Workshop at NeurIPS 2026', zh: 'NeurIPS 2026 WMHS 工作坊已接收' };

export const projects = [
  {
    id: 'pode',
    title: 'PODE',
    eyebrow: { en: 'Retinal aging', zh: '视网膜衰老' },
    period: { en: '2024 – present', zh: '2024 年至今' },
    lab: { en: 'Meng Lu Lab · Peking University', zh: '北京大学临床医学高等研究院 · 卢萌课题组' },
    status: podeRevision,
    description: {
      en: 'We used clinical measurements to guide separate branches of a retinal age model. This let us examine how much of the age estimate was associated with blood pressure, kidney function, and other aspects of physiology.',
      zh: '我们用临床指标分别指导视网膜年龄模型的不同分支，分析年龄估计中有哪些信息与血压、肾功能等生理特征相关。',
    },
    question: {
      en: 'If two people have the same retinal age gap, do the same physiological signals explain it?',
      zh: '两个人的视网膜预测年龄与实际年龄相差一样多，背后的生理原因也一样吗？',
    },
    contribution: {
      en: 'I fine-tuned VisionFM, developed the teacher–student model, and compared the features learned by each branch with clinical measurements.',
      zh: '我微调了 VisionFM，开发了教师–学生模型，并将各分支学到的特征与临床指标对照分析。',
    },
    papers: [
      {
        title: 'Physiology-guided orthogonal disentanglement framework reveals heterogeneity in the retinal aging clock',
        status: podeRevision,
      },
      {
        title: 'Disentangling physiological heterogeneity in retinal aging using a deep learning-based biological age framework',
        status: { en: 'Earlier version on medRxiv · 2026', zh: '早期版本 · medRxiv 预印本 · 2026' },
        href: 'https://doi.org/10.64898/2026.02.13.26346265',
      },
    ],
    authorship: { en: 'Co-first author', zh: '共同第一作者' },
    links: [
      { label: { en: 'Code', zh: '代码' }, href: 'https://github.com/LuMengLab/PODE' },
      { label: { en: 'Weights', zh: '模型权重' }, href: 'https://huggingface.co/irrrricardo/PODE_Weights' },
    ],
    tags: { en: ['Retinal imaging', 'Biological age', 'VisionFM'], zh: ['眼底影像', '生物年龄', 'VisionFM'] },
  },
  {
    id: 'sciengram',
    title: 'SciEngram',
    eyebrow: { en: 'Scientific memory', zh: '科研智能体的记忆' },
    period: '2026',
    lab: { en: 'Meng Lu Lab · Peking University', zh: '北京大学临床医学高等研究院 · 卢萌课题组' },
    status: frontierIR,
    description: {
      en: 'SciEngram links claims to the evidence in individual papers. As new papers appear, an agent can revisit earlier conclusions, identify conflicting results, and show what changed its mind.',
      zh: 'SciEngram 把每个结论与论文中的证据关联起来。读到新论文时，智能体可以回看原来的判断，找出相互冲突的结果，并说明哪些证据改变了它的判断。',
    },
    question: {
      en: 'Can an agent revise a conclusion without losing track of why it reached it in the first place?',
      zh: '智能体修正结论后，还能说清楚当初为什么会得出那个结论吗？',
    },
    contribution: {
      en: 'I designed the memory system and benchmark, then compared it with long-context models, retrieval-augmented generation, and general-purpose memory systems.',
      zh: '我设计了记忆系统和评测基准，并与长上下文模型、检索增强生成和通用记忆系统做了对比。',
    },
    papers: [
      {
        title: 'SciEngram: Evidence-grounded scientific memory for cumulative research reasoning',
        status: { en: 'Full manuscript submitted to ICLR 2027', zh: '主稿已投稿至 ICLR 2027' },
      },
      {
        title: 'SciEngram: Traceable Evidence Retrieval from Evolving Scientific Literature',
        status: frontierIR,
      },
    ],
    authorship: { en: 'Co-first author of the full manuscript', zh: '主稿共同第一作者' },
    links: [
      { label: { en: 'Odracir · evidence extraction', zh: 'Odracir · 证据提取工具' }, href: 'https://github.com/irrrricardo/odracir' },
    ],
    tags: { en: ['AI co-scientist', 'Evidence retrieval', 'Memory'], zh: ['科研智能体', '证据检索', '记忆'] },
  },
  {
    id: 'biomarkers',
    title: { en: 'AI Co-Scientist for Biomarker Discovery', zh: '科研智能体与肿瘤标志物发现' },
    eyebrow: { en: 'Multi-omics', zh: '多组学' },
    period: { en: '2026 – present', zh: '2026 年至今' },
    lab: { en: 'School of Basic Medical Sciences · Peking University', zh: '北京大学基础医学院 · 王光熙课题组' },
    status: { en: 'Ongoing research', zh: '研究进行中' },
    description: {
      en: 'We are building a workflow that uses several types of molecular data to identify candidate cancer biomarkers.',
      zh: '我们正在搭建一套分析流程，结合不同类型的组学数据，筛选候选肿瘤生物标志物。',
    },
    question: {
      en: 'How can we make a search for biomarkers reproducible across different datasets?',
      zh: '换一套数据之后，怎样复现之前筛选标志物的过程？',
    },
    contribution: {
      en: 'I built machine learning and deep learning models and automated the steps for running them on multi-omics data.',
      zh: '我开发了用于多组学分析的机器学习和深度学习模型，并将运行模型的步骤自动化。',
    },
    links: [],
    tags: { en: ['Multi-omics', 'Biomarkers', 'Oncology'], zh: ['多组学', '生物标志物', '肿瘤学'] },
  },
  {
    id: 'clinical-world-models',
    title: 'One Patient, Two Futures',
    eyebrow: { en: 'Clinical world models', zh: '临床世界模型' },
    period: '2026',
    lab: { en: 'Northeastern University · Massachusetts General Hospital', zh: '美国东北大学 · 麻省总医院' },
    status: wmhs,
    description: {
      en: 'We used intensive care records to simulate how a patient’s condition might evolve under different treatment strategies. We compared the simulated differences between groups with results from a randomized trial.',
      zh: '我们用重症监护病历模拟同一位患者在不同治疗方案下的病情变化，再将模拟出的组间差异与随机对照试验的结果比较。',
    },
    question: {
      en: 'Can a model trained on observational data reproduce treatment effects measured in a randomized trial?',
      zh: '在观察性数据上训练的模型，能否重现随机对照试验测得的治疗效果？',
    },
    contribution: {
      en: 'I proposed using randomized trials to evaluate the model’s counterfactual predictions, screened trials, and contributed to causal tracing and model evaluation.',
      zh: '我提出用随机对照试验评估模型的反事实预测，筛选了合适的试验，并参与因果追踪和模型评估。',
    },
    papers: [
      {
        title: 'One Patient, Two Futures: World Models for Clinical Trial Simulation',
        status: wmhs,
        href: 'https://openreview.net/forum?id=79pYt4k5ii',
      },
    ],
    authorship: { en: 'Co-author', zh: '共同作者' },
    links: [
      { label: { en: 'Workshop listing', zh: '工作坊收录页' }, href: 'https://wmhs-neurips.github.io/WMHS/posters.html#paper-107' },
    ],
    tags: { en: ['World models', 'MIMIC-IV', 'Virtual trials'], zh: ['世界模型', 'MIMIC-IV', '虚拟试验'] },
  },
  {
    id: 'histoseek',
    title: 'HistoSeek',
    eyebrow: { en: 'Histology education', zh: '组织学教学' },
    period: '2026',
    lab: { en: 'School of Basic Medical Sciences · Peking University', zh: '北京大学基础医学院' },
    status: histoRevision,
    description: {
      en: 'HistoSeek pairs image recognition with hints written by histology instructors. Students practice locating structures on a slide and get feedback on where to look next.',
      zh: 'HistoSeek 将图像识别和组织学老师编写的提示结合起来。学生在切片上练习定位组织结构，遇到困难时可以得到下一步观察的线索。',
    },
    question: {
      en: 'How can feedback help students find a structure on a slide for themselves?',
      zh: '怎样给出提示，才能帮助学生自己在切片上找到目标结构？',
    },
    contribution: {
      en: 'I helped design and build the platform and evaluate it in an undergraduate histology course.',
      zh: '我参与了平台的设计与开发，并在本科组织学课程中评估了实际教学效果。',
    },
    papers: [
      {
        title: 'HistoSeek links histology image recognition to teacher-authored formative guidance',
        status: histoRevision,
      },
    ],
    authorship: { en: 'Co-first author', zh: '共同第一作者' },
    links: [],
    tags: { en: ['Histology', 'Medical education', 'Computer vision'], zh: ['组织学', '医学教育', '计算机视觉'] },
  },
];

export const recentWork = projects.filter(({ id }) => ['sciengram', 'clinical-world-models'].includes(id));

export const collaborationTopics = [
  { en: 'Generative and predictive models for protein, RNA, and molecular design', zh: '面向蛋白质、RNA 与分子设计的生成和预测模型' },
  { en: 'Reinforcement learning for LLM agents in scientific discovery', zh: '用强化学习提升大语言模型智能体的科研能力' },
  { en: 'Multiscale modeling from molecular mechanisms to cellular and patient phenotypes', zh: '从分子机制到细胞与患者表型的多尺度建模' },
  { en: 'Biological simulation, perturbation modeling, and intervention design', zh: '生物系统模拟、扰动建模与干预设计' },
  { en: 'AI for Science venture investing, technical diligence, and startup strategy', zh: 'AI for Science 一级市场投资、技术尽调与初创公司策略' },
  { en: 'Research and internship opportunities with AI/AI4S startups and investment teams', zh: 'AI/AI4S 初创公司与投资团队的研究及实习机会' },
];

export const industryExperience = [
  {
    period: { en: 'Sep 2026 – Jan 2027', zh: '2026.09 – 2027.01' },
    role: { en: 'Venture Capital Intern', zh: '风险投资实习生' },
    place: { en: 'Huagai Capital · Medical Devices & Technology', zh: '华盖资本 · 医疗器械与科技组' },
    summary: {
      en: 'I research brain–computer interfaces and AI for biology, including drug discovery, virtual cells, lab automation, and DNA foundation models.',
      zh: '我关注脑机接口和 AI for Biology，做过药物发现、虚拟细胞、实验室自动化和 DNA 基础模型等方向的行业研究。',
    },
    detail: {
      en: 'I visit startups and interview founders about their technology, product plans, and routes to market.',
      zh: '我也参与初创公司的实地尽调，和创始人聊技术差异、产品计划和商业化路径。',
    },
  },
  {
    period: { en: '2026 – present', zh: '2026 年至今' },
    role: { en: 'Intern', zh: '实习生' },
    place: { en: 'LattixOrigin', zh: '格原万维 · LattixOrigin' },
    summary: {
      en: 'Alongside my research in Meng Lu’s lab, I work on multiscale foundation models of the human brain at LattixOrigin, an early-stage AI startup.',
      zh: '在卢萌老师课题组做研究的同时，我也在格原万维这家初创公司参与跨尺度人脑基础模型的研发。',
    },
  },
  {
    period: { en: 'Sep 2025 – Jan 2026', zh: '2025.09 – 2026.01' },
    role: { en: 'Clinical Clerkship', zh: '临床见习' },
    place: { en: 'Peking University First Hospital', zh: '北京大学第一医院' },
    summary: {
      en: 'I rotated through neurology, cardiology, endocrinology, gynecology, and pediatrics, observed surgeries, and took part in case presentations.',
      zh: '我在神经内科、心血管内科、内分泌科、妇科和儿科等科室轮转见习，观摩手术并参与病例汇报。',
    },
  },
];

export const teachingAndService = [
  {
    title: { en: 'HistoSeek in the classroom', zh: '组织学人工智能助学平台 HistoSeek 的构建与课堂应用探索' },
    body: {
      en: 'Our paper on building HistoSeek and using it in class won Second Prize in the 9th Peking University Innovative Teaching Paper Competition in 2026. I was a co-recipient.',
      zh: '2026 年，我和团队凭这篇教学论文共同获得北京大学第九届创新性教学论文评选二等奖。',
    },
    href: '/projects/#histoseek',
  },
  {
    title: { en: 'Mentoring high school students', zh: '高中生公益辅导' },
    body: {
      en: 'Since 2023, I’ve volunteered with students from several high schools, tutoring math, chemistry, and biology and helping them plan their studies and university applications.',
      zh: '从 2023 年起，我为多所中学的学生义务辅导数学、化学和生物，也和他们聊学业规划、选专业和升学。',
    },
  },
  {
    title: { en: 'Student fieldwork in Suzhou', zh: '苏州社会实践' },
    body: {
      en: 'I led a student group from the School of Basic Medical Sciences on visits to Soochow University and Kunshan Biomedical Industrial Park. We also met with the team at Synermore Biologic.',
      zh: '我担任北京大学基础医学院赴苏州社会实践团队长，组织同学走访苏州大学、昆山生物医药产业园，并与园区企业交流。',
    },
  },
];

export const beyondWork = [
  {
    number: '01',
    title: { en: 'Movement and the outdoors', zh: '运动与户外' },
    description: {
      en: 'Skiing, football, strength training, and hiking—activities that move at very different speeds but all clear the mind.',
      zh: '滑雪、足球、力量训练和徒步——节奏完全不同，却都能让头脑重新变得清楚。',
    },
  },
  {
    number: '02',
    title: { en: 'Music', zh: '音乐' },
    description: {
      en: 'I listen to pop, play piano, and sing bass and baritone in the Peking University Health Science Center a cappella ensemble.',
      zh: '喜欢流行音乐，也弹钢琴。我在北大医学部阿卡贝拉合唱团唱男低音和男中音，参加过校内外演出和公益活动。',
    },
  },
  {
    number: '03',
    title: { en: 'Reading and writing', zh: '阅读与写作' },
    description: {
      en: 'Literature, and occasional attempts at writing—enthusiasm still exceeds craft, which has not stopped me yet.',
      zh: '文学阅读，以及偶尔并不高明的创作；目前热情仍然明显多于技巧，但这还没有阻止我继续写。',
    },
  },
  {
    number: '04',
    title: { en: 'Around the table', zh: '餐桌周围' },
    description: {
      en: 'Cooking, trying new dishes, and the occasional good drink—preferably with an unhurried conversation.',
      zh: '做饭、尝试新的菜式，也喜欢偶尔喝一杯；如果还能配上一场不赶时间的谈话，就更好。',
    },
  },
];

export const writing = [
  {
    title: { en: 'Cash flows, expectations, and risk', zh: '现金流、预期与风险' },
    href: '/blog/cash-flows-expectations-and-risk',
    date: '2026-10-16',
    topic: { en: 'Course note', zh: '课程笔记' },
  },
  {
    title: { en: 'Changing fields without erasing the road behind', zh: '转向，不等于否定来路' },
    href: '/blog/changing-fields-without-erasing-the-past',
    date: '2026-10-09',
    topic: { en: 'Life', zh: '生活' },
  },
  {
    title: { en: 'Astrology as a language for uncertainty', zh: '把玄学当作一种面对不确定性的语言' },
    href: '/blog/astrology-as-a-language-for-uncertainty',
    date: '2026-10-05',
    topic: { en: 'Small mysticism', zh: '一点玄学' },
  },
];
