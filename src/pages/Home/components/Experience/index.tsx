import { useMemo, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, MapPin, CalendarDays } from "lucide-react";
import cdutLogo from "../../../../assets/cdut.png";
import cmbLogo from "../../../../assets/cmbbank.png";
import ximaLogo from "../../../../assets/ximalogo.png";
import styles from "./index.module.less";
import {
  easeSilky,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

type CompassMilestone = {
  id: string;
  year: string;
  shortLabel: string;
  angle?: number;
  t: number; // 0..1 position along the rising arc
  stageId: number;
  role: string;
  org: string;
  logo: string;
  period: string;
  summary: ReactNode;
  outcomes: ReactNode[];
  badges: string[];
};

type RoleStage = {
  id: number;
  index: string;
  period: string;
  role: string;
  quote: string;
  accent: string;
  orbColor: string;
  orbCx: number;
  orbCy: number;
  defaultMilestoneIndex: number;
};

const ROLE_STAGES: RoleStage[] = [
  {
    id: 0,
    index: "01",
    period: "2017 — 2023",
    role: "前端开发工程师",
    quote: "先把代码、交互与工程细节做到扎实可靠。",
    accent: "#d97745",
    orbColor: "#FFDCC6",
    orbCx: 185,
    orbCy: 152,
    defaultMilestoneIndex: 1,
  },
  {
    id: 1,
    index: "02",
    period: "2023 — 2024",
    role: "前端技术负责人",
    quote: "走出单点编码，用架构、设计与带队放大团队产能。",
    accent: "#1b9c6b",
    orbColor: "#C9F5E1",
    orbCx: 440,
    orbCy: 112,
    defaultMilestoneIndex: 3,
  },
  {
    id: 2,
    index: "03",
    period: "2025 — 至今",
    role: "AI 产品负责人",
    quote: "AI 提速执行，我用广度、判断力与审美定义产品。",
    accent: "#6344f5",
    orbColor: "#DDD4FF",
    orbCx: 705,
    orbCy: 96,
    defaultMilestoneIndex: 5,
  },
];

const milestones: CompassMilestone[] = [
  {
    id: "2017",
    year: "2017",
    shortLabel: "校园筑基",
    t: 0.04,
    stageId: 0,
    role: "计算机系 · 数字媒体技术（本科）",
    org: "成都理工大学（双一流）",
    logo: cdutLogo,
    period: "2017.09 – 2021.06",
    summary:
      "系统学习计算机基础、软件工程与交互设计方法，形成扎实的工程架构思维与产品审美底座。",
    outcomes: [
      "GPA 3.5 / 5.0，专业排名前 5%，奠定扎实的计算机与工程基础。",
      "兼修交互与视觉表达，为后续跨角色承担 UX/产品方案打下底座。",
    ],
    badges: ["国家优秀奖学金", "校级优秀毕业生", "校级优秀干部"],
  },
  {
    id: "2021",
    year: "2021",
    shortLabel: "招行深耕",
    t: 0.22,
    stageId: 0,
    role: "Web 前端开发工程师",
    org: "招商银行 · 招银网络科技",
    logo: cmbLogo,
    period: "2021.07 – 2023.07",
    summary:
      "负责中间业务收入定价系统 PC/移动端全量重构与体验统一，协同后端开发并兼任产品设计与项目管理。",
    outcomes: [
      "完成核心业务系统 PC/移动端全量重构，解决老系统跨端割裂与迭代低效问题。",
      "兼任产品方案与跨团队项目管理，考取招行数字产品认证，保障重点项目按期上线。",
    ],
    badges: ["前端编程比赛第一名", "团队创新大赛多项一等奖", "招行数字产品认证"],
  },
  {
    id: "2023",
    year: "2023",
    shortLabel: "平台架构",
    t: 0.41,
    stageId: 1,
    role: "核心前端开发 · 平台架构",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2023.07 – 2024.01",
    summary:
      "针对原低代码平台组件残缺、UI 不统一与定制难痛点，独立提出「模块化 + 可视化配置」架构并主导企业级重构。",
    outcomes: [
      "飞块低代码平台稳定运行至今，赋能业务用户累计自助搭建 500+ 应用与 1600+ 页面。",
      "单页开发耗时由天级缩至小时级，保守估计节约约 400w 人力成本。",
    ],
    badges: ["500+ 线上应用", "降本约 400w", "跨团队推广落地"],
  },
  {
    id: "2024",
    year: "2024",
    shortLabel: "产研破界",
    t: 0.59,
    stageId: 1,
    role: "Web 前端技术负责人（兼 UX / 产品 · 晋升 P6）",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2024.01 – 2025.07",
    summary: (
      <>
        统筹前端团队排期与风险管控，缺专职 UX 下独立突破角色边界，推动 HR 工作台 0→1 与前端 + AI 提效方案落地，凭借突出产研表现于本阶段
        <strong className={styles.hitBold}>晋升 P6</strong>。
      </>
    ),
    outcomes: [
      <>
        自学 UX 独立产出 20+ 高保真设计图，新版晋升系统获评
        <strong className={styles.hitBold}>“公司历史最佳”</strong>
        ，并在本阶段顺利
        <strong className={styles.hitBold}>晋升 P6</strong>。
      </>,
      "1 个月盘活停滞半年的异动系统并上线 PC/移动端；带领团队实现全项目 100% 按期交付。",
    ],
    badges: ["晋升 P6", "2024 AI 创新大赛一等奖", "2024 季度优秀员工", "晋升系统历史最佳"],
  },
  {
    id: "2025",
    year: "2025",
    shortLabel: "AI 产品负责人",
    t: 0.78,
    stageId: 2,
    role: "AI 产品负责人 · Alpha Insight 1.0 破局落地",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2025.08 – 2025.12",
    summary: (
      <>
        2025 年
        <strong className={styles.hitBold}>晋升为 AI 产品负责人</strong>
        ，正式启动多 Agent 项目开发；在团队零 AI 经验背景下，从 0 到 1 主导搭建核心 AI 投研系统，于
        <strong className={styles.hitBold}> 2025 年底推出 Alpha Insight 1.0</strong>
        （多大师对话投研形态，覆盖美/港/A 股）。
      </>
    ),
    outcomes: [
      "基于 Python/FastAPI + LangChain/Agno 完成多角色投资大师同屏辩论与 20+ 垂直 Agent 编排底座。",
      "快速验证 AI 价值投资核心链路，推动团队 100% 按期完成 1.0 版本 PC + iOS 双端上线。",
    ],
    badges: ["2025 晋升 AI 产品负责人", "2025 年底推出 1.0", "20+ 垂直 Agent"],
  },
  {
    id: "2026",
    year: "2026",
    shortLabel: "2.0 专业演进",
    t: 0.96,
    stageId: 2,
    role: "AI 产品负责人 · Alpha Insight 2.0 演进 & Alaya 探索",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2026 – 至今",
    summary: (
      <>
        主导核心系统从 1.0 对话形态全面升级，于
        <strong className={styles.hitBold}> 2026 年中旬推出 Alpha Insight 2.0</strong>
        专业多 Agent 投研终端；同时利用工作空闲时间，基于前沿{" "}
        <strong className={styles.hitBold}>LLM Wiki</strong>{" "}
        理念独立打磨 <strong className={styles.hitBold}>Alaya</strong> AI 知识引擎。
      </>
    ),
    outcomes: [
      "2026 年中旬交付 Alpha Insight 2.0：落地可视化 DAG 调度编排、69 步全链路执行轨迹观测、五层 AI 产业链全景与专业财务/财报终端。",
      "工作之余将 LLM Wiki 理念工程化落地（Alaya），实现原文与 AI 笔记隔离防幻觉、高风险双栏 Diff 复核与 MCP 跨工具调用。",
    ],
    badges: ["2026 年中旬推出 2.0", "1.0 → 2.0 演进", "业余自研 LLM Wiki"],
  },
];

/**
 * 二次贝塞尔上升弧线：从左下 (60, 178) 优雅攀升至右上 (820, 74)
 * 兼具日晷罗盘的精密秩序与 Claude 曲线的生长张力
 */
const P0 = { x: 60, y: 176 };
const P1 = { x: 420, y: 52 };
const P2 = { x: 820, y: 74 };

function pointOnArc(t: number) {
  const mt = 1 - t;
  const x = mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x;
  const y = mt * mt * P0.y + 2 * mt * t * P1.y + t * t * P2.y;
  // 切线向量用于计算法线刻度
  const dx = 2 * mt * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * mt * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  const len = Math.hypot(dx, dy) || 1;
  return { x, y, nx: -dy / len, ny: dx / len };
}

const ARC_PATH = `M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`;

const Experience: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(milestones.length - 1);

  const active = milestones[activeIndex];
  const activeStage = ROLE_STAGES[active.stageId];
  const activePt = pointOnArc(active.t);

  const arcTicks = useMemo(() => {
    const count = 42;
    return Array.from({ length: count + 1 }, (_, i) => {
      const t = i / count;
      const p = pointOnArc(t);
      const isMajor = i % 7 === 0;
      const len = isMajor ? 10 : 5;
      return {
        key: i,
        x1: p.x + p.nx * 4,
        y1: p.y + p.ny * 4,
        x2: p.x + p.nx * (4 + len),
        y2: p.y + p.ny * (4 + len),
        isMajor,
      };
    });
  }, []);

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.eyebrow}>
            <Compass className={styles.eyebrowIcon} aria-hidden />
            Living Arc Compass · 2017 — 2026
          </span>
          <h2 className={styles.title}>个人成长与职业时间罗盘</h2>
          <p className={styles.lead}>
            沿着成长弧线点击任意角色或年份刻度，追溯我从前端开发工程师、前端技术负责人到 AI 产品负责人的完整跃迁。
          </p>
        </motion.header>

        {/* 唯一一张统一柔光主画布：半圆弧形有机罗盘 + 下方一体化叙事详情 */}
        <motion.div
          className={styles.unifiedCanvas}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          {/* 顶部三段极简角色章节索引 */}
          <div className={styles.stageTabs} role="tablist" aria-label="角色成长阶段">
            {ROLE_STAGES.map((stage) => {
              const isSelected = active.stageId === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(stage.defaultMilestoneIndex)}
                  className={`${styles.stageTab} ${isSelected ? styles.stageTabActive : ""}`}
                >
                  <span className={styles.stageTabTop}>
                    <span
                      className={styles.stageTabIdx}
                      style={{ color: isSelected ? stage.accent : undefined }}
                    >
                      {stage.index}
                    </span>
                    <span className={styles.stageTabPeriod}>{stage.period}</span>
                  </span>
                  <span className={styles.stageTabRole}>{stage.role}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="living-arc-tab-underline"
                      className={styles.stageTabLine}
                      style={{ background: stage.accent }}
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 中央：Claude × Muse 半圆弧形有机时间罗盘 */}
          <div className={styles.arcStage}>
            <svg
              viewBox="0 0 880 226"
              className={styles.arcSvg}
              role="img"
              aria-label="2017至2026半圆弧形职业成长时间罗盘"
            >
              <defs>
                <linearGradient id="arc-growth-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E68A5C" />
                  <stop offset="48%" stopColor="#28B981" />
                  <stop offset="100%" stopColor="#6344F5" />
                </linearGradient>
              </defs>

              {/* 三枚柔和有机光晕色块（随当前阶段呼吸点亮） */}
              {ROLE_STAGES.map((stage) => {
                const isSelected = active.stageId === stage.id;
                return (
                  <motion.circle
                    key={stage.id}
                    cx={stage.orbCx}
                    cy={stage.orbCy}
                    fill={stage.orbColor}
                    animate={{
                      r: isSelected ? 74 : 46,
                      opacity: isSelected ? 0.62 : 0.24,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  />
                );
              })}

              {/* 精密日晷弧线刻度 */}
              {arcTicks.map((tk) => (
                <line
                  key={tk.key}
                  x1={tk.x1}
                  y1={tk.y1}
                  x2={tk.x2}
                  y2={tk.y2}
                  stroke={
                    tk.isMajor
                      ? "rgba(24, 22, 43, 0.24)"
                      : "rgba(24, 22, 43, 0.09)"
                  }
                  strokeWidth={tk.isMajor ? 1.2 : 0.8}
                  strokeLinecap="round"
                />
              ))}

              {/* 底层完整细弧轨 */}
              <path
                d={ARC_PATH}
                fill="none"
                stroke="rgba(24, 22, 43, 0.14)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* 动态高亮成长弧线（随选中年份丝滑延展） */}
              <motion.path
                d={ARC_PATH}
                fill="none"
                stroke="url(#arc-growth-grad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                animate={{ pathLength: active.t }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* 沿弧线滑行的发光指示光环 */}
              <motion.g
                animate={{ x: activePt.x, y: activePt.y }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 22,
                  mass: 0.8,
                }}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  fill="none"
                  stroke={activeStage.accent}
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="13"
                  fill={activeStage.accent}
                  fillOpacity="0.14"
                />
              </motion.g>

              {/* 6 个可点击年份刻度节点 */}
              {milestones.map((m, idx) => {
                const pt = pointOnArc(m.t);
                const isSelected = idx === activeIndex;
                const isPast = idx <= activeIndex;
                const nodeStage = ROLE_STAGES[m.stageId];

                return (
                  <g
                    key={m.id}
                    className={styles.arcNode}
                    onClick={() => setActiveIndex(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`查看 ${m.year} ${m.shortLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    {/* 透明大热区，提升点击手感 */}
                    <circle cx={pt.x} cy={pt.y} r="24" fill="transparent" />

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 8 : 5.5}
                      fill={isSelected ? nodeStage.accent : "#ffffff"}
                      stroke={
                        isSelected
                          ? nodeStage.accent
                          : isPast
                            ? nodeStage.accent
                            : "rgba(24, 22, 43, 0.28)"
                      }
                      strokeWidth={isSelected ? 2.2 : 1.5}
                    />
                    {isSelected && (
                      <circle cx={pt.x} cy={pt.y} r="2.6" fill="#ffffff" />
                    )}

                    {/* 年份读数（位于弧线上方） */}
                    <text
                      x={pt.x}
                      y={pt.y - 22}
                      textAnchor="middle"
                      fill={isSelected ? "#18162b" : "#7c7694"}
                      fontSize={isSelected ? "13" : "11.5"}
                      fontWeight={isSelected ? "700" : "500"}
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {m.year}
                    </text>

                    {/* 阶段短标签（位于弧线下方） */}
                    <text
                      x={pt.x}
                      y={pt.y + 30}
                      textAnchor="middle"
                      fill={isSelected ? nodeStage.accent : "#8b869e"}
                      fontSize={isSelected ? "11.5" : "10.5"}
                      fontWeight={isSelected ? "600" : "500"}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {m.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 下半部：一体化叙事详情（左：Claude 角色引言 + 步进控制；右：该年份具体履历成果） */}
          <div className={styles.detailSplit}>
            <div className={styles.quoteCol}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: easeSilky }}
                >
                  <span
                    className={styles.quoteStageTag}
                    style={{ color: activeStage.accent }}
                  >
                    {activeStage.index} · {activeStage.role}
                  </span>
                  <p className={styles.quoteText}>“{activeStage.quote}”</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={styles.milestoneCol}>
              <AnimatePresence mode="wait">
                <motion.article
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: easeSilky }}
                  className={styles.milestoneInner}
                >
                  <div className={styles.milestoneHead}>
                    <div className={styles.orgRow}>
                      <span className={styles.logoFrame}>
                        <img
                          src={active.logo}
                          alt={active.org}
                          className={styles.logoImg}
                        />
                      </span>
                      <div>
                        <h3 className={styles.detailRole}>{active.role}</h3>
                        <div className={styles.orgMeta}>
                          <span className={styles.orgItem}>
                            <MapPin className={styles.metaIcon} aria-hidden />
                            {active.org}
                          </span>
                          <span className={styles.orgSep} aria-hidden>
                            ·
                          </span>
                          <span className={styles.orgItem}>
                            <CalendarDays className={styles.metaIcon} aria-hidden />
                            {active.period}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className={styles.detailSummary}>{active.summary}</p>

                  <ul className={styles.outcomeList}>
                    {active.outcomes.map((item, idx) => (
                      <li key={idx} className={styles.outcomeItem}>
                        <span
                          className={styles.outcomeDot}
                          style={{ background: activeStage.accent }}
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.badgeRow}>
                    {active.badges.map((badge) => (
                      <span key={badge} className={styles.badge}>
                        {badge}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
