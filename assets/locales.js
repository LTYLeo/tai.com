/* ==========================================================================
   Chinese copy for every page.

   Only Chinese is stored. The English lives in the HTML and is restored from
   there when the reader switches back, so a phrase can never exist in two
   versions that disagree.

   Keys are grouped by page: nav.*, hero.*, news.*, and per-article prefixes.
   ========================================================================== */

window.TAI_I18N = {
    zh: {
        /* ── Shared ─────────────────────────────────────────────── */
        "tagline": "构建智能的未来",
        "learn_more": "了解更多 →",
        "read_more": "阅读全文 →",
        "back": "← 返回",
        "badge.new": "新",

        /* ── Navigation ─────────────────────────────────────────── */
        "nav.home": "首页",
        "nav.products": "产品",
        "nav.research": "研究",
        "nav.news": "动态",
        "nav.leadership": "领导层",
        "nav.careers": "加入我们",
        "careers.form.title": "或者直接填表投递",
        "careers.form.note": "申请表在开发者平台，提交后直接进我们的后端。",
        "careers.form.btn": "打开申请表 →",
        "careers.j0.title": "AI 产品与工程全栈工程师",
        "careers.j0.body": "主导 TAI Teens 移动端 / Web 端的前后端开发，打通模型推理 API、用户计费系统（支付接口 / 兑换码）与前端交互界面的完整闭环。",
        "careers.j0.p0": "精通至少一门后端语言（Python / Node.js），熟悉前端框架（React / Vue）",
        "careers.j0.p1": "有独立开发并上线的完整 C 端产品经验",
        "careers.j0.p2": "具备极强的排雷能力，遇到服务器宕机或支付回调失败能快速冷静解决",
        "careers.j1.title": "模型对齐与数据策略研究员",
        "careers.j1.body": "设计高质量对话数据管线，主导 SFT 与 LoRA 微调；重点负责「安全护栏」与「情感人设」的对齐，解决大模型在长上下文中的「逻辑空转」与「遗忘」问题。",
        "careers.j1.p0": "熟悉 LLM 后训练流程（SFT / DPO / RLHF），熟练使用 HuggingFace / PEFT 等工具",
        "careers.j1.p1": "对数据极度敏感，能从几百条对话中抓出模型的「模板化」趋势",
        "careers.j1.p2": "能写脚本自动化清洗与生成合成数据",
        "careers.j2.title": "AI 系统与推理优化工程师",
        "careers.j2.body": "搭建并维护团队的推理基础设施。针对 4B 级别模型进行量化（INT8 / INT4）、推理加速（vLLM / llama.cpp / MLX），探索模型在 Mac / 端侧的高效运行方案，用最抠门的算力成本跑出最丝滑的并发。",
        "careers.j2.p0": "熟悉底层计算机体系结构，了解 GPU / Apple Silicon 硬件特性",
        "careers.j2.p1": "有 CUDA 或 Metal 编程经验者极度加分",
        "careers.j2.p2": "有云平台弹性算力调度经验",
        "careers.j3.title": "多模态算法研究员",
        "careers.j3.body": "探索下一代视频与音频的联合生成架构。解决长时程视频生成中的「复制退化」与「闭环状态爆炸」问题。",
        "careers.j3.p0": "对 Diffusion 模型、自回归视频生成、世界模型（World Models）有深入理解",
        "careers.j3.p1": "熟悉光流预测、事件对齐、连续状态估计等底层数学原理",
        "careers.j3.p2": "能在算力极度受限的情况下，用小规模合成数据验证架构猜想",
        "careers.j4.title": "后训练工程师",
        "careers.j4.body": "在开源基座（如 Qwen、Llama）之上，进行极致的数据提纯和模型能力压榨。探索极低参数量（如 1B–4B）下，通过高效微调与偏好对齐，逼近大模型能力的工程路径。",
        "careers.j4.p0": "精通 LoRA / QLoRA 等 PEFT 技术，对灾难性遗忘、过拟合有实战解决经验",
        "careers.j4.p1": "理解大模型的能力边界，能够针对特定业务场景（如代码生成、逻辑推理）定制训练策略",
        "careers.j4.p2": "对算力成本极度敏感，擅长用最小的实验代价换出最优的收敛曲线",
        "careers.j5.title": "Frontier 前沿研究员",
        "careers.j5.body": "不局限于现有的 Scaling Law，探索通向下一代智能的新范式（如持续学习、模型自进化、循环架构、类脑计算等）。",
        "careers.j5.p0": "具备极强的批判性思维，敢于质疑当前主流深度学习的缺陷",
        "careers.j5.p1": "有扎实的数学 / 物理 / 认知科学基础",
        "careers.j5.p2": "愿意承担极高的研究风险，能对困难问题进行长期冲击",
        "careers.j5.p3": "如果你手头有自己「手搓」的、极具野心但可能还不完美的实验性项目，这正是我们想要的",
        "careers.title": "🚀 核心团队招募",
        "careers.sub": "寻找构建下一代智能的同行者",
        "careers.resp": "你将负责：",
        "careers.want": "我们希望你：",
        "careers.who.title": "我们是谁",
        "careers.who.body": "TAI Research 是一支由高中生创立、按顶级实验室标准运作的 AI 研究团队。我们没有千亿预算，也没有万卡集群。但我们有极其敏锐的算法直觉，以及用几块钱云算力跑出前沿架构（如我们近期刚完成的长视频闭环生成与情感陪伴模型）的实战能力。",
        "careers.real.title": "我们面临的现实",
        "careers.real.body": "算力有限，时间碎片化。所以我们需要你具备极强的自驱力，能单点破局。如果你不甘心只在大厂里当一颗调参的螺丝钉，想亲手从零到一参与定义一个 AI 产品的商业闭环，或者挑战底层智能的时间极限，欢迎加入我们。",
        "careers.roles": "💼 开放岗位",
        "careers.roles.note": "全职 / 兼职 / 远程灵活",
        "careers.wild.title": "🌟 特殊通道：「破局者」",
        "careers.wild.body": "如果你觉得上面的岗位都框不住你，请直接向我们投递你的 GitHub 主页、技术博客，或者任何能证明你技术狂热与极客精神的作品。",
        "careers.wild.note": "我们不在乎你的学历，只在乎你对智能的野心，以及你解决未知问题的决心。",
        "careers.apply": "📩 如何加入",
        "careers.apply.how": "投递方式",
        "careers.apply.where": "工作地点",
        "careers.apply.where.v": "南京（支持部分时间远程 / 线上协作）",
        "careers.apply.attach": "附件要求",
        "careers.apply.attach.v": "简历（必填）+ 作品集 / GitHub 链接（可选，但如果你有，这会是你最强大的武器）",
        "nav.support": "支持",

        /* ── Home ───────────────────────────────────────────────── */
        "hero.title": "构建智能的未来。",
        "hero.body": "TAI Research 探索并研发服务于人类的人工智能系统。我们面向公众提供 AI 服务，也为社区构建、开源并发布研究预览。",
        "hero.cta1": "体验 Sigma",
        "hero.cta2": "浏览研究",

        "latest.label": "最新开源发布",
        "latest.badge": "首个安全模型",
        "latest.desc": "一个轻量的文本安全分类器 —— TAI Guardian 系列的首个模型。为 AI 对齐与内容安全从零构建。",

        "products.title": "产品",
        "products.sub": "从研究中落地的部署与演示。",
        "products.sigma": "展示 GTC 系列模型的对话式网站。你可以用账号访问不同模型，也可以直接开始使用。",
        "products.sigma_series": "领域专家模型：Sigma 五子棋、Sigma 绘画、Sigma 证明等。",
        "products.guardian": "面向内容审核与对齐的 AI 安全模型系列。从 GTC-Guard-0 开始，我们自底向上构建安全能力。",
        "products.view_all": "查看全部产品 →",

        "research.title": "研究",
        "research.sub": "公开的研究项目、论文与开源发布。",
        "research.gtc": "Generative Trained Core 家族 —— 从 GTC-1 到 GTC-2.5。模型卡与权重见 Hugging Face。",
        "research.tfmf": "我们的后训练模型线：基于成熟开源基础做适配与增强，而不是从零重造。",
        "research.guardian": "以安全为先的文本审核模型系列。GTC-Guard-0 是首个基线分类器，为可解释性与轻量部署而设计。",
        "research.view_all": "查看全部研究 →",

        "news.title": "动态",
        "news.view_all": "查看全部动态 →",
        "news.shift.title": "一次战略调整：从模型迭代，到基础研究",
        "news.shift.desc": "GTC 进入维护模式。我们的模型工作将由 TFMF 延续，核心精力转向长期基础研究。",
        "news.giants.title": "📜 巨人定律 (Giant's Law)",
        "res.giants.desc": "一条绕开算力军备竞赛的路径：极小的网络结构，通过数学映射获得远超自身体量的能力。",
        "news.gtc25.title": "🚀 GTC-2.5 与 GTC-2.5 mini 发布 —— 基础已定",
        "news.gtc25.desc": "我们很高兴宣布发布 GTC-2.5（4 亿参数）与 GTC-2.5 mini（6400 万参数）。这标志着「预览」时代的结束，以及更成熟的、面向产品的阶段开始。",
        "news.gtc25o.title": "🔄 GTC-2.5o 预览 —— 以全模态理解拓展边界",
        "news.gtc25o.desc": "我们兴奋地推出 GTC-2.5o，GTC 家族首个真正的多模态成员 —— 在统一模型中整合文本、图像与音频理解。",

        "dev.title": "开发者",
        "dev.sub": "工具、API 文档、SDK 与示例，帮助你集成我们的模型。",
        "dev.guard_api": "轻量安全分类器。可作为 LLM 应用的前置过滤。",
        "dev.get_started": "开始使用",
        "dev.oss_title": "开源",
        "dev.oss_desc": "全部公开仓库、模型卡与权重。欢迎贡献。",
        "dev.platform_title": "开发者平台",
        "dev.platform_desc": "API 密钥、用量面板与 TFMF 试玩场。",
        "dev.open": "打开",

        "support.title": "支持我们",
        "support.sub": "TAI Research 是一个学生组建的研究团队。你的支持帮助我们获取算力、加速研究。",
        "support.patron_title": "赞助者 — Pro",
        "support.patron_desc": "月度支持计划，获得更多额度与提前预览。",
        "support.afdian": "在爱发电支持",
        "support.contact_title": "联系我们",
        "support.email": "发邮件",

        /* ── News list page ─────────────────────────────────────── */
        "newspage.title": "动态",
        "newspage.sub": "来自 TAI Research 的最新进展、发布与公告。",

        /* ── Products page ──────────────────────────────────────── */
        "prodpage.title": "产品",
        "prodpage.sub": "我们的研究与工程落地成的产品与演示。",

        /* ── Research page ──────────────────────────────────────── */
        "respage.title": "研究",
        "respage.sub": "公开的研究工作、模型与开源发布。",

        /* ── Leadership page ────────────────────────────────────── */
        "leadpage.exec": "执行层",
        "leadpage.title": "领导层",
        "leadpage.sub": "引领 TAI Research 愿景、战略与长期基础研究的执行团队。",

        /* ── Strategic shift article ────────────────────────────── */
        "shift.title": "一次战略调整：从模型迭代，到基础研究",
        "shift.meta": "2026-10-17 · TAI Research",
        "shift.p1": "TAI Research 创立于一个简单的信念：智能应当可及，创新不应受年龄或规模的限制。过去一段时间里，我们在 GTC 这个名称下，训练并发布了一系列模型。它们验证了我们的训练链路，教会了我们如何交付产品，也为我们带来了第一批真实用户。它们完成了自己的使命。",
        "shift.p2": "但在这个过程中，我们也学到了重要的一课。在当前的格局下，做一个更好的基座模型，所需要的资源远远超出一个小型研究团队所能承担的范围。算力、数据、人才，都集中在少数人手中。按照他们的规则竞争，意味着跑一场我们赢不了的比赛 —— 更重要的是，那并不是我们该跑的比赛。",
        "shift.p3": "所以我们决定做一次主动的调整。",

        "shift.h.gtc": "GTC 系列：进入维护模式",
        "shift.p.gtc": "GTC 系列会继续存在，但它不再是我们关注的焦点。我们可能偶尔发布小的更新，但不会再开启新的版本号。这个系列已经完成了它的任务 —— 它证明了我们能造。现在，是时候去做更难的事了。",

        "shift.h.tfmf": "TFMF：新的模型线",
        "shift.p.tfmf1": "从现在起，我们的模型产品将统一归入 TFMF 系列。与 GTC 不同，TFMF 不再从零构建基座模型，而是基于成熟的开源基础，通过后训练、适配和产品集成，让它变得更好用。",
        "shift.p.tfmf2": "TFMF 会分代际演进：TFMF、TFMF 2、TFMF 3，以此类推。每一代都是能力、效率和实用性上的一步前进，而不是重复造轮子。",

        "shift.h.focus": "我们真正的重心：长期基础研究",
        "shift.p.focus1": "从基座模型的竞争中退后一步，是为了向前迈进到一个更有意义的方向。我们正在把核心精力转向长期基础研究 —— 那些还没有被挤满、还没有被解决、还没有被真正理解的领域。这些项目需要耐心、深度思考，以及在没有即时回报的情况下持续探索的意愿。它们才是 TAI Research 存在的理由。",
        "shift.p.focus2": "这些研究方向的具体内容，我们暂时无法分享。我们能说的是：它们指向真正重要的问题，而且需要时间。我们不追求速胜。我们在寻找下一个范式。",

        "shift.h.users": "这对我们的用户意味着什么",
        "shift.p.users": "如果你在使用我们的产品，今天几乎没有什么变化。你依赖的模型仍然可用，你使用的平台仍然正常。变化的是我们下一步的精力投向 —— 投向那些更深处的工作，它们最终会带来下一代智能，以及建立在其上的产品。",

        "shift.h.why": "关于我们为什么这样做",
        "shift.p.why1": "在这个领域里，追逐榜单、发布模型、优化关注度，都是很诱人的。我们做过其中一些。但关注度不等于进步。真正的进步，来自提出别人还没有提出的问题 —— 并且愿意花数年时间去寻找答案。",
        "shift.p.why2": "这就是我们选择做的事。",
        "shift.p.why3": "我们是一个小团队。我们没有无限的资源。但我们有一样重要的东西：选择自己道路的自由，以及走下去的耐心。",
        "shift.p.thanks": "感谢你与我们同行。",

        /* ── Giant's Law article ───────────────────────────────── */
        "giants.title": "<span class=\"title-emoji\">📜</span> 巨人定律 (Giant's Law)",
        "giants.meta": "2026-12-13 · TAI Research",

        "giants.h.intro": "引言：打破算力垄断的经验规律",
        "giants.p.intro": "在很长一段时间里，全球人工智能界都信奉着一个不可动摇的铁律：<strong>模型能力的上限，由算力的厚度决定。</strong>想要获得更聪明、更强大的智能，唯一的途径就是堆叠成千上万张显卡，进行漫长而昂贵的底层训练。",
        "giants.p.intro2": "但在近期的研究探索中，TAI Research 团队在极其复杂的网络空间里，发现了一个超越现有范式的经验规律。为了致敬那些在智能探索中走在前面的先驱，我们将其命名为——<strong>巨人定律 (Giant's Law)</strong>。",

        "giants.h.eq": "核心方程：一种全新的能力获取路径",
        "giants.p.eq": "巨人定律的内核可以浓缩为一个极其简洁的数学表达：",
        "giants.p.eq2": "这个方程代表着：<strong>智能系统获取高级能力的方式，不必然依赖于从头开始的漫长计算。</strong>只要我们找对了某种极其隐秘的数学映射方式，就能以极低的代价，让一个极其精简、高效的网络结构，瞬间获得超越其自身体量数倍的智能跃迁。",
        "giants.def.src": "源状态：已有网络里已经压缩好的参数。它是原料，不是答案。",
        "giants.def.phi": "映射算子。这是整个方程里唯一的未知项，也是我们唯一不公开的部分。",
        "giants.def.final": "目标状态：映射之后得到的东西。它比源状态更小，分数却更高。",
        "giants.figsrc": "../assets/figures/giants-law-zh.svg",

        "giants.h.data": "实证数据：数学不会撒谎",
        "giants.p.data": "为了让「巨人定律」不仅停留在理论猜想层面，我们在完全封闭的严格留出集（Hold-out Set）上，进行了极其严苛的对照与消融实验。以下是部分可以公开的验证数据：",
        "giants.fig": "按代际划分的能力位置。Model 2 为同一规律下的预测。",
        "giants.d1": "<strong>越过传统天花板。</strong>在我们的测试中，基于该定律的系统，其核心指标（top-1）达到了 <strong>19.73%</strong>。这直接越过了传统方法中经典的线性极限天花板（14.06%）。这意味着，它获取的是真实的、非线性的能力跃迁。",
        "giants.d2": "<strong>证伪随机性假象。</strong>为了证明这不是一种虚假的数据管道假象，我们进行了极其严苛的对照组测试：如果是随机方式，指标只有 1.6%；如果是随机参数，指标更是骤降至 0.05%。<strong>19.73% 的结果证明了，这是一种真实存在的、可以被数学规律捕捉的跃迁。</strong>",
        "giants.d3": "<strong>极致的状态压缩。</strong>在长上下文和极限推理场景中，该定律展现出了极其恐怖的效率。原本需要占用 <strong>631 GB</strong> 物理空间的运行状态，经过该规律转化后，仅需 <strong>0.63 MB</strong> 即可维持。实现了约<strong>百万倍的体积压缩</strong>，彻底打破了传统的显存与带宽瓶颈。",
        "giants.d4": "<strong>深度思考的旋钮。</strong>在获得基础能力跃迁后，系统还可以通过调节内部的计算深度（如增加思考步数），让指标再获得 <strong>21.8%</strong> 的提升。这意味着，我们可以按需压榨它的智力极限。",

        "giants.h.end": "结语：站在巨人的肩膀上",
        "giants.p.end1": "「巨人定律」的发现，意味着 TAI Research 在通向未来智能的道路上，找到了一条绕开「算力军备竞赛」的捷径。",
        "giants.p.end2": "它证明了：<strong>真正的智能突破，不仅来源于蛮力计算，更来源于对底层数学之美的洞察。</strong>未来，模型能力的飞速提升，或许将不再依赖于 GPU 的轰鸣，而是依赖于我们对这一定律的持续验证。",


        /* ── Products page ─────────────────────────────────────── */
        "prod.sigma": "展示 GTC 系列模型的对话式网站。可直接使用，也可登录以保留历史。",
        "prod.guardian": "AI 安全模型系列：GTC-Guard-0 轻量文本分类器，用于内容审核。",
        "prod.gtc": "Generative Trained Core 家族：GTC-1、GTC-2、GTC-2.5 与 GTC-2.5V（视觉语言）。现已进入维护模式。",
        "prod.tfmf": "我们的后训练模型线，通过开发者平台提供服务。TFMF 按代际演进，而不是从零重造。",

        /* ── Research page ─────────────────────────────────────── */
        "res.shift.desc": "GTC 进入维护模式；我们的模型工作由 TFMF 延续，核心精力转向长期基础研究。",
        "res.tfmf.desc": "基于成熟开源基础的后训练模型线。通过开发者平台交付，按代际演进：TFMF、TFMF 2、TFMF 3。",
        "res.gtc25.desc": "4 亿参数、可用于生产的基座模型，以及轻量的 6400 万参数开源版本。验证了从数据到部署的完整训练链路。",
        "res.gtc25o.desc": "GTC 家族首个真正的多模态模型。视觉与音频编码器配合 0.1B 主干，支持图像描述、VQA、音频理解与跨模态推理。",
        "res.gtc25v.desc": "TAI Research 首个视觉语言模型。6400 万参数，视觉编码器加纯解码主干：图像描述、VQA 与文字识别。",
        "res.gtc25p.desc": "首个对话式基座模型。6400 万参数，基于 MiniMind 构建，展示对话、知识检索与代码生成能力。",
        "res.guard.desc": "轻量文本安全分类器，TAI Guardian 系列的首个模型，为 AI 对齐与内容安全而构建。",

        /* ── Leadership page ───────────────────────────────────── */


        /* ── Leadership page ───────────────────────────────────── */
        "lead.name0": "李天祎",
        "lead.role0": "创始人兼首席执行官（CEO）",
        "lead.bio0": "主导 TAI Research 的整体愿景与战略。负责长期基础研究，并推动公司的技术方向。",
        "lead.name1": "王正明",
        "lead.role1": "首席技术官（CTO）",
        "lead.bio1": "主导技术开发与工程执行。负责长期基础研究，以及支撑所有 TAI 项目的技术基础设施。",
        "lead.name2": "张一驰",
        "lead.role2": "首席后训练工程师",
        "lead.bio2": "主导模型后训练与对齐管线，通过强化学习与安全对齐，将预训练模型转化为可落地的实际能力。",
        "lead.name3": "杨元硕（休职）",
        "lead.role3": "首席研究官（CRO）",
        "lead.bio3": "主导研究战略与模型开发。负责长期基础研究，包括模型训练、数据集处理与 GTC 系列。",
        "lead.name4": "陆昱",
        "lead.role4": "首席产品官（CPO）",
        "lead.bio4": "主导产品开发与设计，将研究成果转化为可用的产品与平台。",
        "lead.name5": "王效一",
        "lead.role5": "软件工程副总裁",
        "lead.bio5": "主导软件架构、开发规范与技术治理。",

        "board.title": "董事会与治理架构",

        "board.intro": "TAI Research 实行“创始人核心领导”与“现代公司治理”相结合的结构。董事会作为最高决策机构，代表股东利益，监督并支持公司战略的落地。",

        "board.members": "董事会成员",

        "board.m0.name": "郝鸣琦婷 (Hao Mingqiting)",

        "board.m0.role": "董事 / 法定代表人",

        "board.m0.bio": "作为公司的法定代表人与董事，负责公司法律主体的对外代表与合规监督，确保公司在快速研发的同时，始终符合商业与法律规范。",

        "board.m1.name": "李天祎 (Li Tianyi)",

        "board.m1.role": "创始人兼 CEO / 实际控制人",

        "board.m1.bio": "作为公司的实际控制人与战略制定者，主导公司的长期基础研究（如底层架构、AGI 范式）与前沿产品矩阵的落地，对公司的技术路线与商业方向拥有最终决策权。",

        "board.m2.name": "王堃旭 (Wang Kunxu)",

        "board.m2.role": "董事 / 早期投资人（B 股股东）",

        "board.m2.bio": "作为公司的早期投资方与董事，为公司提供早期资金支持与外部视角，参与重大战略决策，与创始团队共同承担创业风险。",

        "board.ack": "特别致谢与股权授予",

        "board.a0.name": "王正明 (Wang Zhengming)",

        "board.a0.role": "CTO / 核心初创成员",

        "board.a0.bio_html": "作为 TAI Research 的核心技术骨干与 CTO，王正明主导了公司多项关键底层工程与前沿架构的落地。为表彰其不可替代的长期技术贡献，公司已授予其 <strong>10% 的股权</strong>，以确立其作为核心初创成员的长期利益共享地位。",

        /* ── News list entries ─────────────────────────────────── */
        "news.shift.title": "一次战略调整：从模型迭代，到基础研究",
        "news.shift.desc": "GTC 进入维护模式。我们的模型工作将由 TFMF 延续，核心精力转向长期基础研究。",
        "news.n0.title": "🚀 GTC-2.5 与 GTC-2.5 mini 发布 —— 基础已定",
        "news.n0.desc": "我们很高兴发布 GTC-2.5 —— 目前最成熟、可用于生产的基座模型，以及面向社区的轻量开源版本 GTC-2.5 mini。",
        "news.n1.title": "🔄 GTC-2.5o 预览 —— 以全模态理解拓展边界",
        "news.n1.desc": "GTC 家族首个真正的多模态成员，在统一模型中整合文本、图像与音频理解。",
        "news.n2.title": "🖼️ GTC-2.5V 预览发布 —— TAI Research 首个视觉语言基座模型",
        "news.n2.desc": "我们的首个视觉语言模型，让模型能够看懂图像。",
        "news.n3.title": "🚀 GTC-2.5 预览发布 —— TAI Research 首个对话式基座模型",
        "news.n3.desc": "我们的首个对话式基座模型，也是后续 GTC-2.5 正式版的基础。",
        "news.n4.title": "🔥 GTC-Guard-0 发布 —— TAI Guardian 首个安全模型",
        "news.n4.desc": "TAI Guardian 系列的首个模型，一个轻量的文本安全分类器。",
        "news.n5.title": "Introducing Sigma！",
        "news.n5.desc": "经过一段休整，我们回来了。TAI Sigma Chat 更名为 Sigma。",
        "news.n6.title": "ESFT GTC-2 开源",
        "news.n6.desc": "沉寂一段时间后回归。权重与仓库已发布。",
        "news.n7.title": "Introducing Sigma Gobang 2！",
        "news.n7.desc": "上一版 Turbo 太慢，于是我们做了 Sigma Gobang 2。",
        "news.n8.title": "Introducing ESFT GTC-2！",
        "news.n8.desc": "基于 GTC-2 的早期监督微调版本，对话表现更好。",
        "news.n9.title": "Sigma Gobang Turbo 上线",
        "news.n9.desc": "改进了 Sigma 五子棋的算法，推出 Turbo 版本。",
        "news.n10.title": "Sigma 五子棋上线",
        "news.n10.desc": "现在可以在线玩 Sigma 五子棋了。",
        "news.n11.title": "面向开发者新增两个模型：GTC-2 Large mini 与 GTC-2 Large",
        "news.n11.desc": "可在 Hugging Face 下载这两个模型。",
        "news.n12.title": "TAI Sigma Chat 支持账号登录与对话记录",
        "news.n12.desc": "无需账号即可自由体验，也可以注册登录以保存对话。",
        "news.n13.title": "GTC-2 Large 基座模型发布",
        "news.n13.desc": "权重与仓库已发布，演示站开放公测。",
        "news.n14.title": "多模型切换上线",
        "news.n14.desc": "现在可以选择不同模型分别体验。",
        "news.n15.title": "Introducing TAI Sigma Chat！",
        "news.n15.desc": "立即开始使用我们的模型。",
    },

    /* Page titles, which have no element to carry a data-i18n attribute. */
    titles: {
        en: {
            "index": "TAI Research — Building the Future of Intelligence",
            "news": "News — TAI Research",
            "products": "Products — TAI Research",
            "research": "Research — TAI Research",
            "leadership": "Leadership — TAI Research",
            "shift": "A Strategic Shift — TAI Research",
            "giants": "Giant's Law — TAI Research",
            "gtc25": "GTC-2.5 — TAI Research",
            "gtc25o": "GTC-2.5o — TAI Research",
            "gtc25p": "GTC-2.5 Preview — TAI Research",
            "gtc25v": "GTC-2.5V Preview — TAI Research",
            "gtcseries": "GTC Series — TAI Research"
        },
        zh: {
            "index": "TAI Research — 构建智能的未来",
            "news": "动态 — TAI Research",
            "products": "产品 — TAI Research",
            "research": "研究 — TAI Research",
            "leadership": "领导层 — TAI Research",
            "shift": "一次战略调整 — TAI Research",
            "giants": "巨人定律 — TAI Research",
            "gtc25": "GTC-2.5 — TAI Research",
            "gtc25o": "GTC-2.5o — TAI Research",
            "gtc25p": "GTC-2.5 预览 — TAI Research",
            "gtc25v": "GTC-2.5V 预览 — TAI Research",
            "gtcseries": "GTC 系列 — TAI Research"
        }
    }
};
