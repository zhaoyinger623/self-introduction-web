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
  role: string;
  org: string;
  logo: string;
  period: string;
  summary: string;
  outcomes: string[];
  badges: string[];
};

const milestones: CompassMilestone[] = [
  {
    id: "2017",
    year: "2017",
    shortLabel: "校园筑基",
    angle: 0,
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
    role: "核心前端开发 · 平台架构",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2023.07 – 2024.01",
    summary:
      "针对原低代码平台组件残缺、UI 不统一与定制难痛点，独立提出「模块化 + 可视化配置」架构并主导企业级重构。",
    outcomes: [
      "飞块低代码平台稳定运行至今，累计搭建 500+ 应用与 1600+ 页面。",
      "单页开发耗时由天级缩至小时级，保守估计节约约 400w 人力成本。",
    ],
    badges: ["500+ 线上应用", "降本约 400w", "跨团队推广落地"],
  },
  {
    id: "2024",
    year: "2024",
    shortLabel: "产研破界",
    angle: 180,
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
    role: "晋升 P6 · 产品与 AI 架构统筹",
    org: "喜马拉雅",
    logo: ximaLogo,
    period: "2025.08 – 至今",
    summary:
      "在团队零 AI 经验背景下，从 0 到 1 搭建覆盖美/港/A 股的多智能体投研与价值投资系统（Alpha Insight）。",
    outcomes: [
      "基于 Python/FastAPI + LangChain/Agno 实现 50+ 垂直投研 Agent 稳定编排与 MCP Server。",
      "交付 40+ 页面工作台与 ReactFlow 治理中心，推动团队 100% 按期完成 PC + iOS 双端上线。",
    ],
    badges: ["2025 晋升 P6", "50+ 垂直 Agent", "PC + iOS 100% 按期交付"],
  },
  {
    id: "2026",
    year: "2026",
    shortLabel: "AI 产品负责人",
    angle: 300,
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
            Career Time Compass · 2017 — 2026
          </span>
          <h2 className={styles.title}>职业时间罗盘</h2>
          <p className={styles.lead}>
            点击罗盘上的任意时间刻度或切换节点，追溯从双一流计算机科班、招商银行前端深耕，到喜马拉雅低代码架构、P6 前端负责人与 AI 产品负责人的完整跃迁。
          </p>
        </motion.header>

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
                    <stop offset="0%" stopColor="rgba(200, 62, 107, 0.08)" />
                    <stop offset="65%" stopColor="rgba(200, 62, 107, 0.02)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  <linearGradient id="needle-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#c83e6b" />
                    <stop offset="65%" stopColor="#df5a84" />
                    <stop offset="100%" stopColor="rgba(200, 62, 107, 0.14)" />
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
                      fill="rgba(200, 62, 107, 0.09)"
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
                      stroke="rgba(200, 62, 107, 0.36)"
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
                        fill={isActive ? "#c83e6b" : "#ffffff"}
                        stroke={
                          isActive
                            ? "#c83e6b"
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
