export const skillsIntro = {
  eyebrow: "技术栈",
  title: "我会的技术与工具",
  lead:
    "覆盖 React / Vue 双栈前端、工程化与组件文档治理，并具备 Multi-Agent 编排、SSE 过程可观测与 AI 辅助研发等前沿实践。",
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
    title: "AI 工程与 Agent 实践",
    subtitle: "多智能体编排、流式交互与前沿范式",
    tags: [
      "Multi-Agent 编排",
      "Plan-and-Execute / ReAct",
      "意图识别与任务分流",
      "SSE 流式与过程可观测",
      "Context / Prompt Engineering",
      "MCP & Tool Use 认知",
      "AI Coding Workflow 提效",
    ],
  },
  {
    id: "core",
    title: "前端核心",
    subtitle: "语言、框架与组件化",
    tags: [
      "React",
      "Vue",
      "TypeScript",
      "JavaScript (ESNext)",
      "Less / CSS Modules",
      "语义化 HTML / 可访问性基础",
    ],
  },
  {
    id: "state",
    title: "状态与三方库",
    subtitle: "跨栈常用的状态管理与生态",
    tags: ["Zustand", "Redux", "Vuex"],
  },
  {
    id: "dx",
    title: "工程化与体验",
    subtitle: "构建、UI 与动效",
    tags: [
      "Rsbuild",
      "Webpack",
      "Vite",
      "Ant Design",
      "Framer Motion",
      "React Router",
      "Lucide（图标）",
    ],
  },
  {
    id: "delivery",
    title: "交付与协作",
    subtitle: "质量、流程与文档",
    tags: ["Git / 分支协作", "Code Review", "Rspress 组件文档"],
  },
  {
    id: "domain",
    title: "平台与多端扩展",
    subtitle: "低代码平台与跨端交付",
    tags: [
      "低代码 / 可视化搭建",
      "PC + 移动端 / iOS 双端交付",
      "状态机与发布治理",
    ],
  },
];
