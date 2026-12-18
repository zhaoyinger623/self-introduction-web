import newsletterJanBento from "../../../../assets/newsletters/newsletter-jan-bento.jpg";
import newsletterMarMotion from "../../../../assets/newsletters/newsletter-mar-motion.jpg";
import newsletterAprLaws from "../../../../assets/newsletters/newsletter-apr-laws.jpg";
import talkScriptCover from "../../../../assets/newsletters/talk-script-cover.jpg";

export interface PdfPreviewItem {
  id: string;
  issue: string;
  title: string;
  caption: string;
  src: string;
}

export const teamLeadershipIntro = {
  eyebrow: "FRONTEND TEAM BUILDING · 前端团队建设",
  title: "前端团队建设：审美共识与工程沉淀",
  lead:
    "围绕「设计理念布道」与「工程机制保障」两条主线，通过《简约至上》跨部门分享、连续出品《前端月刊》以及双周会 / IDP / 组件文档站，让好品味与高标准在团队落地。",
};

export const simplicityTalk = {
  eyebrow: "01 · 设计理念布道 · 跨部门公开课",
  title: "《简约至上》前端与交互设计分享",
  thesis: "简单 → 复杂 → 真正的简单，始终为主流用户而设计",
  desc:
    "面向产品、测试、业务与研发全员的专题分享。用通俗隐喻打通前后端认知后，重点布道《简约至上》核心原则——警惕「说明书式冒充简单」，在高压与真实业务场景下用四策略替用户做减法。",
  strategies: [
    {
      key: "删除",
      desc: "减无可减：跳出沉没成本，砍掉冗余功能与视觉噪音（字号 ≤ 3 种、层次 ≤ 3 层）",
    },
    {
      key: "组织",
      desc: "分块分层：遵循 7±2 记忆法则归类，用留白与浅底替代细线分割",
    },
    {
      key: "隐藏",
      desc: "渐进展示：将低频偏好与配置收进角落，只在需要时适时出现",
    },
    {
      key: "转移",
      desc: "菜刀与钢琴：复杂操作合理转移，让新手顺手、专家也能精准掌控",
    },
  ],
  pdfCover: talkScriptCover,
  pdfPath: "docs/frontend-sharing-script.pdf",
  pdfMeta: "前端分享讲稿.pdf · 17 页完整版",
} as const;

export const newsletterGallery = {
  eyebrow: "02 · 部门《前端月刊》· PDF 实景节选",
  title: "每月沉淀业务 UX 改造与前沿设计案例",
  subtitle:
    "连续出品 1–5 月共 4 期，每期固定沉淀「业务 UX 改造 · 前沿设计风格 · 工程交互干货」，点击任意页面可放大细看。",
  pages: [
    {
      id: "jan-bento",
      issue: "1 月刊 · P6",
      title: "Bento 网格设计风格解析",
      caption: "拆解便当盒式区块布局、圆角与栅格层次在复杂后台的应用",
      src: newsletterJanBento,
    },
    {
      id: "mar-motion",
      issue: "2–3 月刊 · P10",
      title: "前端动效体系与动画库盘点",
      caption: "系统梳理 CSS / JS / SVG / Canvas / Three.js 动效方案与示例",
      src: newsletterMarMotion,
    },
    {
      id: "apr-laws",
      issue: "4 月刊 · P13",
      title: "交互设计定律实战拆解",
      caption: "结合真实产品案例讲解费茨定律、希克定律与米勒 7±2 定律",
      src: newsletterAprLaws,
    },
  ] as PdfPreviewItem[],
};

export const engineeringTrack = {
  eyebrow: "03 · 工程机制与梯队培养",
  title: "用节奏、文档与带教守住交付质量",
  pillars: [
    {
      id: "biweekly",
      no: "01",
      title: "前端双周会",
      desc:
        "固定双周节奏同步版本风险、接口与规范变更，把评审结论与踩坑记录沉淀为团队共识，告别「口头对齐、线上返工」。",
    },
    {
      id: "idp",
      no: "02",
      title: "校招生个人发展计划（IDP）",
      desc:
        "为校招生定制个人发展计划：将试用期与年度目标、技能矩阵和项目历练绑定，定期 1:1 复盘进度，让成长路径看得见、可追踪。",
    },
    {
      id: "rspress",
      no: "03",
      title: "Rspress 组件文档站",
      desc:
        "基于 Rspress 搭建 HR 工作平台组件文档站：Props、代码示例与实时预览集中可查，配合提交侧脚本同步，治理多人协作下的重复封装与命名漂移。",
    },
  ],
} as const;
