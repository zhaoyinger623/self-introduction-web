import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  fadeUpItem,
  staggerContainerTight,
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

/** 飞块低代码平台模块化架构蓝图 */
function FlyblockArchitectureVisual() {
  return (
    <div className={styles.archCanvasLight} aria-label="飞块低代码平台模块化架构图">
      <div className={styles.archCanvasHeadLight}>
        <span className={styles.archCanvasBadgeLight}>
          <Layers className={styles.archBadgeIcon} aria-hidden />
          Modular Low-Code Engine
        </span>
        <span className={styles.archCanvasMetaLight}>500+ Apps · 1600+ Pages</span>
      </div>

      <div className={styles.flyblockGrid}>
        <div className={styles.flyblockBlock}>
          <span className={styles.flyblockLabel}>可视化编排层</span>
          <p className={styles.flyblockDesc}>拖拽画布 · Schema 配置 · 实时预览</p>
        </div>
        <div className={styles.flyblockBlock}>
          <span className={styles.flyblockLabel}>标准化组件底座</span>
          <p className={styles.flyblockDesc}>统一设计语言 · 扩展插槽 · 模板市场</p>
        </div>
        <div className={styles.flyblockMetricRow}>
          <div className={styles.flyblockMetric}>
            <strong>500+</strong>
            <span>线上应用</span>
          </div>
          <div className={styles.flyblockMetric}>
            <strong>天 → 小时</strong>
            <span>单页搭建效率</span>
          </div>
          <div className={styles.flyblockMetric}>
            <strong>~400w</strong>
            <span>节约人力成本</span>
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
    title: "Alaya · 业余自研 AI 外部大脑与知识引擎",
    category: "Independent AI Build · Memory & MCP",
    featured: true,
    visualType: "image",
    image: alayaPreview,
    architectureSteps: [
      "Raw Vault 原始仓",
      "情景账本",
      "人机隔离语义层",
      "半星门控 + Git Diff",
      "MCP Historian / Red Team",
    ],
    desc: "工作空闲时间独立构思与全栈打磨的 AI 知识引擎：针对知识库易腐烂与 AI 摘要递归污染（模型坍塌）痛点，落地四层非递归记忆架构、四阶段多 Agent 夜间流水线与 MCP 溯源/压测伙伴。",
    brief: {
      heading: "3 个核心架构设计",
      subtitle: "工作之余独立完成产品、UI 与全栈验证",
      insights: [
        {
          index: "01",
          title: "四层非递归记忆，阻断幻觉回流",
          before: "传统 RAG 与自由摘要在多轮迭代后易产生信息失真与模型坍塌。",
          after: "用 Raw Vault → 情景账本 → 人机隔离语义层 → 元简报，物理隔离原始事实与 AI 派生结论。",
        },
        {
          index: "02",
          title: "半星异常门控 + Git 双栏 Diff",
          before: "全量人工审核知识库成本太高，全自动写入又不敢保证保真度。",
          after: "引入夜间多 Agent 流水线与异常门控，让专家只复核高风险变更，配套 58 套自动化测试。",
        },
        {
          index: "03",
          title: "用 MCP 协议连接外部 AI 客户端",
          before: "知识库往往沦为孤岛，无法直接赋能日常对话与研究工具。",
          after: "通过 MCP 暴露 Historian（溯源）与 Red Team（压测）能力，打通多模态解析与跨端协作。",
        },
      ],
      bottomLine: "我的角色：独立发起人（产品定义 · UI/UX 设计 · 四层记忆架构 · 零构建全栈与 MCP 协议实现）",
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
    title: "HR 工作台 0→1（晋升系统 & 异动系统）",
    category: "Enterprise 0→1 · UX & Tech",
    visualType: "image",
    image: employeePromotion,
    gallery: [
      { src: employeePromotion, label: "新版晋升系统" },
      { src: employeeTransfer, label: "异动审批系统" },
    ],
    desc: "缺专职 UX 且工期紧背景下，兼任技术、UX 与产品三重角色：新版晋升系统获评“公司历史最佳”，1 个月盘活停滞半年的异动系统并完成 PC/移动端上线。",
    brief: {
      heading: "无专职 UX 下的 3 次破局",
      subtitle: "兼任前端负责人、UX 设计与产品方案",
      insights: [
        {
          index: "01",
          title: "自学 UX 补位，获评“公司历史最佳”",
          before: "晋升系统模块复杂且缺专职设计师，极易体验割裂与联调返工。",
          after: "独立产出 20+ 高保真设计稿并沉淀复用组件库，二期一次性全量验收当日上线。",
        },
        {
          index: "02",
          title: "1 个月盘活停滞半年的异动系统",
          before: "团队与业务方双重变动导致项目停摆半年，口径混乱。",
          after: "兼任产品梳理跨部门高频链路，拆解最小上线包，1 个月打通 PC / 移动端核心审批。",
        },
        {
          index: "03",
          title: "Rspress 自动化文档治理多人协作",
          before: "并行研发阶段公共组件重复封装、命名与风格持续漂移。",
          after: "落地代码提交即自动生成可检索组件文档的工程脚本，在 HR / DSTE 业务线持续复用。",
        },
      ],
      bottomLine: "成果与认可：新版晋升系统获评“公司历史最佳” · 本阶段晋升 P6 · 全项目 100% 按期交付",
    },
    detailParagraphs: [
      "晋升系统：自学 UX 独立产出 20+ 高保真设计图，统一评审主链路交互语言并沉淀高复用组件库，二期一次性全量验收当日上线，获评“公司历史最佳”。",
      "异动系统救场：在团队与业务方双重变动下 1 个月内梳理跨部门口径、拆解最小上线包，打通 PC/移动端核心审批链路并恢复持续迭代。",
      "工程协作治理：落地 Rspress 自动化组件文档脚本，提交代码同步生成可检索组件文档，解决多人并行下的重复封装与风格漂移。",
    ],
    tags: ["公司历史最佳", "20+ UX 设计", "PC+移动端", "Rspress"],
  },
  {
    id: "flyblock",
    title: "飞块企业级低代码平台",
    category: "Platform Architecture",
    visualType: "flyblock-arch",
    desc: "针对既有低代码组件残缺与定制难痛点，独立提出「模块化 + 可视化配置」架构并推动跨团队落地，累计支撑 500+ 应用与 1600+ 页面，节约约 400w 人力成本。",
    brief: {
      heading: "从工具重构到规模化降本",
      subtitle: "独立提出架构方案并推动跨业务线落地",
      insights: [
        {
          index: "01",
          title: "「模块化 + 可视化」平衡通用与定制",
          before: "既有平台组件残缺、UI 割裂，复杂业务依然只能回到硬编码。",
          after: "独立调研竞品并抽象渲染与 Schema 配置底座，预留扩展插槽覆盖长尾定制需求。",
        },
        {
          index: "02",
          title: "从“提需求排期”转为“业务自助搭建”",
          before: "中后台页面高度依赖研发排期，单页交付周期按天计算。",
          after: "沉淀模板体系并跨团队宣讲答疑，将单页搭建效率由天级压缩至小时级。",
        },
        {
          index: "03",
          title: "长期稳定运行的规模化业务价值",
          before: "外采低代码受限于信息安全与长期采购成本。",
          after: "自研平台稳定运行至今，累计支撑 500+ 应用与 1600+ 页面，保守节约约 400w 人力成本。",
        },
      ],
      bottomLine: "我的角色：核心前端开发与架构提出者（方案选型 · MVP 引擎落地 · 模板建设与跨团队推广）",
    },
    detailParagraphs: [
      "架构选型：独立完成竞品与差距分析，提出「模块化 + 可视化配置」架构并预留扩展插槽，平衡平台通用性与复杂业务定制需求。",
      "规模化落地：完成 MVP 核心研发与模板体系建设，通过宣讲答疑推动多业务线从“提需求排期”转为“自助搭建”，单页开发耗时由天级缩至小时级，赋能业务用户累计自助搭建 500+ 应用与 1600+ 页面。",
    ],
    tags: ["低代码架构", "500+ 应用", "1600+ 页面", "降本 400w"],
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

  // 其余代表作品：零弹窗原位展开
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null
  );
  const [secondaryShotIdx, setSecondaryShotIdx] = useState(0);
  const inlinePanelRef = useRef<HTMLDivElement | null>(null);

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

  const toggleSecondaryProject = useCallback((id: string) => {
    setSecondaryShotIdx(0);
    setExpandedProjectId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        requestAnimationFrame(() => {
          inlinePanelRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        });
      }
      return next;
    });
  }, []);

  const expandedProject = useMemo(
    () => secondaryProjects.find((p) => p.id === expandedProjectId) ?? null,
    [secondaryProjects, expandedProjectId]
  );

  const renderCardVisual = (project: MergedProject) => {
    if (project.visualType === "alaya-arch") {
      return <AlayaArchitectureVisual />;
    }
    if (project.visualType === "flyblock-arch") {
      return <FlyblockArchitectureVisual />;
    }
    return (
      <img
        src={project.image}
        alt={project.title}
        referrerPolicy="no-referrer"
      />
    );
  };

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
          <p className="portfolio-lead">{portfolioOutcomesIntro.lead}</p>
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

        {/* ========== 2. 其余 3 个代表作品：3 列网格 + 原位平滑展开（零弹窗） ========== */}
        <div className={styles.secondarySection}>
          <div className={styles.secondaryHeader}>
            <span className={styles.secondaryEyebrow}>
              MORE SELECTED WORK · 更多代表作品
            </span>
            <span className={styles.secondaryHint}>
              点击任意项目卡片，在下方原位展开完整架构与复盘
            </span>
          </div>

          <motion.div
            className={styles.secondaryGrid}
            variants={staggerContainerTight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSection}
          >
            {secondaryProjects.map((project) => {
              const isExpanded = expandedProjectId === project.id;
              return (
                <motion.div key={project.id} variants={fadeUpItem}>
                  <article
                    className={`portfolio-card ${styles.secondaryCard} ${
                      isExpanded ? styles.secondaryCardActive : ""
                    }`}
                    onClick={() => toggleSecondaryProject(project.id)}
                  >
                    <div className="portfolio-card-media">
                      {renderCardVisual(project)}
                      <span
                        className={`portfolio-card-cat ${
                          project.featured ? styles.featuredCat : ""
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <div className="portfolio-card-body">
                      {project.phase && (
                        <p className={styles.phaseLine}>
                          {project.phase} · {project.timeline}
                        </p>
                      )}
                      <h3 className="portfolio-card-title">{project.title}</h3>
                      <p className={`portfolio-card-desc ${styles.mergedDesc}`}>
                        {project.desc}
                      </p>

                      {!!project.highlights?.length && (
                        <div className={styles.highlightRow}>
                          {project.highlights.slice(0, 3).map((h) => (
                            <span key={h} className={styles.highlightTag}>
                              {h}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className={styles.cardFooter}>
                        <span className={styles.cardCtaText}>
                          {isExpanded
                            ? "收起案例与架构复盘"
                            : "原位展开案例与复盘"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp
                            className={styles.cardCtaIcon}
                            strokeWidth={2}
                            aria-hidden
                          />
                        ) : (
                          <ChevronDown
                            className={styles.cardCtaIcon}
                            strokeWidth={2}
                            aria-hidden
                          />
                        )}
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </motion.div>

          {/* 其余作品的原位通栏详情展板 */}
          <div ref={inlinePanelRef}>
            <AnimatePresence mode="wait">
              {expandedProject && (
                <motion.article
                  key={expandedProject.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: easeSilky }}
                  className={styles.inlineCasePanel}
                >
                  <div className={styles.inlinePanelHead}>
                    <div>
                      <span className={styles.inlinePanelPhase}>
                        {expandedProject.category} · {expandedProject.timeline}
                      </span>
                      <h3 className={styles.inlinePanelTitle}>
                        {expandedProject.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      className={styles.inlinePanelClose}
                      onClick={() => setExpandedProjectId(null)}
                      aria-label="收起案例详情"
                    >
                      <X size={16} aria-hidden />
                      <span>收起</span>
                    </button>
                  </div>

                  {/* 视觉展示区（单图 / 双图切换 / 架构蓝图） */}
                  <div className={styles.inlinePanelVisual}>
                    {expandedProject.visualType === "alaya-arch" ? (
                      <AlayaArchitectureVisual />
                    ) : expandedProject.visualType === "flyblock-arch" ? (
                      <FlyblockArchitectureVisual />
                    ) : (expandedProject.gallery?.length ?? 0) > 0 ? (
                      (() => {
                        const items = expandedProject.gallery ?? [];
                        const current = items[secondaryShotIdx] ?? items[0];
                        return (
                          <div className={styles.inlineGallery}>
                            <div className={styles.inlineGalleryTabs}>
                              {items.map((item, idx) => (
                                <button
                                  key={item.src}
                                  type="button"
                                  onClick={() => setSecondaryShotIdx(idx)}
                                  className={`${styles.inlineGalleryTab} ${
                                    idx === secondaryShotIdx
                                      ? styles.inlineGalleryTabActive
                                      : ""
                                  }`}
                                >
                                  {item.label}
                                </button>
                              ))}
                              <button
                                type="button"
                                className={styles.inlineGalleryZoom}
                                onClick={() =>
                                  setLightbox({
                                    src: current.src,
                                    label: `${expandedProject.title} · ${current.label}`,
                                  })
                                }
                              >
                                <Maximize2 size={13} aria-hidden />
                                <span>放大</span>
                              </button>
                            </div>
                            <div
                              className={styles.inlineSingleFrame}
                              onClick={() =>
                                setLightbox({
                                  src: current.src,
                                  label: `${expandedProject.title} · ${current.label}`,
                                })
                              }
                            >
                              <img
                                src={current.src}
                                alt={current.label}
                                className={styles.inlineSingleImg}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        );
                      })()
                    ) : expandedProject.image ? (
                      <div
                        className={styles.inlineSingleFrame}
                        onClick={() =>
                          setLightbox({
                            src: expandedProject.image!,
                            label: expandedProject.title,
                          })
                        }
                      >
                        <img
                          src={expandedProject.image}
                          alt={expandedProject.title}
                          className={styles.inlineSingleImg}
                          referrerPolicy="no-referrer"
                        />
                        <span className={styles.inlineSingleZoomHint}>
                          <Maximize2 size={13} aria-hidden />
                          点击放大查看
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {!!expandedProject.architectureSteps?.length && (
                    <div
                      className={styles.archFlow}
                      aria-label="系统核心架构链路"
                    >
                      {expandedProject.architectureSteps.map((step, idx) => (
                        <span key={step} className={styles.archStepWrap}>
                          <span className={styles.archStep}>{step}</span>
                          {idx <
                            (expandedProject.architectureSteps?.length ?? 0) -
                              1 && (
                            <span className={styles.archArrow} aria-hidden>
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  <EditorialCaseStudy project={expandedProject} />
                </motion.article>
              )}
            </AnimatePresence>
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
