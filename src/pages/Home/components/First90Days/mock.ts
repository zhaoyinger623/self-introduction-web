export type OnboardingPhase = {
  id: string;
  dayRange: [number, number];
  defaultDay: number;
  label: string;
  shortTitle: string;
  headline: string;
  summary: string;
  actions: string[];
  deliverables: string[];
  signal: string;
};

export const first90Intro = {
  eyebrow: "What Happens If You Hire Me · 0 → 90 Days",
  title: "如果今天加入团队，前 90 天会发生什么？",
  lead: "简历记录过去，这里展示我进入新团队后的真实推进节奏——拖动下方时间滑块，查看从快速建立上下文到交付可复用体系的完整路径。",
};

export const onboardingPhases: OnboardingPhase[] = [
  {
    id: "phase-1",
    dayRange: [1, 14],
    defaultDay: 7,
    label: "DAY 01 – 14",
    shortTitle: "上下文对齐与诊断",
    headline: "快速摸清业务核心痛点、代码底座与协作卡点",
    summary:
      "不急于大改代码，而是先用 2 周建立对业务目标、现有架构、关键指标与上下游协作链路的精确心智模型，锁定最高杠杆的切入点。",
    actions: [
      "通读核心业务链路与线上数据，对齐产品目标、技术债分布与近期里程碑。",
      "与研发、产品、设计及业务方 1v1 沟通，识别真实沟通摩擦与高频返工点。",
      "输出《30/60/90 天推进提案》与首个最小可验证（MVP）交付边界。",
    ],
    deliverables: ["现状诊断清单", "核心链路架构图", "MVP 范围与验收口径"],
    signal: "团队对“先解决什么、暂不做什么”达成清晰共识",
  },
  {
    id: "phase-2",
    dayRange: [15, 35],
    defaultDay: 30,
    label: "DAY 15 – 35",
    shortTitle: "首个高价值闭环",
    headline: "独立打通首个核心功能或 AI 原型从 0→1 上线",
    summary:
      "用可见结果建立信任：围绕最高优先级需求，以「原型 → 架构 → 开发 → 观测」闭环快速交付首个可验证版本，同时把不确定性收敛到可控范围。",
    actions: [
      "亲自攻坚最复杂模块（如多 Agent 编排、SSE 流式可观测或复杂交互工作台）。",
      "用 AI 辅助快速产出高保真交互原型，在评审阶段直接消除跨角色理解偏差。",
      "同步落地基础异常兜底、关键节点日志与核心回归用例，保证上线稳健。",
    ],
    deliverables: ["首个 0→1 线上版本", "可观测/容灾基线", "首轮上线复盘"],
    signal: "核心主链路按期稳定上线，业务方与研发节奏顺畅咬合",
  },
  {
    id: "phase-3",
    dayRange: [36, 65],
    defaultDay: 60,
    label: "DAY 36 – 65",
    shortTitle: "架构沉淀与 AI 提效",
    headline: "把单点成功抽象为可复用的工程底座与 AI 工作流",
    summary:
      "从“个人能交付”升级为“系统可复用”：沉淀公共组件/Agent 编排模板、规范上下文文档与自动化测试，让团队整体交付速度与质量同步抬升。",
    actions: [
      "抽象公共组件、协议契约或 MCP 工具底座，治理重复封装与风格漂移。",
      "引入自动化组件文档（如 Rspress）与 Playwright/单测门禁，降低回归成本。",
      "在团队内推行 Spec 驱动 + AI Coding 提效实践，沉淀可落地的提示词与工作流。",
    ],
    deliverables: ["可复用架构/组件底座", "自动化文档与回归套件", "团队 AI 提效手册"],
    signal: "新需求接入耗时显著下降，跨端/多人协作返工率明显降低",
  },
  {
    id: "phase-4",
    dayRange: [66, 90],
    defaultDay: 90,
    label: "DAY 66 – 90",
    shortTitle: "规模化复制与赋能",
    headline: "稳定引领复杂路线，带动团队持续产出业务结果",
    summary:
      "具备完整 Owner 视角：既能向前对齐战略与产品路线、持续引入前沿 AI 范式，也能向内做好校招/成员带教与复盘机制，让团队形成自驱飞轮。",
    actions: [
      "基于线上数据与用户反馈迭代下一阶段产品/AI 架构路线，平衡创新与稳定性。",
      "通过结对评审、技术分享与任务拆解带教新人，让成员能够独立扛起核心模块。",
      "形成季度级可量化业务复盘（效率提升、成本节约、核心体验指标跃升）。",
    ],
    deliverables: ["下阶段技术/AI 路线图", "团队带教与评审机制", "90 天量化业务复盘"],
    signal: "从“新增一位资深成员”进化为“放大整条产研链路的杠杆”",
  },
];

export function getPhaseByDay(day: number): OnboardingPhase {
  return (
    onboardingPhases.find(
      (p) => day >= p.dayRange[0] && day <= p.dayRange[1],
    ) ?? onboardingPhases[onboardingPhases.length - 1]
  );
}
