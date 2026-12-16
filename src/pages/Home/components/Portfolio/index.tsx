import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { Modal } from "antd";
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
  fadeUpItem,
  staggerContainerTight,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

type GalleryShot = {
  src: string;
  label: string;
  caption?: string;
  version?: "v1.0" | "v2.0";
  releasedAt?: string;
};

type VersionEvolutionStep = {
  version: "v1.0" | "v2.0";
  releasedAt: string;
  title: string;
  summary: string;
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
  gallery?: string[];
  galleryItems?: GalleryShot[];
  desc: string;
  detailParagraphs: string[];
  tags: string[];
};

type MergedProject = Project &
  Partial<Omit<ProjectOutcome, "projectId">> & {
    displayTags: string[];
  };

/** Alaya 四层非递归记忆 + MCP 架构蓝图（用于卡片封面与弹窗顶部） */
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
    title: "Alpha Insight 1.0 → 2.0 · 多 Agent 价值投资与智能投研系统",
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
        label: "1.0 · 多大师对话投研",
        caption: "2025 年底推出 Alpha Insight 1.0：支持查理·芒格、巴菲特、段永平等投资大师同屏辩论与观点碰撞，快速验证 AI 投研价值",
      },
      {
        src: alphaV1MissionPlan,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "1.0 · Mission 任务规划",
        caption: "1.0 Mission Chat：基于自然语言指令自动拆解多步骤投研任务计划，支持人工确认后执行并实时追踪进度与产物文件",
      },
      {
        src: alphaV1MissionResult,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "1.0 · 定时任务与决策输出",
        caption: "1.0 自动化投研闭环：支持每日定时任务调度、执行日志留痕与结构化持仓决策建议（mission_result.md）输出",
      },
      {
        src: alphaV1Skills,
        version: "v1.0",
        releasedAt: "2025 年底",
        label: "1.0 · Skills 技能编排",
        caption: "1.0 投资方法论沉淀：上传参考资料与组合已有技能，自动生成可复用、可发布的标准化 skill.md 投研技能",
      },
      {
        src: alphaV2WorkflowDag,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · 调度中心 DAG 编排",
        caption: "2026 年中旬演进至 2.0 专业多 Agent 投研终端：可视化投资审查 DAG 流程图、步骤详情与异常处理规范",
      },
      {
        src: alphaV2Trace,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · 深度分析执行轨迹",
        caption: "69 步全链路可观测轨迹：输入 / 技能 / 模型 / 方法时序矩阵与节点耗时追踪",
      },
      {
        src: alphaV2Panorama,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · AI 产业链全景",
        caption: "五层 AI 价值链（能源 / 芯片 / 基础设施 / 模型 / 应用）与市场估值利率联动看板",
      },
      {
        src: alphaV2WorkflowList,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · 工作流矩阵",
        caption: "覆盖宏观周期、产业看板、深度分析、财报解读与投资审查的多场景自动化工作流",
      },
      {
        src: alphaV2Assistant,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · 调度助手工具链",
        caption: "对话式调度助手：支持定时/单次任务编排、新闻检索与网页正文抓取工具链",
      },
      {
        src: alphaV2Kline,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · K 线与指标叠加",
        caption: "个股行情 K 线图叠加 PE (TTM) 与年化 ROCE 财务趋势曲线",
      },
      {
        src: alphaV2Financials,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · 财务趋势与三表",
        caption: "十年财务趋势可视化与利润表 / 资产负债表 / 现金流量表横向对比",
      },
      {
        src: alphaV2Earnings,
        version: "v2.0",
        releasedAt: "2026 年中旬",
        label: "2.0 · AI 财报追踪",
        caption: "AI 财报速览与预期对比、华尔街分析师评级与目标价动态聚合",
      },
    ],
    desc: "团队核心 AI 旗舰系统：2025 年底推出 1.0 多大师对话投研完成 0→1 破局，2026 年中旬演进至 2.0 专业多 Agent 投研终端，基于 Python/FastAPI + LangChain/Agno 编排 20+ 垂直 Agent，交付 40+ 页面工作台并 100% 按期上线 PC + iOS 双端。",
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
    gallery: [employeeTransfer],
    desc: "缺专职 UX 且工期紧背景下，兼任技术、UX 与产品三重角色：新版晋升系统获评“公司历史最佳”，1 个月盘活停滞半年的异动系统并完成 PC/移动端上线。",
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

const Portfolio: React.FC = () => {
  const mergedProjects = useMemo(() => mergeProjects(projects), []);
  const [active, setActive] = useState<MergedProject | null>(null);
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  const openProject = useCallback((project: MergedProject) => {
    // 若包含 v2.0 演进截图，默认先定位到 2.0 旗舰封面，同时可一键切回 1.0 对比演进
    const firstV2Idx =
      project.galleryItems?.findIndex((shot) => shot.version === "v2.0") ?? -1;
    setActiveShotIdx(firstV2Idx >= 0 ? firstV2Idx : 0);
    setActive(project);
  }, []);

  const close = useCallback(() => setActive(null), []);

  const hasOutcome = (p: MergedProject) => Boolean(p.goal && p.outcome);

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

        <motion.div
          className="portfolio-cards"
          variants={staggerContainerTight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSection}
        >
          {mergedProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUpItem}
              className={`portfolio-card-motion-wrap ${
                project.featured ? "portfolio-card-featured-wrap" : ""
              }`}
            >
              <article
                className={`portfolio-card ${
                  project.featured ? "portfolio-card-featured" : ""
                }`}
                onClick={() => openProject(project)}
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
                  {hasOutcome(project) && (
                    <p className={styles.phaseLine}>
                      {project.phase} · {project.timeline}
                    </p>
                  )}
                  <h3 className="portfolio-card-title">{project.title}</h3>
                  <p className={`portfolio-card-desc ${styles.mergedDesc}`}>
                    {project.desc}
                  </p>
                  {!!project.evolution?.length && (
                    <div
                      className={styles.evolutionTrack}
                      aria-label="产品版本演进历程"
                    >
                      {project.evolution.map((step, idx) => (
                        <div key={step.version} className={styles.evolutionUnit}>
                          <div
                            className={`${styles.evolutionCard} ${
                              step.version === "v2.0"
                                ? styles.evolutionCardCurrent
                                : ""
                            }`}
                          >
                            <div className={styles.evolutionHead}>
                              <span
                                className={`${styles.evolutionVer} ${
                                  step.version === "v2.0"
                                    ? styles.evolutionVerCurrent
                                    : ""
                                }`}
                              >
                                {step.version}
                              </span>
                              <span className={styles.evolutionTime}>
                                {step.releasedAt}
                              </span>
                            </div>
                            <div className={styles.evolutionTitle}>
                              {step.title}
                            </div>
                            <div className={styles.evolutionSummary}>
                              {step.summary}
                            </div>
                          </div>
                          {idx < (project.evolution?.length ?? 0) - 1 && (
                            <span
                              className={styles.evolutionArrow}
                              aria-hidden
                            >
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {project.featured && !!project.architectureSteps?.length && (
                    <div
                      className={styles.archFlow}
                      aria-label="系统核心架构链路"
                    >
                      {project.architectureSteps.map((step, idx) => (
                        <span key={step} className={styles.archStepWrap}>
                          <span className={styles.archStep}>{step}</span>
                          {idx < (project.architectureSteps?.length ?? 0) - 1 && (
                            <span className={styles.archArrow} aria-hidden>
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                  {hasOutcome(project) && !!project.highlights?.length && (
                    <div className={styles.highlightRow}>
                      {project.highlights.slice(0, 3).map((h) => (
                        <span key={h} className={styles.highlightTag}>
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className={styles.cardFooter}>
                    <span className={styles.cardCtaText}>查看完整案例与架构复盘</span>
                    <ArrowUpRight className={styles.cardCtaIcon} strokeWidth={2} aria-hidden />
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Modal
        rootClassName="portfolio-detail-modal-root"
        open={!!active}
        onCancel={close}
        footer={null}
        centered
        width="min(92vw, 960px)"
        destroyOnClose
        closable={false}
        styles={{
          body: { padding: 0 },
        }}
      >
        {active && (
          <div className="portfolio-detail">
            <div className="portfolio-detail-toolbar">
              <h3 className={`portfolio-detail-title ${styles.modalTitle}`}>
                {active.title}
              </h3>
              <button
                type="button"
                className="portfolio-detail-close"
                onClick={close}
                aria-label="关闭"
              >
                <X className="portfolio-detail-close-icon" strokeWidth={2.25} />
              </button>
            </div>
            <div className="portfolio-detail-shot">
              {active.visualType === "alaya-arch" ? (
                <AlayaArchitectureVisual />
              ) : active.visualType === "flyblock-arch" ? (
                <FlyblockArchitectureVisual />
              ) : (active.galleryItems?.length ?? 0) > 0 ? (
                (() => {
                  const shots = active.galleryItems ?? [];
                  const current = shots[activeShotIdx] ?? shots[0];
                  const total = shots.length;
                  const evolutionSteps = active.evolution ?? [];
                  return (
                    <div className={styles.showcaseWrap}>
                      {evolutionSteps.length > 0 && (
                        <div
                          className={styles.showcaseEvolutionBar}
                          role="group"
                          aria-label="版本演进对比切换"
                        >
                          {evolutionSteps.map((step, idx) => {
                            const isCurrentVer =
                              current.version === step.version;
                            const targetIdx = shots.findIndex(
                              (s) => s.version === step.version
                            );
                            const verCount = shots.filter(
                              (s) => s.version === step.version
                            ).length;
                            return (
                              <div
                                key={step.version}
                                className={styles.showcaseEvoUnit}
                              >
                                <button
                                  type="button"
                                  className={`${styles.showcaseEvoBtn} ${
                                    isCurrentVer
                                      ? styles.showcaseEvoBtnActive
                                      : ""
                                  }`}
                                  onClick={() => {
                                    if (targetIdx >= 0) {
                                      setActiveShotIdx(targetIdx);
                                    }
                                  }}
                                >
                                  <div className={styles.showcaseEvoTop}>
                                    <span
                                      className={`${styles.showcaseEvoBadge} ${
                                        step.version === "v2.0"
                                          ? styles.showcaseEvoBadgeV2
                                          : styles.showcaseEvoBadgeV1
                                      }`}
                                    >
                                      {step.version}
                                    </span>
                                    <span className={styles.showcaseEvoTime}>
                                      {step.releasedAt}
                                    </span>
                                    <span className={styles.showcaseEvoCount}>
                                      {verCount} 视图
                                    </span>
                                  </div>
                                  <div className={styles.showcaseEvoTitle}>
                                    {step.title}
                                  </div>
                                  <div className={styles.showcaseEvoDesc}>
                                    {step.summary}
                                  </div>
                                </button>
                                {idx < evolutionSteps.length - 1 && (
                                  <span
                                    className={styles.showcaseEvoArrow}
                                    aria-hidden
                                  >
                                    →
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className={styles.showcaseBar}>
                        <div className={styles.showcaseMeta}>
                          <span className={styles.showcaseCounter}>
                            {String(activeShotIdx + 1).padStart(2, "0")} /{" "}
                            {String(total).padStart(2, "0")}
                          </span>
                          {current.version && (
                            <span
                              className={`${styles.showcaseVerPill} ${
                                current.version === "v2.0"
                                  ? styles.showcaseVerPillV2
                                  : styles.showcaseVerPillV1
                              }`}
                            >
                              {current.version}
                              {current.releasedAt
                                ? ` · ${current.releasedAt}`
                                : ""}
                            </span>
                          )}
                          <span className={styles.showcaseLabel}>
                            {current.label}
                          </span>
                        </div>
                        <div className={styles.showcaseControls}>
                          <button
                            type="button"
                            className={styles.showcaseNavBtn}
                            onClick={() =>
                              setActiveShotIdx((prev) =>
                                prev === 0 ? total - 1 : prev - 1
                              )
                            }
                            aria-label="上一张界面截图"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            className={styles.showcaseNavBtn}
                            onClick={() =>
                              setActiveShotIdx((prev) =>
                                prev === total - 1 ? 0 : prev + 1
                              )
                            }
                            aria-label="下一张界面截图"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div className={styles.showcaseStage}>
                        <img
                          key={current.src}
                          src={current.src}
                          alt={`${active.title} - ${current.label}`}
                          className={styles.showcaseStageImg}
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {current.caption && (
                        <p className={styles.showcaseCaption}>
                          {current.caption}
                        </p>
                      )}

                      <div
                        className={styles.showcaseThumbs}
                        role="tablist"
                        aria-label="系统模块截图切换"
                      >
                        {shots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            role="tab"
                            aria-selected={idx === activeShotIdx}
                            className={`${styles.showcaseThumb} ${
                              idx === activeShotIdx
                                ? styles.showcaseThumbActive
                                : ""
                            }`}
                            onClick={() => setActiveShotIdx(idx)}
                          >
                            <img
                              src={shot.src}
                              alt={shot.label}
                              className={styles.showcaseThumbImg}
                              referrerPolicy="no-referrer"
                            />
                            <span className={styles.showcaseThumbLabel}>
                              {shot.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()
              ) : (active.gallery?.length ?? 0) > 0 ? (
                <>
                  <div className={styles.detailShotFrame}>
                    <img
                      src={active.image}
                      alt={`${active.title} 界面截图 1`}
                      className={styles.detailShotFrameImg}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {(active.gallery ?? []).map((src, i) => (
                    <div
                      key={src}
                      className={`${styles.detailShotFrame} ${styles.detailShotFollow}`}
                    >
                      <img
                        src={src}
                        alt={`${active.title} 界面截图 ${i + 2}`}
                        className={styles.detailShotFrameImg}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </>
              ) : (
                <img
                  src={active.image}
                  alt={`${active.title} 完整截图`}
                  className="portfolio-detail-shot-img"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
            <div className="portfolio-detail-copy">
              {hasOutcome(active) && !!active.highlights?.length && (
                <div className={styles.modalDetailSection}>
                  <h4 className={styles.modalSectionLabel}>成果快照</h4>
                  <div className={styles.modalHighlightRow}>
                    {active.highlights.map((h) => (
                      <span key={h} className={styles.highlightTag}>
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.modalDetailSection}>
                <div className={styles.modalCaseCard}>
                  <h4 className={styles.modalCaseCardTitle}>架构设计与工程验证</h4>
                  <div className={styles.modalCaseRows}>
                    {active.detailParagraphs.map((p, i) => (
                      <p key={i} className={styles.modalCaseItem}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {hasOutcome(active) && (
                <div className={styles.modalDetailSection}>
                  <h4 className={styles.modalSectionLabel}>结果与影响</h4>
                  <div className={styles.modalMetaRow}>
                    <span className={styles.modalMetaChip}>{active.phase}</span>
                    <span className={styles.modalMetaChip}>
                      {active.timeline}
                    </span>
                    {active.myRole && (
                      <span className={styles.modalMetaChip}>
                        {active.myRole}
                      </span>
                    )}
                  </div>
                  <div className={styles.modalSpecTable}>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>目标</span>
                      <span className={styles.modalPlainText}>
                        {active.goal}
                      </span>
                    </div>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>
                        背景（冲突）
                      </span>
                      <span className={styles.modalPlainText}>
                        {active.context}
                      </span>
                    </div>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>
                        决策（取舍）
                      </span>
                      <span className={styles.modalPlainText}>
                        {active.tradeoff}
                      </span>
                    </div>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>
                        行动（主导）
                      </span>
                      <span className={styles.modalPlainText}>
                        {active.ownership}
                      </span>
                    </div>
                    <div className={styles.modalPlainItemActions}>
                      <span className={styles.modalPlainLabel}>
                        关键动作（方法）
                      </span>
                      <ul className={styles.modalActionList}>
                        {active.actions?.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>
                        结果（数字）
                      </span>
                      <span className={styles.modalPlainText}>
                        {active.outcome}
                      </span>
                    </div>
                    <div className={styles.modalPlainItem}>
                      <span className={styles.modalPlainLabel}>
                        沉淀（可复用）
                      </span>
                      <span className={styles.modalPlainText}>
                        {active.reusability}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Portfolio;
