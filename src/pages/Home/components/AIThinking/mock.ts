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
    id: "non-recursive-memory",
    index: "01",
    title: "非递归记忆与抗模型坍塌",
    subtitle: "解决 AI 知识库“易腐烂”的根本机制",
    insight:
      "无约束的 AI 摘要回流会导致幻觉累积与知识失真。通过「Raw Vault → 情景账本 → 人机隔离语义层 → 元简报」四层非递归记忆，配合半星异常门控与 Git 双栏 Diff 复核，在保证 0 递归污染的同时大幅降低人工评审疲劳。",
    practice: "已落地于 Alaya 团队外部大脑与 AI 投研知识引擎（配套 58 套自动化测试）",
  },
  {
    id: "observable-runtime",
    index: "02",
    title: "可观测多 Agent 运行时与容灾",
    subtitle: "把概率性的推理包裹在确定性工程之中",
    insight:
      "复杂长链路投研天然面临超时、波动与黑盒痛点。基于 Python/FastAPI + LangChain/Agno 构建可观测调度引擎，落地 SSE 流式进度、节点级超时断点、多模型路由与搜索自动降级，让每一步推理与工具调用可审计、可恢复。",
    practice: "已落地于 Alpha Insight 多 Agent 投研系统（50+ 垂直 Agent 稳定编排）",
  },
  {
    id: "mcp-and-ai-delivery",
    index: "03",
    title: "MCP 协议生态与 AI 全链路闭环",
    subtitle: "以协议解耦系统，用 AI 重构产研交付效率",
    insight:
      "通过 MCP 协议将内部知识库与 Agent 能力暴露给外部 AI 客户端（如 Historian 溯源与 Red Team 压测）；同时在研发侧打通「需求 → 原型 → UI → 全栈开发 → 运维 → 复盘」闭环，用自动化文档与回归测试守住质量门禁。",
    practice: "主导喜马拉雅前端 + AI 提效落地，获 2024 AI 创新一等奖，2026 晋升 AI 产品负责人",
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
