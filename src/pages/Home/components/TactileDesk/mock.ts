export type DeskCard = {
  id: string;
  tag: string;
  title: string;
  frontBody: string;
  backTitle: string;
  backBody: string;
  variant: "paper" | "pine" | "note" | "mono" | "polaroid";
  illustration: "workflow" | "quote" | "radar" | "hackathon" | "coffee";
  initialX: number;
  initialY: number;
  rotate: number;
};

export const deskIntro = {
  eyebrow: "Tactile Desk · 个人品味与工作台",
  title: "把严谨留给系统，把灵气留给桌面",
  lead: "简历只能看到结果，这里藏着我日常思考与工作的切面——你可以直接用鼠标拖拽、轻甩这些卡片，或点击任意卡片翻看背面。",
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
      "无论是 Alaya 的非递归记忆隔离，还是新版晋升系统获评“公司历史最佳”，核心都是先想透本质矛盾，再动手写第一行代码。",
    variant: "pine",
    illustration: "quote",
    initialX: 345,
    initialY: 22,
    rotate: 1.6,
  },
  {
    id: "frontier",
    tag: "CURRENTLY EXPLORING",
    title: "最近在追的前沿方向",
    frontBody:
      "01. 非递归记忆与抗模型坍塌\n02. MCP 协议与 Agent 安全沙箱\n03. Generative UI 流式交互范式",
    backTitle: "保持敏锐的方式",
    backBody:
      "不只看资讯摘要，而是遇到好范式就立刻搭一个最小原型跑通——Alaya 的 Historian 与 Red Team 就是这样从想法长成生产系统的。",
    variant: "mono",
    illustration: "radar",
    initialX: 675,
    initialY: 42,
    rotate: -1.4,
  },
  {
    id: "hackathon",
    tag: "48H HACKATHON",
    title: "如果给我 48 小时自由黑客松",
    frontBody:
      "做一个「会议录音 → 知识图谱 → 红队质疑」的个人轻量桌面工具，帮自己每天 10 分钟复盘盲区。",
    backTitle: "为什么想做它？",
    backBody:
      "好工具不该只顺着你夸，而应该像一位克制而犀利的伙伴，在关键决策前帮你提前发现逻辑漏洞。",
    variant: "note",
    illustration: "hackathon",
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
