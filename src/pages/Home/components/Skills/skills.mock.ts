export const skillsIntro = {
  eyebrow: "Technical Stack",
  title: "技术栈与全链路能力",
  lead:
    "以 AI 应用开发与前端架构为核心，覆盖 Python / FastAPI 多 Agent 运行时、React / Vue 双栈工程化，以及产品原型、UI/UX 与团队带教全闭环。",
};

export type SkillGroup = {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-engineering",
    title: "AI 应用开发与 Agent 架构",
    subtitle: "多智能体编排、非递归记忆与 MCP 协议",
    tags: [
      "Python / FastAPI",
      "LangChain / Agno",
      "Multi-Agent 编排",
      "MCP 协议 / Tool Use",
      "SSE 流式与轨迹观测",
      "非递归记忆与上下文管理",
      "多模型路由与容灾降级",
    ],
  },
  {
    id: "core",
    title: "前端架构与可视化",
    subtitle: "React / Vue 双栈与复杂交互工作台",
    tags: [
      "React 18",
      "Vue 2 / 3",
      "TypeScript",
      "ReactFlow / 知识图谱",
      "ECharts 数据可视化",
      "Less / CSS Modules",
      "PC + iOS 多端交付",
    ],
  },
  {
    id: "dx",
    title: "工程化、质量与全栈扩展",
    subtitle: "构建、自动化回归与后端协同",
    tags: [
      "Rsbuild / Vite / Webpack",
      "Playwright 回归测试",
      "Rspress 自动化组件文档",
      "Zustand / Redux / Vuex",
      "Java 后端了解",
      "Passkeys / 零构建全栈",
    ],
  },
  {
    id: "product-leadership",
    title: "产品设计、项目管理与带队",
    subtitle: "AI 协同闭环与跨部门统筹",
    tags: [
      "AI 驱动「需求→原型→UI→上线」闭环",
      "招行数字产品认证",
      "敏捷控期与风险前置",
      "低代码平台架构与推广",
      "校招生带教（100% 独立扛核心任务）",
    ],
  },
];
