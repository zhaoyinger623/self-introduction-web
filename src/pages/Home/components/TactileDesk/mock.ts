export type DeskCard = {
  id: string;
  tag: string;
  title: string;
  frontBody: string;
  backTitle: string;
  backBody: string;
  variant: "paper" | "pine" | "note" | "mono" | "polaroid";
  illustration: "workflow" | "quote" | "radar" | "hobby" | "coffee";
  initialX: number;
  initialY: number;
  rotate: number;
};

export const deskIntro = {
  eyebrow: "ABOUT ME · 代码之外的我",
  title: "简历之外：我的工作方式与生活切面",
  lead: "从每日 AI 工作流、产品信条，到左脑编程与右脑热爱的平衡——这几张桌面便签记录着我日常的思考与偏爱，可直接拖拽挪动。",
};

export const deskCards: DeskCard[] = [
  {
    id: "workflow",
    tag: "AI WORKFLOW",
    title: "我的 AI 每日工作流配方",
    frontBody:
      "先写清晰 Spec 与验收边界，再让 Claude Code / 多 Agent 并行攻坚，最后用自动化测试与 Diff 复核兜底。",
    backTitle: "为什么这样配？",
    backBody:
      "AI 写代码极快，但最容易在模糊需求里放大返工。把 30% 时间花在上下文工程和边界定义上，整体交付效率反而提升数倍。",
    variant: "paper",
    illustration: "workflow",
    initialX: 28,
    initialY: 36,
    rotate: -2.2,
  },
  {
    id: "credo",
    tag: "PRODUCT CREDO",
    title: "一条产品与工程信条",
    frontBody:
      "「当代码生成趋于廉价，问题定义、上下文治理与审美判断，才是最稀缺的护城河。」",
    backTitle: "在项目里的体现",
    backBody:
      "无论是 Alaya 的原文与 AI 笔记隔离，还是新版晋升系统获评“公司历史最佳”，核心都是先想透本质矛盾，再动手写第一行代码。",
    variant: "pine",
    illustration: "quote",
    initialX: 345,
    initialY: 22,
    rotate: 1.6,
  },
  {
    id: "frontier",
    tag: "CURRENTLY EXPLORING",
    title: "最近在追的 AI 前沿",
    frontBody:
      "01. LLM Wiki 与长期记忆演进\n02. Workflow × Agent 混合编排\n03. MCP 生态与下一代交互界面",
    backTitle: "保持敏锐的方式",
    backBody:
      "不只刷资讯，遇到好范式就亲手搭原型验证——无论是 Alpha Insight 的 DAG 审查流，还是业余自研的 Alaya LLM Wiki，都是边试边内化出来的。",
    variant: "mono",
    illustration: "radar",
    initialX: 675,
    initialY: 42,
    rotate: -1.4,
  },
  {
    id: "hobby",
    tag: "LEFT & RIGHT BRAIN",
    title: "业余爱好：舞蹈与旅行",
    frontBody:
      "编程发挥左脑的逻辑与秩序，舞蹈与旅行锻炼右脑的节奏与感知。在舞步里体会张力与律动，在旅途中收集不同城市的色彩与空间感。",
    backTitle: "左脑写代码，右脑养审美",
    backBody:
      "舞蹈让我对节拍、缓动与停顿格外敏锐；旅行让我跳出屏幕观察真实世界的光影与人群——这些感性积累，最终都会回流到产品与交互细节里。",
    variant: "note",
    illustration: "hobby",
    initialX: 145,
    initialY: 268,
    rotate: 2.1,
  },
  {
    id: "taste",
    tag: "OFF-DUTY TASTE",
    title: "工作之外的审美偏好",
    frontBody:
      "偏爱温润纸感、精密机械表盘、克制的排版秩序，以及一杯手冲咖啡配一段安静的深度思考。",
    backTitle: "审美如何反哺研发？",
    backBody:
      "对微交互阻尼、留白呼吸感和信息层级的敏感，让我能在没有专职设计师时也能独立交付高质感产品。",
    variant: "polaroid",
    illustration: "coffee",
    initialX: 515,
    initialY: 256,
    rotate: -1.8,
  },
];
