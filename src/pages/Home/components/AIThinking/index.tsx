import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Eye, GitBranch, Layers, Radar, Sparkles } from "lucide-react";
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
  fadeUpItem,
  springSnappy,
  staggerContainer,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

const principleIcons = [GitBranch, Eye, Layers] as const;

const AIThinking: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<RadarCategory>("all");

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

        <motion.div
          className={styles.principleGrid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSection}
        >
          {aiPrinciples.map((item, idx) => {
            const Icon = principleIcons[idx] ?? Cpu;
            return (
              <motion.article
                key={item.id}
                variants={fadeUpItem}
                whileHover={{ y: -3, transition: springSnappy }}
                className={styles.principleCard}
              >
                <div className={styles.principleTop}>
                  <span className={styles.principleIndex}>{item.index}</span>
                  <span className={styles.principleIconWrap} aria-hidden>
                    <Icon className={styles.principleIcon} strokeWidth={1.9} />
                  </span>
                </div>
                <h3 className={styles.principleTitle}>{item.title}</h3>
                <p className={styles.principleSubtitle}>{item.subtitle}</p>
                <p className={styles.principleInsight}>{item.insight}</p>
                <div className={styles.principlePractice}>
                  <span className={styles.practiceLabel}>落地印证</span>
                  <span className={styles.practiceText}>{item.practice}</span>
                </div>
              </motion.article>
            );
          })}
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
