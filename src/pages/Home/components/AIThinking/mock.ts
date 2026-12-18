export type AIPrinciple = {
  id: string;
  index: string;
  keyword: string;
  enLabel: string;
  title: string;
  subtitle: string;
  insight: string;
  practice: string;
};

export type RadarCategory = "all" | "agent" | "ux" | "engineering";

export type AIRadarItem = {
  id: string;
  topic: string;
  category: Exclude<RadarCategory, "all">;
  categoryLabel: string;
  status: "深度实践" | "持续跟踪" | "方案验证";
  takeaway: string;
  keywords: string[];
};

export const aiThinkingIntro = {
  eyebrow: "AI Thinking · Judgment & Taste",
  title: "我对 AI 的理解：判断力与品味，才是核心壁垒",
  lead: "大模型让写代码、画原型、做总结的成本一降再降。真正拉开差距的，不再是谁接了最新的模型，而是看清什么值得做的判断力，以及兼具产品洞察与 UI/UX 审美的品味。",
};

export const aiPrinciples: AIPrinciple[] = [
  {
    id: "ai-judgment",
    index: "01",
    keyword: "判断力",
    enLabel: "JUDGMENT",
    title: "划清“确定”与“自由”的边界",
    subtitle: "好的 AI 产品不是全自动黑盒，而是边界清晰的协作",
    insight:
      "大模型越来越强，一味追捧通用拆解反而容易做出同质化套壳。真正考验判断力的，是看清哪些核心主干必须用确定性流程守住底线，哪些节点留给 AI 自由发挥——既不跑偏，又能放大人的决策视野。",
    practice:
      "Alpha Insight 2.0：用固定审查流（DAG）锁住投资主干，节点内嵌 AI 自主推理，每一步清晰可追溯",
  },
  {
    id: "ai-taste",
    index: "02",
    keyword: "品味",
    enLabel: "TASTE & CRAFT",
    title: "产品直觉与 UI/UX 审美缺一不可",
    subtitle: "模型决定能力下限，产品与审美品味决定用户愿不愿意留下",
    insight:
      "AI 生成的界面千篇一律，把功能全塞进聊天框更是偷懒的设计。真正的品味体现在两面：产品上敢做减法，该用全景图表一眼看懂的绝不让人读三千字；UI/UX 上有审美洁癖，从排版留白、信息层级到交互细节，都打磨得克制而顺手。",
    practice:
      "Alpha Insight 2.0 专业金融终端与 Alaya 界面设计；独立产出 20+ 高保真 UX，界面美观度提升 70%",
  },
  {
    id: "ai-evolution",
    index: "03",
    keyword: "进化感",
    enLabel: "EVOLUTION",
    title: "紧盯一线，把前沿趋势内化成手艺",
    subtitle: "不复述概念，而是第一时间上手试水、验证真伪",
    insight:
      "AI 领域半年就是一个时代，很多最佳实践刚出现时并没有标准答案。我习惯紧盯一线动态并立刻在真实项目里验证——从多角色辩论、质疑校准到 LLM Wiki 与 MCP，有用的迅速内化，过时的果断迭代。",
    practice:
      "业余自研 Alaya 落地 LLM Wiki 与 MCP；主导前端 + AI 提效获 2024 AI 创新一等奖",
  },
];

export const radarCategories: { id: RadarCategory; label: string }[] = [
  { id: "all", label: "全部动向" },
  { id: "agent", label: "Agent 架构" },
  { id: "ux", label: "AI 交互范式" },
  { id: "engineering", label: "AI 工程提效" },
];

export const aiRadarMeta = {
  title: "AI 前沿动态追踪 · Frontier Radar",
  updatedAt: "Updated 2026.12",
  subtitle: "长期追踪一线模型演进、Agent 实践与 AI 交互创新，过滤概念噪音，沉淀能直接用在产品里的一手判断。",
};

export const aiRadarItems: AIRadarItem[] = [
  {
    id: "coding-agent",
    topic: "Coding Agent 与自主协作范式",
    category: "engineering",
    categoryLabel: "AI 工程提效",
    status: "深度实践",
    takeaway:
      "从单轮代码补全演进到 Claude Code / 多 Agent 自主规划与验证闭环，前端工程师的核心竞争力正转向问题拆解、上下文组织与质量门禁。",
    keywords: ["Claude Code", "Spec-Driven", "Multi-Agent Coding"],
  },
  {
    id: "mcp-tool-use",
    topic: "MCP 与标准化 Tool Use 生态",
    category: "agent",
    categoryLabel: "Agent 架构",
    status: "持续跟踪",
    takeaway:
      "工具协议标准化正在解耦模型与业务系统，让 Agent 安全、可控地接入企业内部数据源与工作流，大幅降低多系统集成胶水代码成本。",
    keywords: ["MCP", "Tool Use", "权限与沙箱"],
  },
  {
    id: "context-evals",
    topic: "Context Engineering 与 Agent Evals",
    category: "agent",
    categoryLabel: "Agent 架构",
    status: "方案验证",
    takeaway:
      "决定复杂 Agent 上限的往往不是换更贵的模型，而是动态上下文裁剪、记忆分层与可量化的评测集（Evals），让提示词与编排迭代可回归。",
    keywords: ["Context Window", "Memory", "Evals 评测"],
  },
  {
    id: "generative-ui",
    topic: "AI-Native 交互与 Generative UI",
    category: "ux",
    categoryLabel: "AI 交互范式",
    status: "深度实践",
    takeaway:
      "纯聊天框并非所有业务的最优解：结合流式结构化卡片、过程态可视化与可编辑中间产物，把“对话”无缝过渡到“工作台操作”才是产品落地的关键。",
    keywords: ["SSE 流式渲染", "过程可感", "Human-in-the-loop"],
  },
  {
    id: "plan-execute-state",
    topic: "长链路任务状态机与容错恢复",
    category: "agent",
    categoryLabel: "Agent 架构",
    status: "深度实践",
    takeaway:
      "生产级 Agent 必须具备断点续跑、周期调度与结果落库能力，将概率性的模型推理包裹在确定性的状态机与校验规则之中。",
    keywords: ["Plan-and-Execute", "状态机", "可审计"],
  },
  {
    id: "design-to-code",
    topic: "AI 驱动的「原型 → 设计 → 交付」闭环",
    category: "ux",
    categoryLabel: "AI 交互范式",
    status: "深度实践",
    takeaway:
      "用 AI 快速生成高保真交互原型替代静态 PRD，在需求评审期直接对齐真实交互与边界态，把跨角色沟通成本前移并压缩。",
    keywords: ["快速原型", "设计工程化", "闭环交付"],
  },
];
