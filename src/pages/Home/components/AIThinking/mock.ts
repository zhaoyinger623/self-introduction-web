export type AIPrinciple = {
  id: string;
  index: string;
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
  eyebrow: "AI Thinking & Frontier Radar",
  title: "我对 AI 的理解，与持续追踪的前沿动向",
  lead: "不只把 AI 当作提效工具，而是从产品定义、Agent 架构到前端交互重新思考软件形态——持续跟踪行业最新范式演进，并在真实业务中验证落地边界。",
};

export const aiPrinciples: AIPrinciple[] = [
  {
    id: "intent-orchestration",
    index: "01",
    title: "意图分层与编排权衡",
    subtitle: "不是所有场景都要上复杂 Agent",
    insight:
      "借鉴 Claude / Claude Code「意图优先」的设计哲学：入口先做意图识别与复杂度分流——简单问题直出降延迟，复杂长链路再根据可审计性在 ReAct 与 Plan-and-Execute 间做取舍，避免过度编排带来的延迟与失控。",
    practice: "已落地于价值投资多 Agent 投研系统（主 Agent 汇总 + 质疑校准 Agent 纠偏）",
  },
  {
    id: "observability-trust",
    index: "02",
    title: "从「黑盒生成」到「过程可观测」",
    subtitle: "AI 产品的核心壁垒是用户信任",
    insight:
      "大模型长链路天然存在输出波动，前端与产品设计的关键是把推理过程、工具调用和分段结果通过统一 SSE 协议可视化，并结合状态机落库与人机审核节点（Human-in-the-loop），让每一步可解释、可中断、可复盘。",
    practice: "统一 SSE 事件语义与 PC/iOS 双端进度视图，显著降低分析任务黑盒感",
  },
  {
    id: "context-engineering",
    index: "03",
    title: "上下文工程与人机协作重构",
    subtitle: "代码生成廉价化后，规范与上下文即护城河",
    insight:
      "AI Coding 普及后，工程瓶颈从“写代码的速度”转向“上下文质量、架构边界与验收口径”。通过 Spec 驱动、组件契约与自动化文档，让人与 AI 共享同一份精确上下文，才能实现稳定可持续的团队级提效。",
    practice: "落地 Rspress 自动化组件文档与 AI 研发提效实践，获 2024 年度 AI 创新一等奖",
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
  subtitle: "长期关注一线模型能力演进、Agent 工程实践与 AI-Native 交互创新，形成一手判断而非概念复述。",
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
