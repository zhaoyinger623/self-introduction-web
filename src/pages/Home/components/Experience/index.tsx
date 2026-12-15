import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  CalendarDays,
} from "lucide-react";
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
  angle: number;
  stageId: number;
  role: string;
  org: string;
  logo: string;
  period: string;
  summary: string;
  outcomes: string[];
  badges: string[];
};

type RoleStage = {
  id: number;
  index: string;
  period: string;
  role: string;
  quote: string;
  body: string;
  meta: string;
  defaultMilestoneIndex: number;
};

const ROLE_STAGES: RoleStage[] = [
  {
    id: 0,
    index: "01",
    period: "2017 — 2023",
    role: "前端开发工程师",
    quote: "先把代码、交互与工程细节做到扎实可靠。",
    body: "从双一流计算机科班起步，在招商银行与喜马拉雅核心业务中打磨 Web 前端底座与复杂交互体验，建立起对代码精度与用户体验的长期直觉。",
    meta: "成都理工 · 招商银行 / 工程底座",
    defaultMilestoneIndex: 1,
  },
  {
    id: 1,
    index: "02",
    period: "2023 — 2024",
    role: "前端技术负责人",
    quote: "走出单点编码，用架构、设计与带队放大团队产能。",
    body: "主导飞块低代码平台重构与 HR 核心工作台，在缺专职 UX 时自学设计并输出 20+ 高保真原型；带领前端团队与校招生实现全项目 100% 按期交付。",
    meta: "架构治理 · 跨界 UX · 团队带教",
    defaultMilestoneIndex: 3,
  },
  {
    id: 2,
    index: "03",
    period: "2025 — 至今",
    role: "AI 产品负责人",
    quote: "AI 提速执行，我用广度、判断力与审美定义产品。",
    body: "从「怎么实现」真正跃迁到「做什么值得」：以产品、审美与全栈双视角，从 0 落地 20+ 垂直 Agent 投研平台与 Alaya 非递归记忆知识引擎。",
    meta: "需求判断 · 产品审美 · 全栈与 Multi-Agent",
    defaultMilestoneIndex: 5,
  },
];

/** Claude × Muse 风格有机极简动态插画：随角色阶段与时间罗盘联动形变 */
function ClaudeEvolutionArtwork({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 360 156" className={styles.claudeSvg} aria-hidden>
      <line
        x1="12"
        y1="132"
        x2="348"
        y2="132"
        stroke="rgba(24, 22, 43, 0.1)"
        strokeWidth="1"
      />
      <motion.circle
        cy="82"
        fill="#FFDCC6"
        animate={{
          cx: stage === 0 ? 180 : stage === 1 ? 132 : 108,
          r: stage === 0 ? 34 : stage === 1 ? 42 : 48,
          opacity: stage === 0 ? 0.85 : 0.72,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cy="74"
        fill="#DDD4FF"
        animate={{
          cx: stage === 0 ? 180 : stage === 1 ? 216 : 244,
          r: stage === 0 ? 12 : stage === 1 ? 36 : 52,
          opacity: stage === 0 ? 0 : 0.78,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cy="96"
        fill="#C9F5E1"
        animate={{
          cx: stage === 2 ? 178 : 180,
          r: stage === 2 ? 32 : 8,
          opacity: stage === 2 ? 0.76 : 0,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        fill="none"
        stroke="#18162B"
        strokeWidth="1.35"
        strokeLinecap="round"
        animate={{
          d:
            stage === 0
              ? "M 132 132 Q 180 54 228 132"
              : stage === 1
                ? "M 68 132 Q 134 32 186 96 T 292 132"
                : "M 36 132 C 88 26, 152 26, 180 82 C 208 138, 272 20, 324 132",
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        r="4.5"
        fill="#18162B"
        animate={{
          cx: stage === 0 ? 180 : stage === 1 ? 132 : 108,
          cy: stage === 0 ? 92 : stage === 1 ? 74 : 68,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        r="4"
        fill="#6344F5"
        animate={{
          cx: stage === 0 ? 180 : stage === 1 ? 228 : 244,
          cy: stage === 0 ? 92 : stage === 1 ? 82 : 66,
          opacity: stage === 0 ? 0 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        r="3.5"
        fill="#18162B"
        animate={{
          cx: 180,
          cy: stage === 2 ? 82 : 92,
          opacity: stage === 2 ? 1 : 0,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="108" cy="132" r="2" fill={stage >= 0 ? "#18162B" : "rgba(24,22,43,0.2)"} />
      <circle cx="180" cy="132" r="2" fill={stage >= 1 ? "#18162B" : "rgba(24,22,43,0.2)"} />
      <circle cx="252" cy="132" r="2" fill={stage >= 2 ? "#6344F5" : "rgba(24,22,43,0.2)"} />
    </svg>
  );
}

const milestones: CompassMilestone[] = [
  {
    id: "2017",
    year: "2017",
    shortLabel: "校园筑基",
    angle: 0,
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
    angle: 60,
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
    angle: 120,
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
    angle: 180,
    stageId: 1,
    role: "Web 前端技术负责人（兼 UX / 产品）",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2024.01 – 2025.07",
    summary:
      "统筹前端团队排期与风险管控，缺专职 UX 下独立突破角色边界，推动 HR 工作台 0→1 与前端 + AI 提效方案落地。",
    outcomes: [
      "自学 UX 独立产出 20+ 高保真设计图，新版晋升系统获评“公司历史最佳”。",
      "1 个月盘活停滞半年的异动系统并上线 PC/移动端；带领团队实现全项目 100% 按期交付。",
    ],
    badges: ["2024 AI 创新大赛一等奖", "2024 季度优秀员工", "晋升系统历史最佳"],
  },
  {
    id: "2025",
    year: "2025",
    shortLabel: "多 Agent 落地",
    angle: 240,
    stageId: 2,
    role: "晋升 P6 · 产品与 AI 架构统筹",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2025.08 – 至今",
    summary:
      "在团队零 AI 经验背景下，从 0 到 1 搭建覆盖美/港/A 股的多智能体投研与价值投资系统（Alpha Insight）。",
    outcomes: [
      "基于 Python/FastAPI + LangChain/Agno 实现 20+ 垂直投研 Agent 稳定编排与 MCP Server。",
      "交付 40+ 页面工作台与 ReactFlow 治理中心，推动团队 100% 按期完成 PC + iOS 双端上线。",
    ],
    badges: ["2025 晋升 P6", "20+ 垂直 Agent", "PC + iOS 100% 按期交付"],
  },
  {
    id: "2026",
    year: "2026",
    shortLabel: "AI 产品负责人",
    angle: 300,
    stageId: 2,
    role: "AI 产品负责人 · 架构与全栈设计",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2026 – 至今",
    summary:
      "晋升为 AI 产品负责人，主导打造 Alaya（阿赖耶）团队外部大脑与 AI 投研知识引擎，攻克 AI 摘要递归污染难题。",
    outcomes: [
      "设计四层非递归记忆与四阶段夜间多 Agent 流水线，建成 0 递归污染知识底座（58 套自动化测试）。",
      "独立完成零构建全栈工作台（知识图谱/UUIDv7 双链/Passkeys），基于 MCP 打造 Historian 与 Red Team。",
    ],
    badges: ["2026 晋升 AI 产品负责人", "0 递归污染底座", "MCP Historian & Red Team"],
  },
];

const CX = 180;
const CY = 180;
const ORBIT_R = 112;

const Experience: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(milestones.length - 1);

  const active = milestones[activeIndex];
  const activeStage = active.stageId;

  const ticks = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => {
      const deg = i * 6;
      const rad = (deg * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const r1 = isMajor ? 148 : 153;
      const r2 = 160;
      return {
        key: i,
        x1: CX + r1 * Math.sin(rad),
        y1: CY - r1 * Math.cos(rad),
        x2: CX + r2 * Math.sin(rad),
        y2: CY - r2 * Math.cos(rad),
        isMajor,
      };
    });
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + milestones.length) % milestones.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % milestones.length);
  };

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
            Personal Growth & Time Compass · 2017 — 2026
          </span>
          <h2 className={styles.title}>个人成长与职业时间罗盘</h2>
          <p className={styles.lead}>
            点击上方角色演进阶段，或转动下方职业时间罗盘，两者实时联动——追溯我从前端开发工程师、前端技术负责人到 AI 产品负责人的完整成长轨迹。
          </p>
        </motion.header>

        {/* 上半部：Claude × Muse 角色演进跨页（与下方罗盘双向联动） */}
        <motion.div
          className={styles.claudeSpread}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <div className={styles.claudeNav}>
            <span className={styles.claudeEyebrow}>ROLE EVOLUTION · 联动罗盘</span>
            <div className={styles.claudeChapters} role="tablist" aria-label="角色演进阶段">
              {ROLE_STAGES.map((stage) => {
                const isSelected = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(stage.defaultMilestoneIndex)}
                    className={`${styles.claudeChapter} ${
                      isSelected ? styles.claudeChapterActive : ""
                    }`}
                  >
                    <span className={styles.claudeChapterIdx}>{stage.index}</span>
                    <span className={styles.claudeChapterBody}>
                      <span className={styles.claudeChapterRole}>{stage.role}</span>
                      <span className={styles.claudeChapterPeriod}>{stage.period}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.claudeStage}>
            <div className={styles.claudeArtWrap}>
              <ClaudeEvolutionArtwork stage={activeStage} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={styles.claudeNarrative}
              >
                <p className={styles.claudeQuote}>
                  “{ROLE_STAGES[activeStage].quote}”
                </p>
                <p className={styles.claudeBody}>
                  {ROLE_STAGES[activeStage].body}
                </p>
                <div className={styles.claudeMeta}>
                  {ROLE_STAGES[activeStage].meta}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          className={styles.compassShell}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          {/* 左侧：精密交互式 SVG 时间罗盘 */}
          <div className={styles.dialStage}>
            <div className={styles.dialWrap}>
              <svg
                viewBox="0 0 360 360"
                className={styles.dialSvg}
                role="img"
                aria-label="2017至2026职业时间罗盘"
              >
                <defs>
                  <radialGradient id="compass-center-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(99, 68, 245, 0.09)" />
                    <stop offset="65%" stopColor="rgba(99, 68, 245, 0.02)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  <linearGradient id="needle-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6344f5" />
                    <stop offset="65%" stopColor="#8a6dff" />
                    <stop offset="100%" stopColor="rgba(99, 68, 245, 0.14)" />
                  </linearGradient>
                </defs>

                {/* 纯白精密表盘底座与同心轨道 */}
                <circle
                  cx={CX}
                  cy={CY}
                  r="160"
                  fill="#ffffff"
                  stroke="#e8eaed"
                  strokeWidth="1.2"
                />
                <circle cx={CX} cy={CY} r="158" fill="url(#compass-center-glow)" />
                <circle
                  cx={CX}
                  cy={CY}
                  r={ORBIT_R}
                  fill="none"
                  stroke="rgba(32, 33, 36, 0.12)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r="64"
                  fill="#f8f9fa"
                  stroke="#e8eaed"
                  strokeWidth="1"
                />

                {/* 60 刻度线 */}
                {ticks.map((t) => (
                  <line
                    key={t.key}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={
                      t.isMajor
                        ? "rgba(20, 20, 19, 0.34)"
                        : "rgba(20, 20, 19, 0.11)"
                    }
                    strokeWidth={t.isMajor ? 1.2 : 0.8}
                  />
                ))}

                {/* 物理弹簧旋转指针与柔雾扇区：以 (180,180) 为绝对原点，对称占位保证所有浏览器精确绕圆心旋转 */}
                <g transform={`translate(${CX}, ${CY})`}>
                  <motion.g
                    animate={{ rotate: active.angle }}
                    transition={{
                      type: "spring",
                      stiffness: 120,
                      damping: 19,
                      mass: 0.85,
                    }}
                    style={{ transformOrigin: "0px 0px" }}
                  >
                    {/* 透明对称参考圆，确保 SVG bbox 中心严格锁定在 (0, 0) */}
                    <circle cx="0" cy="0" r="146" fill="none" stroke="none" />
                    <path
                      d="M 0 0 L -22 -140 A 142 142 0 0 1 22 -140 Z"
                      fill="rgba(99, 68, 245, 0.09)"
                    />
                    <line
                      x1="0"
                      y1="-64"
                      x2="0"
                      y2={-(ORBIT_R - 15)}
                      stroke="url(#needle-grad)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="0"
                      cy={-ORBIT_R}
                      r="19"
                      fill="none"
                      stroke="rgba(99, 68, 245, 0.36)"
                      strokeWidth="1.2"
                    />
                  </motion.g>
                </g>

                {/* 轨道上的 6 个交互时间节点 */}
                {milestones.map((m, idx) => {
                  const rad = (m.angle * Math.PI) / 180;
                  const nx = CX + ORBIT_R * Math.sin(rad);
                  const ny = CY - ORBIT_R * Math.cos(rad);
                  const isActive = idx === activeIndex;
                  const labelOffsetY =
                    m.angle === 0 ? -21 : m.angle === 180 ? 26 : 25;
                  return (
                    <g
                      key={m.id}
                      className={styles.dialNode}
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
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isActive ? 14 : 11}
                        fill={isActive ? "#6344f5" : "#ffffff"}
                        stroke={
                          isActive
                            ? "#6344f5"
                            : "rgba(32, 33, 36, 0.22)"
                        }
                        strokeWidth={isActive ? 1.8 : 1}
                      />
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isActive ? 3.2 : 2.2}
                        fill={isActive ? "#ffffff" : "#8a8882"}
                      />
                      <text
                        x={nx}
                        y={ny + labelOffsetY}
                        textAnchor="middle"
                        fill={isActive ? "#141413" : "#8a8882"}
                        fontSize={isActive ? "11.5" : "10.5"}
                        fontWeight={isActive ? "700" : "500"}
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {m.year}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* 罗盘中心读数 */}
              <div className={styles.dialCenterReadout} aria-hidden>
                <span className={styles.dialYear}>{active.year}</span>
                <span className={styles.dialPhase}>{active.shortLabel}</span>
              </div>
            </div>

            {/* 快捷年份切换条 */}
            <div className={styles.yearBar}>
              <button
                type="button"
                className={styles.stepBtn}
                onClick={handlePrev}
                aria-label="上一阶段"
              >
                <ChevronLeft className={styles.stepIcon} />
              </button>
              <div className={styles.yearPills}>
                {milestones.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`${styles.yearPill} ${
                      idx === activeIndex ? styles.yearPillActive : ""
                    }`}
                  >
                    {m.year}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={styles.stepBtn}
                onClick={handleNext}
                aria-label="下一阶段"
              >
                <ChevronRight className={styles.stepIcon} />
              </button>
            </div>
          </div>

          {/* 右侧：当前刻度对应的履历详情面板 */}
          <div className={styles.detailStage}>
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: easeSilky }}
                className={styles.detailCard}
              >
                <div className={styles.detailTop}>
                  <div className={styles.detailMeta}>
                    <span className={styles.detailIndex}>
                      0{activeIndex + 1} / 0{milestones.length} · {active.shortLabel}
                    </span>
                    <h3 className={styles.detailRole}>{active.role}</h3>
                    <div className={styles.metaRow}>
                      <span className={styles.metaItem}>
                        <MapPin className={styles.metaIcon} aria-hidden />
                        {active.org}
                      </span>
                      <span className={styles.metaItem}>
                        <CalendarDays className={styles.metaIcon} aria-hidden />
                        {active.period}
                      </span>
                    </div>
                  </div>
                  <span className={styles.orgLogoWrap}>
                    <img src={active.logo} alt={active.org} className={styles.orgLogo} />
                  </span>
                </div>

                <p className={styles.detailSummary}>{active.summary}</p>

                <ul className={styles.outcomeList}>
                  {active.outcomes.map((line) => (
                    <li key={line}>{line}</li>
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
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
