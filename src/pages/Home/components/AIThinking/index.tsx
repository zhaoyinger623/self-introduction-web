import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Eye,
  Flame,
  Radar,
  Sparkles,
} from "lucide-react";
import styles from "./index.module.less";
import {
  aiPrinciples,
  aiRadarItems,
  aiRadarMeta,
  aiThinkingIntro,
  radarCategories,
  type RadarCategory,
} from "./mock";
import {
  springSnappy,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

const poleIcons = [Compass, Eye, Flame] as const;

/** 三极节点在 440×400 SVG 坐标系中的对称三角形位置 */
const POLE_COORDS = [
  { cx: 220, cy: 76, left: "50%", top: "19%" },   // 01 判断力（正上）
  { cx: 92, cy: 306, left: "21%", top: "76.5%" }, // 02 品味（左下）
  { cx: 348, cy: 306, left: "79%", top: "76.5%" },// 03 进化感（右下）
] as const;

const CORE_CENTER = { cx: 220, cy: 214 };

const AIThinking: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<RadarCategory>("all");
  const [activePrincipleIdx, setActivePrincipleIdx] = useState<number>(0);

  const activePrinciple =
    aiPrinciples[activePrincipleIdx] ?? aiPrinciples[0];

  const filteredRadar = useMemo(() => {
    if (activeCategory === "all") return aiRadarItems;
    return aiRadarItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="ai-thinking" className={styles.section}>
      <div className={styles.bgGlow} aria-hidden />
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.eyebrow}>
            <Sparkles className={styles.eyebrowIcon} aria-hidden />
            {aiThinkingIntro.eyebrow}
          </span>
          <h2 className={styles.title}>{aiThinkingIntro.title}</h2>
          <p className={styles.lead}>{aiThinkingIntro.lead}</p>
        </motion.header>

        {/* ========== 方案 4：居中发光核心 + 三极引力图 ========== */}
        <motion.div
          className={styles.orbitalPanel}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          {/* 左侧：AI 核心与三极引力星图 */}
          <div
            className={styles.orbitalCanvas}
            role="tablist"
            aria-label="我对 AI 的三极核心理解"
          >
            <svg
              className={styles.orbitalSvg}
              viewBox="0 0 440 400"
              fill="none"
              aria-hidden
            >
              <defs>
                <radialGradient id="aiCoreAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6344f5" stopOpacity="0.22" />
                  <stop offset="55%" stopColor="#6344f5" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#6344f5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="activeBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6344f5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* 居中柔和光晕 */}
              <circle
                cx={CORE_CENTER.cx}
                cy={CORE_CENTER.cy}
                r="138"
                fill="url(#aiCoreAura)"
              />

              {/* 同心引力轨道环 */}
              <circle
                cx={CORE_CENTER.cx}
                cy={CORE_CENTER.cy}
                r="84"
                className={styles.orbitRingInner}
              />
              <circle
                cx={CORE_CENTER.cx}
                cy={CORE_CENTER.cy}
                r="142"
                className={styles.orbitRingOuter}
              />

              {/* 三极外围三角微连线（构成完整系统） */}
              <polygon
                points={`${POLE_COORDS[0].cx},${POLE_COORDS[0].cy} ${POLE_COORDS[1].cx},${POLE_COORDS[1].cy} ${POLE_COORDS[2].cx},${POLE_COORDS[2].cy}`}
                className={styles.orbitTriangle}
              />

              {/* 核心到三极的引力连线 + 激活态流光脉冲 */}
              {POLE_COORDS.map((pos, idx) => {
                const isActive = idx === activePrincipleIdx;
                return (
                  <g key={idx}>
                    <line
                      x1={CORE_CENTER.cx}
                      y1={CORE_CENTER.cy}
                      x2={pos.cx}
                      y2={pos.cy}
                      className={
                        isActive ? styles.beamLineActive : styles.beamLineIdle
                      }
                    />
                    {isActive && (
                      <line
                        x1={CORE_CENTER.cx}
                        y1={CORE_CENTER.cy}
                        x2={pos.cx}
                        y2={pos.cy}
                        stroke="url(#activeBeamGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className={styles.beamFlowPulse}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* 中心发光核心 */}
            <div className={styles.coreCenter} aria-hidden>
              <span className={styles.corePulseRing} />
              <div className={styles.coreOrb}>
                <span className={styles.coreEn}>AI × HUMAN</span>
                <strong className={styles.coreTitle}>AI 时代壁垒</strong>
              </div>
            </div>

            {/* 三个可交互引力节点 */}
            {aiPrinciples.map((item, idx) => {
              const Icon = poleIcons[idx] ?? Compass;
              const pos = POLE_COORDS[idx] ?? POLE_COORDS[0];
              const isActive = idx === activePrincipleIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePrincipleIdx(idx)}
                  style={{ left: pos.left, top: pos.top }}
                  className={`${styles.poleNode} ${
                    isActive ? styles.poleNodeActive : ""
                  }`}
                >
                  <span className={styles.poleIconWrap} aria-hidden>
                    <Icon className={styles.poleIcon} strokeWidth={2} />
                  </span>
                  <span className={styles.poleMeta}>
                    <span className={styles.poleIndex}>{item.index}</span>
                    <strong className={styles.poleKeyword}>{item.keyword}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          {/* 右侧：当前点亮一极的精炼观点与项目印证 */}
          <div className={styles.orbitalDetail} role="tabpanel">
            <div className={styles.orbitalDetailTop}>
              <div className={styles.detailMetaRow}>
                <span className={styles.detailIndex}>
                  {activePrinciple.index} / 0{aiPrinciples.length}
                </span>
                <span className={styles.detailEn}>{activePrinciple.enLabel}</span>
              </div>

              <div className={styles.detailQuickTabs}>
                {aiPrinciples.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePrincipleIdx(idx)}
                    className={`${styles.quickPill} ${
                      idx === activePrincipleIdx ? styles.quickPillActive : ""
                    }`}
                  >
                    {item.keyword}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={styles.detailContent}
              >
                <h3 className={styles.detailTitle}>
                  <span className={styles.detailKeyword}>
                    {activePrinciple.keyword}
                  </span>
                  <span className={styles.detailDivider} aria-hidden>
                    ·
                  </span>
                  <span>{activePrinciple.title}</span>
                </h3>

                <p className={styles.detailThesis}>
                  {activePrinciple.subtitle}
                </p>

                <p className={styles.detailInsight}>
                  {activePrinciple.insight}
                </p>

                <div className={styles.detailProof}>
                  <span className={styles.detailProofLabel}>落地印证</span>
                  <p className={styles.detailProofText}>
                    {activePrinciple.practice}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          className={styles.radarBox}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <div className={styles.radarHeader}>
            <div className={styles.radarHeadingGroup}>
              <div className={styles.radarTitleRow}>
                <span className={styles.radarIconWrap} aria-hidden>
                  <Radar className={styles.radarIcon} strokeWidth={2} />
                </span>
                <h3 className={styles.radarTitle}>{aiRadarMeta.title}</h3>
                <span className={styles.liveBadge}>
                  <span className={styles.liveDot} aria-hidden />
                  {aiRadarMeta.updatedAt}
                </span>
              </div>
              <p className={styles.radarSubtitle}>{aiRadarMeta.subtitle}</p>
            </div>

            <div
              className={styles.filterTabs}
              role="tablist"
              aria-label="前沿动向分类筛选"
            >
              {radarCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.filterTab} ${
                      isActive ? styles.filterTabActive : ""
                    }`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ai-radar-active-pill"
                        className={styles.filterTabPill}
                        transition={springSnappy}
                      />
                    )}
                    <span className={styles.filterTabLabel}>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className={styles.radarGrid}>
            <AnimatePresence mode="popLayout">
              {filteredRadar.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.radarCard}
                >
                  <div className={styles.radarCardHead}>
                    <span className={styles.radarCategory}>
                      {item.categoryLabel}
                    </span>
                    <span
                      className={`${styles.radarStatus} ${
                        item.status === "深度实践"
                          ? styles.statusDeep
                          : item.status === "方案验证"
                            ? styles.statusVerify
                            : styles.statusTrack
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className={styles.radarCardTitle}>{item.topic}</h4>
                  <p className={styles.radarCardTakeaway}>{item.takeaway}</p>
                  <div className={styles.radarKeywords}>
                    {item.keywords.map((kw) => (
                      <span key={kw} className={styles.radarKeyword}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIThinking;
