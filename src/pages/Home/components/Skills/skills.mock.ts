export const skillsIntro = {
  eyebrow: "From Idea to Ship · 核心技能",
  title: "把一个好想法，一步步做出来",
  lead:
    "以前端工程为主力职能，向前端上游的需求与设计、下游的后端全栈自然延展——不堆砌静态标签，把每一项技能放进真实的产品诞生流水线。",
};

export type SkillSpecItem = {
  name: string;
  note: string;
};

export type PipelineStation = {
  id: string;
  step: string;
  shortTitle: string;
  roleLabel: string;
  isPrimary?: boolean;
  accent: string;
  summary: string;
  specs: SkillSpecItem[];
};

export const pipelineStations: PipelineStation[] = [
  {
    id: "product",
    step: "01",
    shortTitle: "需求与排期",
    roleLabel: "产品经理 · 项目管理",
    accent: "#d97745",
    summary:
      "先判断「什么值得做」，再把模糊想法拆解为清晰的业务场景、里程碑与产研分工，前置识别风险并保障节奏可控。",
    specs: [
      { name: "产品规划与需求抽象", note: "识别真实用户痛点 · 招行数字产品认证" },
      { name: "项目管理与敏捷控期", note: "拆解 MVP 边界 · 100% 按期交付" },
      { name: "产研分工与团队协同", note: "统筹前后端、设计与测试多角色分工协作" },
      { name: "AI 辅助原型与评测", note: "快速验证思路 · 缩短需求到落地周期" },
    ],
  },
  {
    id: "design",
    step: "02",
    shortTitle: "原型与审美",
    roleLabel: "UI / UX · AI 协同设计",
    accent: "#c85a82",
    summary:
      "熟练使用主流设计工具产出高保真方案；现阶段能深度借助 AI 协同完成视觉探索、界面设计与微交互打磨，把审美标准落到像素。",
    specs: [
      { name: "MasterGo / Figma", note: "熟练产出高保真交互稿与组件规范" },
      { name: "AI 辅助界面与视觉设计", note: "现阶段结合 AI 高效完成风格探索与出图" },
      { name: "设计系统与视觉秩序", note: "统一排版、间距、色彩与品牌气质" },
      { name: "交互体验与微动效", note: "关注真实操作手感，拒绝模板化堆砌" },
    ],
  },
  {
    id: "frontend",
    step: "03",
    shortTitle: "前端主力构建",
    roleLabel: "主力职能 · 前端工程与架构",
    isPrimary: true,
    accent: "#6344f5",
    summary:
      "我的核心基本盘与主力战场：覆盖 React / Vue 双栈工程化、复杂工作台可视化、低代码平台架构与丝滑交互动效，高标准交付界面体验。",
    specs: [
      { name: "React / Vue 2 / Vue 3", note: "核心主力双栈 · 复杂中后台与工作台架构" },
      { name: "Zustand / Redux / Vuex", note: "前端状态管理 · 复杂数据流与状态同步" },
      { name: "HTML5 / CSS3 / TypeScript", note: "扎实前端基础 · 强类型工程规范与视觉还原" },
      { name: "Rsbuild / Webpack / Vite", note: "现代构建工程化 · 组件库与低代码平台" },
      { name: "PC / Mobile 多端", note: "桌面端工作台与移动端多端适配与体验统一" },
      { name: "NestJS / Node.js", note: "服务端与 BFF 开发 · RESTful API 与 SSE" },
    ],
  },
  {
    id: "backend",
    step: "04",
    shortTitle: "全栈联调上线",
    roleLabel: "后端服务 · 全栈交付",
    accent: "#1b9c6b",
    summary:
      "不局限于纯前端边界：能用 NestJS 独立构建后端服务与接口，了解 Python 与 Java 生态，顺畅打通前后端联调、流式通信与稳定上线。",
    specs: [
      { name: "NestJS / Node.js", note: "服务端架构、API 建模与全栈自研" },
      { name: "Python / FastAPI", note: "了解并协同 AI 后端与多 Agent 运行时" },
      { name: "Java 后端生态", note: "了解服务端逻辑，高效跨端联调沟通" },
      { name: "RESTful API / SSE / MCP", note: "流式推送、协议接入与线上稳定交付" },
    ],
  },
];
