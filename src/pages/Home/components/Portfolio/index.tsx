import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import employeePromotion from "../../../../assets/employee-promotion.png";
import employeeTransfer from "../../../../assets/employee-transfer.png";
import alphaV2WorkflowDag from "../../../../assets/alpha-insight-v2-workflow-dag.jpg";
import alphaV2Trace from "../../../../assets/alpha-insight-v2-trace.jpg";
import alphaV2Panorama from "../../../../assets/alpha-insight-v2-panorama.jpg";
import alphaV2WorkflowList from "../../../../assets/alpha-insight-v2-workflow-list.jpg";
import alphaV2Assistant from "../../../../assets/alpha-insight-v2-assistant.jpg";
import alphaV2Kline from "../../../../assets/alpha-insight-v2-kline.jpg";
import alphaV2Financials from "../../../../assets/alpha-insight-v2-financials.jpg";
import alphaV2Earnings from "../../../../assets/alpha-insight-v2-earnings.jpg";
import alphaV1Chat from "../../../../assets/alpha-insight-v1-chat.jpg";
import alphaV1MissionPlan from "../../../../assets/351b9d922ec346d60830e1905cbff7e2.png";
import alphaV1MissionResult from "../../../../assets/133cca2ec2a1953d2265782c609021a1.png";
import alphaV1Skills from "../../../../assets/fba9ce4985b1aeafc3cd42df70b921e8.png";
import alayaPreview from "../../../../assets/alaya-preview.png";
import styles from "./index.module.less";
import {
  portfolioOutcomesIntro,
  projectOutcomes,
  type ProjectOutcome,
} from "./outcomes.mock";
import {
  easeSilky,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

type AlphaVersion = "v1.0" | "v2.0";

type GalleryShot = {
  src: string;
  label: string;
  caption?: string;
  version?: AlphaVersion;
  releasedAt?: string;
};

type VersionEvolutionStep = {
  version: AlphaVersion;
  releasedAt: string;
  title: string;
  summary: string;
};

type CaseInsight = {
  index: string;
  title: string;
  beforeLabel?: string;
  afterLabel?: string;
  before: string;
  after: string;
};

type ProjectBrief = {
  heading: string;
  subtitle: string;
  insights: CaseInsight[];
  bottomLine: string;
};

type Project = {
  id: ProjectOutcome["projectId"];
  title: string;
  shortTitle?: string;
  spineMetric?: string;
  accent?: string;
  spineTint?: string;
  category: string;
  featured?: boolean;
  evolution?: VersionEvolutionStep[];
  architectureSteps?: string[];
  visualType?: "image" | "alaya-arch" | "flyblock-arch";
  image?: string;
  gallery?: { src: string; label: string }[];
  galleryItems?: GalleryShot[];
  desc: string;
  brief: ProjectBrief;
  detailParagraphs: string[];
  tags: string[];
};

type MergedProject = Project &
  Partial<Omit<ProjectOutcome, "projectId">> & {
    displayTags: string[];
  };

/** Alaya 四层非递归记忆 + MCP 架构蓝图 */
function AlayaArchitectureVisual() {
  return (
    <div className={styles.archCanvas} aria-label="Alaya 四层非递归记忆与 MCP 架构图">
      <div className={styles.archCanvasHead}>
        <span className={styles.archCanvasBadge}>
          <ShieldCheck className={styles.archBadgeIcon} aria-hidden />
          0-Recursion Memory Architecture
        </span>
        <span className={styles.archCanvasMeta}>58 Automated Tests</span>
      </div>

      <div className={styles.archLayers}>
        <div className={styles.archLayerNode}>
          <span className={styles.archLayerNum}>L1</span>
          <div>
            <div className={styles.archLayerName}>Raw Vault（不可变原始仓）</div>
            <div className={styles.archLayerDesc}>音视频 / 文档异步解析 · UUIDv7 双链</div>
          </div>
        </div>
        <div className={styles.archLayerNode}>
          <span className={styles.archLayerNum}>L2</span>
          <div>
            <div className={styles.archLayerName}>情景账本（Episodic Ledger）</div>
            <div className={styles.archLayerDesc}>时间线事实记录 · 阻断摘要回流致幻</div>
          </div>
        </div>
        <div className={styles.archLayerNode}>
          <span className={styles.archLayerNum}>L3</span>
          <div>
            <div className={styles.archLayerName}>人机隔离语义层 + 异常门控</div>
            <div className={styles.archLayerDesc}>半星异常拦截 · Git 双栏 Diff 复核</div>
          </div>
        </div>
        <div className={styles.archLayerNode}>
          <span className={styles.archLayerNum}>L4</span>
          <div>
            <div className={styles.archLayerName}>元简报 &amp; MCP 外部伙伴</div>
            <div className={styles.archLayerDesc}>Historian（溯源） · Red Team（压测）</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 飞块低代码双轨体系架构蓝图（1.0 面向业务数据表单 × 2.0 拖拽组件高自定义） */
function FlyblockArchitectureVisual() {
  return (
    <div className={styles.archCanvasLight} aria-label="飞块低代码双轨产品体系架构图">
      <div className={styles.archCanvasHeadLight}>
        <span className={styles.archCanvasBadgeLight}>
          <Layers className={styles.archBadgeIcon} aria-hidden />
          Feikuai 1.0 × 2.0 · Dual-Track Low-Code
        </span>
        <span className={styles.archCanvasMetaLight}>拖拽组件编排 · 面向不同用户互补</span>
      </div>

      <div className={styles.flyblockGrid}>
        <div className={styles.flyblockBlock}>
          <span className={styles.flyblockLabel}>飞块 1.0 · 面向业务人员（数据驱动）</span>
          <p className={styles.flyblockDesc}>自带数据管理与维护 · 轻松搭出列表/表单页 · 满足大部分业务需求</p>
        </div>
        <div className={styles.flyblockBlock}>
          <span className={styles.flyblockLabel}>飞块 2.0 · 面向高自定义需求（拖拽组件编排）</span>
          <p className={styles.flyblockDesc}>引入拖拽式组件与可视化配置 · 填补公司空白 · 与 1.0 能力互补</p>
        </div>
        <div className={styles.flyblockMetricRow}>
          <div className={styles.flyblockMetric}>
            <strong>胜出「鹊搭」</strong>
            <span>公司内真正用起来</span>
          </div>
          <div className={styles.flyblockMetric}>
            <strong>50+ 页面</strong>
            <span>2.0 多团队持续在用</span>
          </div>
          <div className={styles.flyblockMetric}>
            <strong>双轨互补</strong>
            <span>业务常规 + 高自定义</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const projects: Project[] = [
  {
    id: "value-invest",
    title: "Alpha Insight · 多 Agent 价值投资与智能投研系统",
    category: "Core AI Flagship · v1.0 → v2.0",
    featured: true,
    visualType: "image",
    evolution: [
      {
        version: "v1.0",
        releasedAt: "2025 年底",
        title: "对话与任务编排形态",
        summary: "多大师辩论 · Mission Chat 任务执行 · Skills 技能编排",
      },
      {
        version: "v2.0",
        releasedAt: "2026 年中旬",
        title: "专业多 Agent 投研终端",
        summary: "DAG 可视化编排 · 69 步轨迹观测 · 产业链与财报全景",
      },
    ],
    architectureSteps: [
      "意图识别与分流",
      "20+ 垂直 Agent 编排",
      "SSE 可观测 & 节点断点",
      "多模型路由容灾",
      "40+ 页面治理台 & MCP",
    ],
    image: alphaV2WorkflowDag,
    galleryItems: [
      {
        src: alphaV1Chat,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "多大师对话投研",
        caption:
          "2025 年底推出 Alpha Insight 1.0：支持查理·芒格、巴菲特、段永平等投资大师同屏辩论与观点碰撞，快速验证 AI 投研价值",
      },
      {
        src: alphaV1MissionPlan,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "Mission 任务规划",
        caption:
          "1.0 Mission Chat：基于自然语言指令自动拆解多步骤投研任务计划，支持人工确认后执行并实时追踪进度与产物文件",
      },
      {
        src: alphaV1MissionResult,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "定时任务与决策输出",
        caption:
          "1.0 自动化投研闭环：支持每日定时任务调度、执行日志留痕与结构化持仓决策建议（mission_result.md）输出",
      },
      {
        src: alphaV1Skills,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "Skills 技能编排",
        caption:
          "1.0 投资方法论沉淀：上传参考资料与组合已有技能，自动生成可复用、可发布的标准化 skill.md 投研技能",
      },
      {
        src: alphaV2WorkflowDag,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "调度中心 DAG 编排",
        caption:
          "2026 年中旬演进至 2.0 专业多 Agent 投研终端：可视化投资审查 DAG 流程图、步骤详情与异常处理规范",
      },
      {
        src: alphaV2Trace,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "深度分析执行轨迹",
        caption:
          "69 步全链路可观测轨迹：输入 / 技能 / 模型 / 方法时序矩阵与节点耗时追踪",
      },
      {
        src: alphaV2Panorama,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "AI 产业链全景",
        caption:
          "五层 AI 价值链（能源 / 芯片 / 基础设施 / 模型 / 应用）与市场估值利率联动看板",
      },
      {
        src: alphaV2WorkflowList,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "工作流矩阵",
        caption:
          "覆盖宏观周期、产业看板、深度分析、财报解读与投资审查的多场景自动化工作流",
      },
      {
        src: alphaV2Assistant,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "调度助手工具链",
        caption:
          "对话式调度助手：支持定时/单次任务编排、新闻检索与网页正文抓取工具链",
      },
      {
        src: alphaV2Kline,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "K 线与指标叠加",
        caption: "个股行情 K 线图叠加 PE (TTM) 与年化 ROCE 财务趋势曲线",
      },
      {
        src: alphaV2Financials,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "财务趋势与三表",
        caption: "十年财务趋势可视化与利润表 / 资产负债表 / 现金流量表横向对比",
      },
      {
        src: alphaV2Earnings,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "AI 财报追踪",
        caption: "AI 财报速览与预期对比、华尔街分析师评级与目标价动态聚合",
      },
    ],
    desc: "面向内部投研与管理层的 AI 投研平台：立项于 AI Agent 工程实践尚不成熟期，团队摸着石头过河并持续内化前沿范式——2025 年底落地 1.0 多角色协作与质疑校验，2026 年中旬夯实「数据 + AI」底座并演进为 2.0「DAG × ReAct」专业投研终端。",
    brief: {
      heading: "从 1.0 到 2.0：摸着石头过河的架构演进",
      subtitle: "持续追踪 AI Agent 前沿实践，内化为「数据 + AI」专业投研底座",
      insights: [
        {
          index: "01",
          title: "夯实「数据 + AI」基石：从探索到专业终端",
          beforeLabel: "1.0 奠基",
          afterLabel: "2.0 升级",
          before: "在 AI Agent 实践尚不成熟期从 0→1 破局，跑通多角色对话协作与 Mission 任务闭环。",
          after: "大幅增强专业数据底座（五层 AI 产业链、K 线估值叠加、十年财务三表），确立「数据 + AI」核心基石。",
        },
        {
          index: "02",
          title: "编排范式进化：确定性 DAG × 内嵌 ReAct",
          beforeLabel: "1.0 奠基",
          afterLabel: "2.0 升级",
          before: "探索 Mission Plan 拆解，随大模型演进敏锐判断通用 Plan 拆解已趋同质化，需更强专业壁垒。",
          after: "针对投资审查固定主干采用 DAG 编排，节点内嵌 ReAct Agent——不跑偏且保留 AI 自由发挥，69 步全程可追踪复盘。",
        },
        {
          index: "03",
          title: "前沿范式内化：多角色辩论 × 质疑 Agent 校准",
          beforeLabel: "1.0 奠基",
          afterLabel: "2.0 升级",
          before: "内化 Multi-Agent Debate（投资大师 + 行业/市场分析师数字人）与 Critic / Evaluator-Optimizer（质疑 Agent）架构。",
          after: "将多角色圆桌讨论与质疑校准完整延续至 2.0，沉淀为 Workflow / Agents / Skills / Tools 四层治理底座。",
        },
      ],
      bottomLine: "我的角色：AI 产品负责人（前沿范式内化 · 产品规划与迭代 · UI/UX 原型 · 前端治理台架构 · PC+iOS 按期交付）",
    },
    detailParagraphs: [
      "产品与架构拍板：澄清模糊需求、制定大模型决策与编排范式（意图分流 + 主 Agent 汇总 + 质疑 Agent 校准），输出高保真原型与 UI 设计，统筹敏捷分工实现 PC + iOS 100% 按期交付。",
      "可观测运行时：基于 Python/FastAPI + LangChain/Agno 构建可观测调度引擎，落地 SSE 流式进度、节点级超时断点、多模型路由与搜索自动降级及 MCP Server，解决长链路投研易超时与黑盒痛点。",
      "治理中心与质量保障：统筹 React 18 + TS + Rsbuild + ECharts/ReactFlow 交付 40+ 页面全栈工作台与 Agent 可视化配置/轨迹观测体系，配套单元测试与自动化回归保障。",
    ],
    tags: ["20+ Agents", "FastAPI/Agno", "SSE 流式", "ReactFlow", "PC+iOS"],
  },
  {
    id: "alaya",
    title: "Alaya · 业余自研 LLM Wiki 个人/团队知识引擎",
    shortTitle: "Alaya · LLM Wiki",
    spineMetric: "LLM Wiki 实践 · MCP",
    accent: "#6344f5",
    spineTint: "rgba(242, 238, 255, 0.62)",
    category: "Independent AI Build · LLM Wiki & MCP",
    featured: true,
    visualType: "image",
    image: alayaPreview,
    architectureSteps: [
      "原始资料归档",
      "AI 夜间编织 Wiki",
      "原文与笔记隔离",
      "高风险 Diff 复核",
      "MCP 跨工具调用",
    ],
    desc: "工作空闲时间基于前沿 LLM Wiki 理念独立构思与全栈打磨的 AI 知识引擎：让大模型像维护维基百科一样持续整理音视频与文档资料，同时解决 AI 知识库“越总结越失真”与“人工校对太累”两大痛点。",
    brief: {
      heading: "把前沿 LLM Wiki 理念真正工程化落地",
      subtitle: "工作之余独立完成产品、UI 与全栈实践",
      insights: [
        {
          index: "01",
          title: "原文与 AI 笔记隔离，防止“越总结越跑偏”",
          before: "普通 AI 知识库把摘要反复喂回大模型，几轮之后幻觉滚雪球、原文丢失。",
          after: "严格区分不可变的原始资料与 AI 生成的 Wiki 笔记，每条结论都能一键溯源到原文，彻底杜绝幻觉累积。",
        },
        {
          index: "02",
          title: "AI 自动夜间整理 + 只审高风险改动",
          before: "全靠人工维护知识库太耗精力，全交给 AI 自动改写又不敢放心。",
          after: "后台多 Agent 自动将新资料编织进 Wiki，遇到矛盾或高风险变动自动拦截，人只需像看双栏对比一样快速复核。",
        },
        {
          index: "03",
          title: "接入 MCP，让外部 AI 直接调用你的 Wiki",
          before: "知识库往往沦为孤岛，日常用其他 AI 工具时依然要手动复制粘贴。",
          after: "通过 MCP 协议开放历史溯源与反方挑刺能力，把沉淀好的 LLM Wiki 直接接入日常 AI 客户端协同工作。",
        },
      ],
      bottomLine: "我的角色：独立发起人（LLM Wiki 理念落地 · 产品与 UI 设计 · 全栈工作台与 MCP 协议实现）",
    },
    detailParagraphs: [
      "架构核心：设计「Raw Vault → 情景账本 → 人机隔离语义层 → 元简报」四层非递归记忆，彻底隔离原始事实与 AI 派生语义，避免多轮摘要回流导致的模型坍塌与幻觉累积。",
      "人机协作闭环：落地四阶段多 Agent 夜间流水线，并引入半星异常门控与 Git 双栏 Diff 复核机制，让专家只审高风险变更，平衡知识保真度与评审成本（配套 58 套自动化测试）。",
      "全栈与协议生态：独立完成产品/UI 与零构建全栈工作台（知识图谱、UUIDv7 双链、音视频/文档异步解析、双语对照与 Passkeys 认证），并通过 MCP 协议向外部 AI 客户端暴露 Historian（溯源）与 Red Team（压测）能力。",
    ],
    tags: ["工作之余自研", "非递归记忆", "MCP 协议", "多 Agent 流水线"],
  },
  {
    id: "hr-workbench",
    title: "HR 工作台 0→1（晋升系统 · 异动系统 · 组织架构）",
    shortTitle: "HR 工作台 0→1",
    spineMetric: "公司历史最佳 · 故障率 < 0.5%",
    accent: "#d97745",
    spineTint: "rgba(255, 239, 228, 0.66)",
    category: "Enterprise 0→1 · UX & Frontend Lead",
    visualType: "image",
    image: employeePromotion,
    gallery: [
      { src: employeePromotion, label: "新版晋升系统" },
      { src: employeeTransfer, label: "异动审批系统" },
    ],
    desc: "作为前端技术负责人，统筹 HR 工作台与 DSTE 战略工作台从 0 到 1 架构设计与全链路交付，覆盖晋升、异动、组织架构等核心模块，首年故障率 < 0.5%，新版晋升系统获评“公司历史最佳”。",
    brief: {
      heading: "前端负责人视角下的 0→1 跨职能交付",
      subtitle: "架构统筹 · UI/产品补位 · AI 提效闭环",
      insights: [
        {
          index: "01",
          title: "跨职能承担 UI 与产品设计，界面美观度提升 70%",
          before: "核心系统模块复杂且缺专职设计师，极易体验割裂与联调返工。",
          after: "独立产出 20+ 高保真设计稿并沉淀复用组件库，新版晋升系统获评“公司历史最佳”，1 个月盘活停滞半年的异动系统并上线 PC/移动端。",
        },
        {
          index: "02",
          title: "统筹双工作台架构，首年故障率 < 0.5%",
          before: "多业务线并行推进，HR 数字化与战略管理口径复杂、交付风险高。",
          after: "主导前端架构设计与用户故事地图梳理，严格把控节奏与 Code Review，实现全项目 100% 按期高质量交付，支撑人才全生命周期数字化管理。",
        },
        {
          index: "03",
          title: "落地前端 + AI 提效闭环与团队工程沉淀",
          before: "多人并行开发下组件易重复封装、基础页面开发耗时占比高。",
          after: "打通「原型 → 设计稿 → 前端代码」AI 提效闭环（提效 10%+），落地 Rspress 自动化组件文档、双周例会与校招生带教体系。",
        },
      ],
      bottomLine: "我的角色：前端技术负责人（架构与风险把控 · UI/UX 与产品补位 · AI 提效与团队赋能 · 本阶段晋升 P6）",
    },
    detailParagraphs: [
      "跨职能补位：主动承担 UI 设计与产品方案设计，独立产出 20+ 高保真设计图，界面美观度提升 70%，新版晋升系统获评“公司历史最佳”，1 个月盘活停滞半年的异动系统。",
      "双工作台 0→1 架构：统筹 HR 工作台与 DSTE 战略工作台前端架构落地，覆盖晋升、异动、组织架构与内容项目管理等核心模块，首年故障率 < 0.5%，实现全项目 100% 按期交付。",
      "提效与团队赋能：探索「原型 → 设计图 → 前端代码」AI 提效闭环（前端提效 10%+），沉淀组件库与 Rspress 自动化文档，通过双周例会、前端月刊与校招生带教提升团队能力。",
    ],
    tags: ["公司历史最佳", "故障率 < 0.5%", "AI 提效 10%+", "晋升 P6"],
  },
  {
    id: "flyblock",
    title: "飞块 1.0 × 2.0 企业级低代码平台",
    shortTitle: "飞块低代码平台",
    spineMetric: "胜出「鹊搭」真正落地 · 50+ 页面持续在用",
    accent: "#1b9c6b",
    spineTint: "rgba(226, 248, 238, 0.66)",
    category: "Platform Architecture · 0→1 Innovation",
    visualType: "flyblock-arch",
    desc: "主导飞块 1.0 与 2.0 双轨低代码体系建设：1.0 自带数据管理与维护，能轻松搭建列表与表单页、满足绝大多数业务人员需求；2.0 面向更高自定义需求引入拖拽组件架构，在公司内部竞品「鹊搭」的竞争中胜出并真正落地用起来。",
    brief: {
      heading: "1.0 × 2.0 双轨体系，胜出「鹊搭」真正落地",
      subtitle: "双轨差异化定位 · 拖拽组件架构 · 宣讲答疑推广",
      insights: [
        {
          index: "01",
          title: "主导 1.0 与 2.0 面向不同用户，构建互补双轨体系",
          before: "飞块 1.0 具备数据管理维护能力，可极速搭建列表与表单页、覆盖大部分业务人员日常需求；高自定义复杂页面需要独立产品形态承接。",
          after: "主导飞块 1.0 稳固服务业务人员日常数据与列表/表单搭建；同时调研业界标杆并独自设计飞块 2.0 拖拽组件架构，填补公司高自定义低代码空白。",
        },
        {
          index: "02",
          title: "业余自驱技术验证，胜出「鹊搭」真正用起来",
          before: "公司内部存在另一低代码项目「鹊搭」，平台能否真正被业务接受并跑起来是关键考验。",
          after: "利用业余时间攻克拖拽画布与 Schema 渲染验证并推出试用版，推动飞块 2.0 正式落地；凭借更贴合业务的体验与自定义灵活度，战胜「鹊搭」实现在公司真正用起来。",
        },
        {
          index: "03",
          title: "组织宣讲会、答疑会与文档体系，多团队持续在用",
          before: "平台工具不仅要做得出来，更要让一线业务与研发真正会用、爱用。",
          after: "亲自组织宣讲会与答疑会，配套编写系统指引文档与搭建案例赋能自主搭建；飞块 2.0 已累计搭建 50+ 页面，即使不再亲自维护至今仍被多个团队稳定使用。",
        },
      ],
      bottomLine: "我的角色：飞块 1.0 & 2.0 前端技术负责人（双轨架构设计与 MVP 规划 · 业余技术验证 · 宣讲会/答疑会与文档推广）",
    },
    detailParagraphs: [
      "双轨差异化定位：主导飞块 1.0 与 2.0 体系建设——1.0 具备数据管理与维护能力，能轻松搭出列表/表单页并满足大部分业务人员需求；2.0 面向更高自定义需求，独自设计拖拽组件架构，与 1.0 形成能力互补。",
      "自驱落地与内部胜出：利用业余时间完成技术验证并推出试用版，战胜公司内另一低代码项目「鹊搭」真正落地用起来；亲自组织宣讲会、答疑会并编写指引文档与案例，累计搭建 50+ 页面且至今仍被多团队持续使用。",
    ],
    tags: ["飞块 1.0 & 2.0 主导", "拖拽组件编排", "胜出鹊搭", "50+ 页面"],
  },
];

function mergeProjects(list: Project[]): MergedProject[] {
  const map = new Map(projectOutcomes.map((o) => [o.projectId, o] as const));
  return list.map((p) => {
    const o = map.get(p.id);
    if (!o) {
      return { ...p, displayTags: [...p.tags] };
    }
    const { projectId: _omit, ...outcomeRest } = o;
    void _omit;
    const displayTags = [...new Set([...p.tags, ...o.outcomeTags])];
    return { ...p, ...outcomeRest, displayTags };
  });
}

/** 精简杂志复盘块：3 张高密度“认知反转 / 破局”对比卡片，10 秒扫完 */
function EditorialCaseStudy({ project }: { project: MergedProject }) {
  const { brief } = project;
  return (
    <div className={styles.briefWrap}>
      <div className={styles.briefHeader}>
        <h4 className={styles.briefHeading}>{brief.heading}</h4>
        <span className={styles.briefSub}>{brief.subtitle}</span>
      </div>

      <div className={styles.briefGrid}>
        {brief.insights.map((item) => (
          <div key={item.index} className={styles.briefCard}>
            <div className={styles.briefCardTop}>
              <span className={styles.briefCardIdx}>{item.index}</span>
              <h5 className={styles.briefCardTitle}>{item.title}</h5>
            </div>
            <div className={styles.briefContrast}>
              <div className={styles.briefRow}>
                <span className={styles.briefDotMuted}>
                  {item.beforeLabel ?? "挑战"}
                </span>
                <p className={styles.briefTextMuted}>{item.before}</p>
              </div>
              <div className={styles.briefRow}>
                <span className={styles.briefDotAccent}>
                  {item.afterLabel ?? "解法"}
                </span>
                <p className={styles.briefTextAccent}>{item.after}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.briefFooter}>{brief.bottomLine}</div>
    </div>
  );
}

/** Apple 官网式单张吸顶叠卡（随滚动自然吸顶并轻微缩放退后） */
function StickyProjectCard({
  project,
  index,
  total,
  onZoom,
}: {
  project: MergedProject;
  index: number;
  total: number;
  onZoom: (payload: { src: string; label: string; caption?: string }) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [shotIdx, setShotIdx] = useState(0);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  // 最后一张保持 1.0 不缩放；前面几张在被后续卡片覆盖时平滑微缩退后
  const isLast = index === total - 1;
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    isLast ? [1, 1] : [1, 0.96]
  );

  const num = String(index + 1).padStart(2, "0");
  const accent = project.accent ?? "#6344f5";
  const gallery = project.gallery ?? [];
  const currentShot = gallery[shotIdx] ?? gallery[0];

  return (
    <div
      ref={cardRef}
      className={styles.stickySlot}
      style={
        {
          "--stack-top": `${5.1 + index * 1.45}rem`,
          "--stack-z": index + 1,
          "--leaf-accent": accent,
          "--leaf-tint": project.spineTint ?? "rgba(242, 238, 255, 0.5)",
        } as React.CSSProperties
      }
    >
      <motion.article className={styles.stickyCard} style={{ scale }}>
        <div className={styles.stickyCardHead}>
          <div className={styles.stickyHeadLeft}>
            <span className={styles.stickyMeta}>
              <span className={styles.stickyNum}>{num}</span>
              <span>{project.category}</span>
              {project.timeline && (
                <>
                  <span aria-hidden>·</span>
                  <span>{project.timeline}</span>
                </>
              )}
            </span>
            <h3 className={styles.stickyTitle}>{project.title}</h3>
          </div>

          <div className={styles.stickyHeadRight}>
            {project.spineMetric && (
              <span className={styles.stickyHighlight}>
                {project.spineMetric}
              </span>
            )}
            {gallery.length > 0 && (
              <div className={styles.leafGalleryTabs}>
                {gallery.map((g, gIdx) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setShotIdx(gIdx)}
                    className={`${styles.leafGalleryTab} ${
                      gIdx === shotIdx ? styles.leafGalleryTabActive : ""
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={styles.stickyBody}>
          {/* 左侧：宽幅高清视觉画幅 */}
          <div className={styles.stickyVisual}>
            {project.visualType === "alaya-arch" ? (
              <AlayaArchitectureVisual />
            ) : project.visualType === "flyblock-arch" ? (
              <FlyblockArchitectureVisual />
            ) : gallery.length > 0 && currentShot ? (
              <div
                className={styles.stickyImgFrame}
                onClick={() =>
                  onZoom({
                    src: currentShot.src,
                    label: `${project.title} · ${currentShot.label}`,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onZoom({
                      src: currentShot.src,
                      label: `${project.title} · ${currentShot.label}`,
                    });
                  }
                }}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={currentShot.src}
                    src={currentShot.src}
                    alt={currentShot.label}
                    className={styles.stickyImg}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
                <span className={styles.leafZoomPill}>
                  <Maximize2 size={12} aria-hidden />
                  放大预览
                </span>
              </div>
            ) : project.image ? (
              <div
                className={styles.stickyImgFrame}
                onClick={() =>
                  onZoom({
                    src: project.image!,
                    label: project.title,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onZoom({
                      src: project.image!,
                      label: project.title,
                    });
                  }
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.stickyImg}
                  referrerPolicy="no-referrer"
                />
                <span className={styles.leafZoomPill}>
                  <Maximize2 size={12} aria-hidden />
                  放大预览
                </span>
              </div>
            ) : null}
          </div>

          {/* 右侧：极简无框 3 点核心破局 */}
          <div className={styles.stickyNarrative}>
            <p className={styles.stickyDesc}>{project.desc}</p>

            <div className={styles.stickyPoints}>
              {project.brief.insights.map((item) => (
                <div key={item.index} className={styles.stickyPoint}>
                  <span className={styles.stickyPointIdx}>{item.index}</span>
                  <div className={styles.stickyPointBody}>
                    <h4 className={styles.stickyPointTitle}>{item.title}</h4>
                    <p className={styles.stickyPointText}>{item.after}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.stickyFooter}>{project.brief.bottomLine}</div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

const Portfolio: React.FC = () => {
  const mergedProjects = useMemo(() => mergeProjects(projects), []);
  const flagshipProject = mergedProjects[0];
  const secondaryProjects = useMemo(
    () => mergedProjects.slice(1),
    [mergedProjects]
  );

  // Alpha Insight 通栏旗舰展台：1.0 与 2.0 严格隔离切换
  const [alphaVersion, setAlphaVersion] = useState<AlphaVersion>("v2.0");
  const [alphaShotIdx, setAlphaShotIdx] = useState(0);
  const [flagshipReviewOpen, setFlagshipReviewOpen] = useState(false);

  // 极简纯图片全屏灯箱（仅看高清图，非文字弹窗）
  const [lightbox, setLightbox] = useState<{
    src: string;
    label: string;
    caption?: string;
  } | null>(null);

  // 静默预加载全部 12 张 Alpha Insight 视图，消除切换时的解码白屏
  useEffect(() => {
    const shots = flagshipProject.galleryItems ?? [];
    shots.forEach((shot) => {
      const img = new Image();
      img.src = shot.src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [flagshipProject]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const versionShots = useMemo(() => {
    const all = flagshipProject.galleryItems ?? [];
    return all.filter((shot) => shot.version === alphaVersion);
  }, [flagshipProject, alphaVersion]);

  const currentAlphaShot = versionShots[alphaShotIdx] ?? versionShots[0];

  const switchAlphaVersion = useCallback((ver: AlphaVersion) => {
    setAlphaVersion(ver);
    setAlphaShotIdx(0);
  }, []);

  return (
    <section id="portfolio" className={`portfolio-section ${styles.section}`}>
      <div className="portfolio-section-deco" aria-hidden>
        <span />
        <span />
      </div>

      <div className={styles.container}>
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
          className="portfolio-intro-head"
        >
          <div className="portfolio-intro-head-main">
            <span className="portfolio-eyebrow">
              {portfolioOutcomesIntro.eyebrow}
            </span>
            <h2 className={styles.introTitle}>
              {portfolioOutcomesIntro.titleLine1}
              <br />
              <span className={styles.introAccent}>
                {portfolioOutcomesIntro.titleAccent}
              </span>
            </h2>
          </div>
          <div className={styles.introLeadWrap}>
            <p className="portfolio-lead">{portfolioOutcomesIntro.lead}</p>
            <p className={styles.desensitizeNote}>
              <ShieldCheck size={13} aria-hidden />
              <span>
                注：出于信息安全与合规要求，本页展示的所有项目界面与数据均已做脱敏处理。
              </span>
            </p>
          </div>
        </motion.header>

        {/* ========== 1. 旗舰作品直展区：Alpha Insight（极简无框杂志排版 · 1.0 / 2.0 彻底隔离） ========== */}
        <motion.article
          className={styles.flagshipSpread}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <div className={styles.flagshipHeader}>
            <div className={styles.flagshipHeadMain}>
              <span className={styles.flagshipEyebrow}>
                CORE AI FLAGSHIP · 2025 年底 v1.0 → 2026 年中旬 v2.0
              </span>
              <h3 className={styles.flagshipTitle}>{flagshipProject.title}</h3>
              <p className={styles.flagshipDesc}>{flagshipProject.desc}</p>
            </div>

            <div className={styles.flagshipStats} aria-label="核心量化成果">
              <div className={styles.flagshipStatItem}>
                <strong>20+</strong>
                <span>垂直投研 Agent</span>
              </div>
              <div className={styles.flagshipStatItem}>
                <strong>40+</strong>
                <span>工作台与治理页</span>
              </div>
              <div className={styles.flagshipStatItem}>
                <strong>100%</strong>
                <span>PC + iOS 按期交付</span>
              </div>
            </div>
          </div>

          {/* 极简无框版本章节切换条（无盒子、无胶囊，1.0 与 2.0 彻底隔离） */}
          {!!flagshipProject.evolution?.length && (
            <div
              className={styles.versionTabs}
              role="tablist"
              aria-label="Alpha Insight 1.0 到 2.0 版本演进切换"
            >
              {flagshipProject.evolution.map((step) => {
                const isSelected = alphaVersion === step.version;
                const accent = step.version === "v2.0" ? "#6344f5" : "#d97745";
                return (
                  <button
                    key={step.version}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => switchAlphaVersion(step.version)}
                    className={`${styles.versionTab} ${
                      isSelected ? styles.versionTabActive : ""
                    }`}
                  >
                    <span className={styles.versionTabMeta}>
                      <span
                        className={styles.versionTabVer}
                        style={{ color: isSelected ? accent : undefined }}
                      >
                        {step.version}
                      </span>
                      <span className={styles.versionTabTime}>
                        {step.releasedAt}
                      </span>
                    </span>
                    <span className={styles.versionTabTitle}>{step.title}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="alpha-version-tab-underline"
                        className={styles.versionTabLine}
                        style={{ background: accent }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* 自适应色温的沉浸式视觉展台（v1.0 暖白画布 / v2.0 深邃专业暗色终端画布） */}
          {currentAlphaShot && (
            <div
              className={`${styles.flagshipStageShell} ${
                alphaVersion === "v2.0"
                  ? styles.flagshipStageDark
                  : styles.flagshipStageLight
              }`}
            >
              <div className={styles.stageTopBar}>
                <div className={styles.stageMeta}>
                  <span
                    className={`${styles.stageCounter} ${
                      alphaVersion === "v2.0"
                        ? styles.stageCounterDark
                        : styles.stageCounterLight
                    }`}
                  >
                    {String(alphaShotIdx + 1).padStart(2, "0")} /{" "}
                    {String(versionShots.length).padStart(2, "0")}
                  </span>
                  <span className={styles.stageVerLabel}>
                    {alphaVersion} · {currentAlphaShot.releasedAt}
                  </span>
                  <span className={styles.stageShotTitle}>
                    {currentAlphaShot.label}
                  </span>
                </div>

                <div className={styles.stageControls}>
                  <button
                    type="button"
                    className={styles.stageIconBtn}
                    onClick={() =>
                      setAlphaShotIdx((prev) =>
                        prev === 0 ? versionShots.length - 1 : prev - 1
                      )
                    }
                    aria-label="上一张视图"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.stageIconBtn}
                    onClick={() =>
                      setAlphaShotIdx((prev) =>
                        prev === versionShots.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="下一张视图"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.stageZoomBtn}
                    onClick={() =>
                      setLightbox({
                        src: currentAlphaShot.src,
                        label: `${alphaVersion} · ${currentAlphaShot.label}`,
                        caption: currentAlphaShot.caption,
                      })
                    }
                  >
                    <Maximize2 size={13} aria-hidden />
                    <span>放大看细节</span>
                  </button>
                </div>
              </div>

              <div
                className={styles.stageViewport}
                onClick={() =>
                  setLightbox({
                    src: currentAlphaShot.src,
                    label: `${alphaVersion} · ${currentAlphaShot.label}`,
                    caption: currentAlphaShot.caption,
                  })
                }
                role="button"
                tabIndex={0}
                aria-label="点击放大查看高清界面"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightbox({
                      src: currentAlphaShot.src,
                      label: `${alphaVersion} · ${currentAlphaShot.label}`,
                      caption: currentAlphaShot.caption,
                    });
                  }
                }}
              >
                {/* 交叉淡入淡出（Crossfade）：旧图垫底不卸载，彻底消除闪烁与高度跳变 */}
                <AnimatePresence initial={false}>
                  <motion.img
                    key={currentAlphaShot.src}
                    src={currentAlphaShot.src}
                    alt={`${flagshipProject.title} - ${currentAlphaShot.label}`}
                    className={styles.stageMainImg}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>

              {currentAlphaShot.caption && (
                <p className={styles.stageCaption}>{currentAlphaShot.caption}</p>
              )}

              {/* 仅展示当前版本的缩略图（1.0 仅 4 张 / 2.0 仅 8 张，彻底隔离） */}
              <div
                className={styles.stageThumbs}
                role="tablist"
                aria-label={`${alphaVersion} 模块截图`}
              >
                {versionShots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === alphaShotIdx}
                    onClick={() => setAlphaShotIdx(idx)}
                    className={`${styles.stageThumb} ${
                      idx === alphaShotIdx ? styles.stageThumbActive : ""
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.label}
                      className={styles.stageThumbImg}
                      referrerPolicy="no-referrer"
                    />
                    <span className={styles.stageThumbLabel}>{shot.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 原位展开的架构设计与完整复盘（告别居中弹窗） */}
          <div className={styles.flagshipReviewBar}>
            <button
              type="button"
              className={styles.flagshipReviewToggle}
              aria-expanded={flagshipReviewOpen}
              onClick={() => setFlagshipReviewOpen((prev) => !prev)}
            >
              <span>
                {flagshipReviewOpen
                  ? "收起「1.0 → 2.0 三次能力跃迁」"
                  : "查看「1.0 → 2.0 三次能力跃迁」与角色职责"}
              </span>
              {flagshipReviewOpen ? (
                <ChevronUp size={16} aria-hidden />
              ) : (
                <ChevronDown size={16} aria-hidden />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {flagshipReviewOpen && (
              <motion.div
                key="flagship-review"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: easeSilky }}
                className={styles.inlineReviewClip}
              >
                <div className={styles.flagshipReviewBody}>
                  <EditorialCaseStudy project={flagshipProject} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>

        {/* ========== 2. 其余 3 个代表作品：Apple 官网式吸顶叠卡（零点击 · 顺滑滚动） ========== */}
        <div className={styles.secondarySection}>
          <div className={styles.secondaryHeader}>
            <span className={styles.secondaryEyebrow}>
              MORE SELECTED WORK · 更多代表作品
            </span>
            <span className={styles.secondaryHint}>
              向下滚动逐张展开 · 零点击打断
            </span>
          </div>

          <div className={styles.stickyStack}>
            {secondaryProjects.map((project, idx) => (
              <StickyProjectCard
                key={project.id}
                project={project}
                index={idx}
                total={secondaryProjects.length}
                onZoom={setLightbox}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 极简全屏纯图片灯箱（仅用于放大查看高清截图细节） */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.label}
          >
            <div
              className={styles.lightboxInner}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.lightboxBar}>
                <div className={styles.lightboxTitles}>
                  <span className={styles.lightboxLabel}>{lightbox.label}</span>
                  {lightbox.caption && (
                    <span className={styles.lightboxCaption}>
                      {lightbox.caption}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className={styles.lightboxClose}
                  onClick={() => setLightbox(null)}
                  aria-label="关闭大图预览"
                >
                  <X size={18} />
                </button>
              </div>
              <div className={styles.lightboxStage}>
                <img
                  src={lightbox.src}
                  alt={lightbox.label}
                  className={styles.lightboxImg}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
