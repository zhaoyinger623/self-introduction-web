/**
 * 与 `Portfolio/index.tsx` 中 `projects[].id` 对齐；数据口径与最新简历完全一致。
 */

export type ProjectOutcome = {
  projectId: "alaya" | "value-invest" | "hr-workbench" | "flyblock";
  phase: string;
  timeline: string;
  highlights: string[];
  goal: string;
  context: string;
  myRole: string;
  actions: string[];
  outcome: string;
  ownership: string;
  tradeoff: string;
  reusability: string;
  outcomeTags: string[];
};

export const portfolioOutcomesIntro = {
  eyebrow: "Selected Work · Proof of Impact",
  titleLine1: "代表作品与架构落地，",
  titleAccent: "结果可量化、过程可复盘",
  lead: "精选 2023–2026 年主导或核心负责的 4 个代表性项目：覆盖 20+ 多智能体投研平台、LLM Wiki AI 知识引擎、HR 工作台 0→1 与飞块 1.0 × 2.0 企业级低代码平台。",
};

export const projectOutcomes: ProjectOutcome[] = [
  {
    projectId: "alaya",
    phase: "AI 知识引擎 · 0→1",
    timeline: "2026 – 至今",
    highlights: [
      "0 递归污染知识底座",
      "58 套自动化测试保障",
      "MCP Historian & Red Team",
    ],
    goal: "解决团队知识库“易腐烂”与“无约束 AI 摘要递归污染（模型坍塌）”痛点，构建可长期沉淀、可溯源的 AI 投研知识引擎。",
    context:
      "传统 RAG 与自由摘要在多轮迭代中易出现信息失真与幻觉回流；同时全量人工审核成本过高，亟需兼顾“高保真溯源”与“低评审疲劳”的架构方案。",
    myRole: "AI 产品负责人 / 架构与全栈设计",
    actions: [
      "设计四层非递归记忆架构（Raw Vault → 情景账本 → 人机隔离语义层 → 元简报）与四阶段多 Agent 夜间流水线，从机制上阻断 AI 摘要回流致幻。",
      "落地半星异常门控与 Git 双栏 Diff 复核工作流，在保障知识准确性的同时大幅缓解人工评审疲劳，配套 58 套自动化测试。",
      "独立完成产品/UI 与零构建全栈工作台（知识图谱、UUIDv7 双链、音视频/文档异步解析、双语对照与 Passkeys 认证），并基于 MCP 协议打造 Historian（溯源）与 Red Team（压测）伙伴。",
    ],
    outcome:
      "建成 0 递归污染的可溯源知识底座（58 套自动化测试全覆盖），打通多模态资料沉淀与外部 AI 客户端的 MCP 协同链路。",
    ownership:
      "独立主导产品定义、UI/UX 设计、四层记忆架构设计与全栈核心实现，拍板非递归隔离机制与 MCP 协议扩展方案。",
    tradeoff:
      "在“全自动摘要提速 vs. 知识保真度”的冲突下，坚持 Raw Vault 不可变底座与人机隔离语义层，用异常门控 + Git Diff 聚焦人工复核高风险变更。",
    reusability:
      "四层非递归记忆模型、夜间多 Agent 流水线及 MCP Historian/Red Team 架构可直接复用到任意研究型、知识密集型团队的外部大脑建设。",
    outcomeTags: ["非递归记忆", "MCP 协议", "知识图谱", "全栈自研"],
  },
  {
    projectId: "value-invest",
    phase: "多 Agent 投研平台 · v1.0 → v2.0",
    timeline: "2025 年底 1.0 → 2026 年中旬 2.0",
    highlights: [
      "v1.0 → v2.0 完整演进",
      "20+ 垂直投研 Agent 编排",
      "PC + iOS 100% 按期交付",
    ],
    goal: "在需求模糊且团队零 AI 经验背景下，从 0 到 1 搭建覆盖美/港/A 股的多智能体投研与价值投资系统，实现复杂分析可规划、可观测、可复盘。",
    context:
      "传统投研依赖人工串联，长链路推理易超时且黑盒感强；团队初期缺乏 AI 落地经验，跨 PC/iOS 双端交付存在路线失焦风险。",
    myRole: "产品负责人 / AI 架构与前端统筹",
    actions: [
      "主导澄清模糊需求、拍板大模型决策范式（意图识别分流 + 主/质疑 Agent 编排）并输出原型与 UI 设计，敏捷分工控期，实现 PC + iOS 双端 100% 按期交付。",
      "基于 Python/FastAPI + LangChain/Agno 构建可观测调度运行时：落地 SSE 流式进度、节点级超时断点、多模型路由与搜索自动降级及 MCP Server，支撑 20+ 垂直投研 Agent 稳定编排。",
      "统筹 React 18 + TS + Rsbuild + ECharts/ReactFlow 交付 40+ 页面全栈工作台与 Agent 治理中心，建立轨迹观测体系与单测回归保障。",
    ],
    outcome:
      "推动零 AI 经验团队 100% 按期完成 PC + iOS 双端上线；稳定运行 20+ 垂直投研 Agent 与 40+ 页面治理工作台，实现跨业务复用。",
    ownership:
      "我拍板大模型编排范式、任务状态机与双端交付节奏；亲自输出原型/UI 与核心前端治理工作台架构；统筹后端、iOS 与业务团队协同落地。",
    tradeoff:
      "在“自动化速度 vs. 长链路稳定性”冲突下，优先落地节点级超时断点、多模型路由降级与 SSE 过程可观测，把不确定性收敛到可控边界内。",
    reusability:
      "沉淀可观测 Agent 运行时、SSE 事件规范、ReactFlow 编排治理台与 MCP Server 能力，支持快速复制到其他分析型业务场景。",
    outcomeTags: ["20+ Agents", "FastAPI/Agno", "SSE 可观测", "PC+iOS"],
  },
  {
    projectId: "hr-workbench",
    phase: "企业级系统 · 0→1",
    timeline: "2024.01 – 2025.07",
    highlights: [
      "新版晋升获评“公司历史最佳”",
      "1 个月盘活停滞半年异动系统",
      "独立产出 20+ 高保真 UX",
    ],
    goal: "解决线下人才管理低效与不透明痛点；在缺少专职 UX 设计师且工期紧张的情况下，兼任技术、UX 与产品三重角色完成 HR 工作台 0→1 落地。",
    context:
      "异动系统因团队与业务方双重变动停滞半年；晋升系统模块复杂且无专职 UI，易导致体验割裂与联调返工。",
    myRole: "前端技术负责人 / UX 设计 / 产品方案设计",
    actions: [
      "1 个月内盘活停滞半年的异动系统：兼任技术与产品拆解跨部门需求与高频用户故事，用最小上线包打通 PC/移动端核心链路。",
      "自学 UX 独立产出 20+ 高保真设计图，统一晋升系统交互语言并封装高复用业务组件库，二期一次性全量验收当日上线。",
      "在多人协作阶段引入 Rspress 自动化组件文档脚本，提交代码即同步更新公共组件文档，治理重复封装与命名漂移。",
    ],
    outcome:
      "新版晋升系统获评“公司历史最佳”，异动系统 1 个月内恢复迭代并完成移动端 0→1 搭建，组件与文档体系在 HR/DSTE 场景持续复用。",
    ownership:
      "我拍板范围取舍与交付节奏；亲自承担 UX 高保真设计、核心复杂模块开发与跨部门口径对齐，确保无专职设计下的高质量交付。",
    tradeoff:
      "面对“工期紧 vs. 体验完整度”，先锁定评审与审批主链路并固化验收口径，非关键增强分期迭代，杜绝范围膨胀。",
    reusability:
      "沉淀高复用业务组件库、Rspress 组件文档自动化机制与“卡点诊断 → 口径对齐 → 最小上线包”救场推进模板。",
    outcomeTags: ["公司历史最佳", "兼任 UX/产品", "PC+移动端", "Rspress"],
  },
  {
    projectId: "flyblock",
    phase: "平台化重构 · 降本增效",
    timeline: "2023.07 – 2024.01",
    highlights: [
      "500+ 应用 · 1600+ 页面",
      "单页耗时天级→小时级",
      "节约约 400w 人力成本",
    ],
    goal: "针对原低代码平台组件残缺、UI 不统一与定制难痛点，主导企业级自研低代码平台重构，在信息安全约束下实现规模化降本增效。",
    context:
      "外采方案定制性与安全受限且长期成本高；既有内部平台难以覆盖复杂业务场景，业务研发重复造轮子严重。",
    myRole: "核心前端开发 / 平台架构与推广",
    actions: [
      "独立完成竞品与差距调研，提出「模块化 + 可视化配置」架构路线，定义 MVP 边界并完成核心引擎与前端架构落地。",
      "编写搭建指引与案例模板并跨团队宣讲推广，推动业务团队从“提需求排期”转向“自主可视化搭建”。",
    ],
    outcome:
      "平台稳定运行至今，赋能业务用户累计自助搭建 500+ 应用与 1600+ 页面，单页开发耗时由天级缩至小时级，保守估计节约约 400w 人力成本。",
    ownership:
      "独立提出架构方案并完成核心技术验证与前端落地，主导模板体系建设与跨团队推广赋能。",
    tradeoff:
      "在“平台通用性 vs. 场景定制”之间，抽象通用渲染与配置底座并预留扩展插槽，避免早期过度定制拖垮维护成本。",
    reusability:
      "形成低代码平台能力分层、组件规范与模板化推广方法论，稳定支撑公司多业务线长期自助搭建。",
    outcomeTags: ["低代码引擎", "500+ 应用", "降本 400w"],
  },
];

export const eraNarrative = {
  title: "产研范式演进",
  blocks: [
    {
      label: "工程化与跨角色补位阶段（2021–2024）",
      body: "深耕 React / Vue 前端架构与企业级低代码平台，在缺少专职 UX/产品时自学设计并手绘高保真原型，跑通 0→1 高质量交付。",
    },
    {
      label: "AI-Native 与多 Agent 负责人阶段（2025–至今）",
      body: "晋升为 AI 产品负责人，以全栈 + 产品双视角带队从 0 落地 20+ 垂直 Agent 投研平台与非递归 AI 知识引擎，深度实践 MCP、SSE 可观测与 AI 研发提效。",
    },
  ],
};
