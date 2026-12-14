import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Flag, SlidersHorizontal, Sparkles } from "lucide-react";
import styles from "./index.module.less";
import {
  first90Intro,
  getPhaseByDay,
  onboardingPhases,
} from "./mock";
import {
  easeSilky,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

type First90DaysProps = {
  illustrationSrc?: string;
};

const First90Days: React.FC<First90DaysProps> = ({ illustrationSrc }) => {
  const [day, setDay] = useState<number>(30);

  const activePhase = useMemo(() => getPhaseByDay(day), [day]);
  const progressPct = ((day - 1) / 89) * 100;

  return (
    <section id="first-90" className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.eyebrow}>
            <SlidersHorizontal className={styles.eyebrowIcon} aria-hidden />
            {first90Intro.eyebrow}
          </span>
          <h2 className={styles.title}>{first90Intro.title}</h2>
          <p className={styles.lead}>{first90Intro.lead}</p>
        </motion.header>

        <motion.div
          className={styles.shell}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          {/* 顶部交互滑块控制台 */}
          <div className={styles.sliderPanel}>
            <div className={styles.sliderTop}>
              <div className={styles.dayReadout}>
                <span className={styles.dayPrefix}>DAY</span>
                <span className={styles.dayNumber}>
                  {String(day).padStart(2, "0")}
                </span>
                <span className={styles.dayTotal}>/ 90</span>
              </div>

              <div className={styles.phaseTabs} role="tablist" aria-label="入职阶段快捷切换">
                {onboardingPhases.map((p) => {
                  const isActive = p.id === activePhase.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setDay(p.defaultDay)}
                      className={`${styles.phaseTab} ${
                        isActive ? styles.phaseTabActive : ""
                      }`}
                    >
                      <span className={styles.phaseTabDay}>{p.label}</span>
                      <span className={styles.phaseTabName}>{p.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.rangeWrap}>
              <div className={styles.rangeTrack}>
                <div
                  className={styles.rangeFill}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <input
                type="range"
                min={1}
                max={90}
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className={styles.rangeInput}
                aria-label="拖动查看入职第 1 天到第 90 天的推进节奏"
              />
              <div className={styles.rangeMarks} aria-hidden>
                <span>Day 1</span>
                <span>Day 30</span>
                <span>Day 60</span>
                <span>Day 90</span>
              </div>
            </div>
          </div>

          {/* 下方阶段演进卡片 + 定制手绘插画 */}
          <div className={styles.stageGrid}>
            <div className={styles.detailCol}>
              <AnimatePresence mode="wait">
                <motion.article
                  key={activePhase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: easeSilky }}
                  className={styles.detailCard}
                >
                  <div className={styles.phaseBadge}>
                    <Sparkles className={styles.badgeIcon} aria-hidden />
                    <span>
                      {activePhase.label} · {activePhase.shortTitle}
                    </span>
                  </div>

                  <h3 className={styles.phaseHeadline}>{activePhase.headline}</h3>
                  <p className={styles.phaseSummary}>{activePhase.summary}</p>

                  <ul className={styles.actionList}>
                    {activePhase.actions.map((item) => (
                      <li key={item}>
                        <CheckCircle2
                          className={styles.checkIcon}
                          strokeWidth={2}
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.bottomBar}>
                    <div className={styles.deliverables}>
                      <span className={styles.miniLabel}>阶段交付物</span>
                      <div className={styles.chipRow}>
                        {activePhase.deliverables.map((d) => (
                          <span key={d} className={styles.chip}>
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.signalBox}>
                      <span className={styles.miniLabel}>
                        <Flag className={styles.flagIcon} aria-hidden />
                        阶段达成信号
                      </span>
                      <p className={styles.signalText}>{activePhase.signal}</p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {illustrationSrc && (
              <div className={styles.illusCol}>
                <div className={styles.illusFrame}>
                  <img
                    src={illustrationSrc}
                    alt="从第一天到第九十天的架构与产品成长手绘插画"
                    className={styles.illusImg}
                  />
                  <span className={styles.illusCaption}>
                    FIG.02 // 0→90 DAYS EXECUTION CADENCE
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default First90Days;
