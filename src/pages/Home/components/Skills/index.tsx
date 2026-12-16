import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";
import styles from "./index.module.less";
import {
  easeSilky,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";
import { pipelineStations, skillsIntro } from "./skills.mock";

const TONE_CLASSES = [
  styles.segPeach,
  styles.segRose,
  styles.segLavender,
  styles.segMint,
];

const Skills: React.FC = () => {
  // 默认聚焦在「03 · 前端主力构建」，突出主力职能
  const [activeIdx, setActiveIdx] = useState<number>(2);
  const active = pipelineStations[activeIdx];

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.eyebrow}>{skillsIntro.eyebrow}</span>
          <h2 className={styles.title}>{skillsIntro.title}</h2>
          <p className={styles.lead}>{skillsIntro.lead}</p>
        </motion.header>

        {/* 方案 4：不等宽柔彩分段色带（18% / 18% / 46% 主力前端 / 18%），直观体现主力与广度 */}
        <motion.div
          className={styles.ribbonWrap}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <div
            className={styles.ribbon}
            role="tablist"
            aria-label="从想法到上线的不等宽四站技能色带"
          >
            {pipelineStations.map((station, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={station.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`${styles.segment} ${TONE_CLASSES[idx]} ${
                    station.isPrimary ? styles.segmentPrimary : ""
                  } ${isSelected ? styles.segmentActive : ""}`}
                >
                  <div className={styles.segTop}>
                    <span
                      className={styles.segStep}
                      style={{ color: isSelected ? station.accent : undefined }}
                    >
                      {station.step}
                    </span>
                    {station.isPrimary ? (
                      <span className={styles.segPrimaryNote}>主力职能 · 核心基本盘</span>
                    ) : (
                      <span className={styles.segRoleTiny}>{station.roleLabel}</span>
                    )}
                  </div>

                  <div className={styles.segTitle}>{station.shortTitle}</div>

                  {station.isPrimary && (
                    <div className={styles.segPrimaryStack}>
                      React · Vue · TypeScript · 工程化 · 可视化 · 低代码
                    </div>
                  )}

                  {isSelected && (
                    <motion.span
                      layoutId="skills-ribbon-indicator"
                      className={styles.segActiveBar}
                      style={{ background: station.accent }}
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 下方：无框杂志双栏技能明细 */}
        <div className={styles.specStage}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: easeSilky }}
              className={styles.specGrid}
            >
              <div className={styles.specIntro}>
                <div className={styles.specStepRow}>
                  <span
                    className={styles.specStepNum}
                    style={{ color: active.accent }}
                  >
                    {active.step} / 04
                  </span>
                  <span className={styles.specRoleLabel}>{active.roleLabel}</span>
                </div>
                <h3 className={styles.specTitle}>{active.shortTitle}</h3>
                <p className={styles.specSummary}>{active.summary}</p>
              </div>

              <div className={styles.specLedger} aria-label={`${active.shortTitle}技能明细`}>
                {active.specs.map((item) => (
                  <div key={item.name} className={styles.ledgerRow}>
                    <div className={styles.ledgerLeft}>
                      <span
                        className={styles.ledgerDot}
                        style={{ background: active.accent }}
                        aria-hidden
                      />
                      <span className={styles.ledgerName}>{item.name}</span>
                    </div>
                    <span className={styles.ledgerNote}>{item.note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 英语工作与交流能力极简注脚条 */}
        <motion.div
          className={styles.languageBar}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.langLeft}>
            <Globe className={styles.langIcon} strokeWidth={1.8} aria-hidden />
            <span className={styles.langLabel}>ENGLISH · 英语能力</span>
          </span>
          <span className={styles.langText}>
            具备<strong>英语日常交流能力</strong>与<strong>较好的专业读写能力</strong>，可阅读英文官方文档与海外社区内容，支持跨语言团队沟通。
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
