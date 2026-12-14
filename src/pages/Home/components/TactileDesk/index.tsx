import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles, Move, RefreshCw } from "lucide-react";
import styles from "./index.module.less";
import { deskCards, deskIntro, type DeskCard } from "./mock";
import {
  springSnappy,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";

/** 极简编辑风手绘线稿插画（与暖白纸感 #faf9f6 + 炭墨 #141413 + 松针绿 #1f513f 原生融合） */
function DeskIllustration({
  type,
  inverted = false,
}: {
  type: DeskCard["illustration"];
  inverted?: boolean;
}) {
  const stroke = inverted ? "#faf9f6" : "#141413";
  const accent = inverted ? "#86efac" : "#1f513f";

  switch (type) {
    case "workflow":
      return (
        <svg viewBox="0 0 88 52" className={styles.illusSvg} aria-hidden>
          <rect
            x="4"
            y="14"
            width="22"
            height="22"
            rx="6"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M11 25h8M15 21v8"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M28 25h12"
            stroke={stroke}
            strokeWidth="1.4"
            strokeDasharray="2.5 2.5"
          />
          <circle
            cx="50"
            cy="25"
            r="10"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
          />
          <circle cx="50" cy="25" r="3" fill={accent} />
          <path
            d="M62 25h10l-3-3m3 3l-3 3"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="74"
            y="17"
            width="10"
            height="16"
            rx="3"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "quote":
      return (
        <svg viewBox="0 0 88 52" className={styles.illusSvg} aria-hidden>
          {/* 手绘松枝与星芒 */}
          <path
            d="M16 42 C24 30, 36 20, 56 12"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M28 31 C24 23, 28 17, 36 17 C36 24, 33 29, 28 31 Z"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
          />
          <path
            d="M40 21 C44 26, 51 27, 56 23 C51 19, 45 18, 40 21 Z"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
          />
          <path
            d="M68 14v8M64 18h8"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "radar":
      return (
        <svg viewBox="0 0 88 52" className={styles.illusSvg} aria-hidden>
          <circle
            cx="44"
            cy="26"
            r="20"
            fill="none"
            stroke={stroke}
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <circle
            cx="44"
            cy="26"
            r="11"
            fill="none"
            stroke={accent}
            strokeWidth="1.3"
          />
          <path
            d="M44 26 L58 14"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="44" cy="26" r="2.5" fill={stroke} />
          <circle cx="58" cy="14" r="3" fill={accent} />
          <circle cx="29" cy="33" r="2" fill={stroke} opacity="0.5" />
        </svg>
      );
    case "hackathon":
      return (
        <svg viewBox="0 0 88 52" className={styles.illusSvg} aria-hidden>
          {/* 轻巧灯泡与知识节点 */}
          <path
            d="M44 8 C35 8, 30 14, 30 21 C30 26, 34 29, 36 33 L52 33 C54 29, 58 26, 58 21 C58 14, 53 8, 44 8 Z"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M38 38h12M40 42h8"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M44 16v8M40 20h8"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "coffee":
      return (
        <svg viewBox="0 0 88 52" className={styles.illusSvg} aria-hidden>
          {/* 手冲咖啡杯与热气线稿 */}
          <path
            d="M24 22 H56 V34 C56 41, 50 45, 40 45 C30 45, 24 41, 24 34 Z"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M56 25 H62 C65 25, 66 28, 66 30 C66 33, 64 35, 61 35 H56"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M34 16 C33 12, 36 10, 35 7 M42 15 C41 11, 44 9, 43 6 M50 16 C49 12, 52 10, 51 7"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

const TactileDesk: React.FC = () => {
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const [topZ, setTopZ] = useState(10);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const dragMovedRef = useRef(false);

  const bringToFront = (id: string) => {
    setTopZ((prev) => {
      const next = prev + 1;
      setZMap((map) => ({ ...map, [id]: next }));
      return next;
    });
  };

  const toggleFlip = (id: string) => {
    if (dragMovedRef.current) return;
    bringToFront(id);
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReset = () => {
    setFlipped({});
    setZMap({});
    setTopZ(10);
    setResetKey((k) => k + 1);
  };

  return (
    <section id="desk" className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <div>
            <span className={styles.eyebrow}>
              <Sparkles className={styles.eyebrowIcon} aria-hidden />
              {deskIntro.eyebrow}
            </span>
            <h2 className={styles.title}>{deskIntro.title}</h2>
            <p className={styles.lead}>{deskIntro.lead}</p>
          </div>

          <div className={styles.toolbar}>
            <span className={styles.hintChip}>
              <Move className={styles.hintIcon} aria-hidden />
              拖拽挪动 · 点击翻面
            </span>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={handleReset}
            >
              <RotateCcw className={styles.resetIcon} aria-hidden />
              <span>整理桌面</span>
            </button>
          </div>
        </motion.header>

        {/* 桌面自由拖拽画布（桌面端自由散落拖拽，移动端优雅双列/单列可翻转） */}
        <motion.div
          ref={boardRef}
          className={styles.deskBoard}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          {/* 桌面角落装饰性建筑草图水印 */}
          <svg
            className={styles.deskDoodle}
            viewBox="0 0 220 120"
            aria-hidden
          >
            <circle
              cx="165"
              cy="65"
              r="38"
              fill="none"
              stroke="rgba(20, 20, 19, 0.07)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M120 65 H210 M165 20 V110"
              stroke="rgba(20, 20, 19, 0.06)"
              strokeWidth="1"
            />
            <text
              x="16"
              y="104"
              fill="rgba(20, 20, 19, 0.22)"
              fontSize="10"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              FIG.03 // PERSONAL CRAFT DESK
            </text>
          </svg>

          <div key={resetKey} className={styles.cardsLayer}>
            {deskCards.map((card, index) => {
              const isFlipped = Boolean(flipped[card.id]);
              return (
                <motion.div
                  key={card.id}
                  drag
                  dragConstraints={boardRef}
                  dragElastic={0.14}
                  dragMomentum
                  onDragStart={() => {
                    dragMovedRef.current = true;
                    bringToFront(card.id);
                  }}
                  onDragEnd={() => {
                    window.setTimeout(() => {
                      dragMovedRef.current = false;
                    }, 80);
                  }}
                  onPointerDown={() => bringToFront(card.id)}
                  onClick={() => toggleFlip(card.id)}
                  whileHover={{ scale: 1.025, rotate: 0 }}
                  whileDrag={{ scale: 1.04, rotate: 0, cursor: "grabbing" }}
                  initial={{ rotate: card.rotate }}
                  animate={{ rotate: isFlipped ? 0 : card.rotate }}
                  transition={springSnappy}
                  style={{
                    zIndex: zMap[card.id] ?? index + 1,
                    ["--desk-x" as string]: `${card.initialX}px`,
                    ["--desk-y" as string]: `${card.initialY}px`,
                  }}
                  className={`${styles.deskCard} ${styles[`variant_${card.variant}`]}`}
                >
                  <span className={styles.tape} aria-hidden />
                  <div className={styles.cardHead}>
                    <span className={styles.cardTag}>{card.tag}</span>
                    <span className={styles.flipHint} aria-hidden>
                      <RefreshCw className={styles.flipIcon} />
                      {isFlipped ? "正面" : "翻面"}
                    </span>
                  </div>

                  {!isFlipped ? (
                    <div className={styles.cardFace}>
                      <div className={styles.illusWrap}>
                        <DeskIllustration type={card.illustration} />
                      </div>
                      <h3 className={styles.cardTitle}>{card.title}</h3>
                      <p className={styles.cardBody}>{card.frontBody}</p>
                    </div>
                  ) : (
                    <div className={styles.cardFaceBack}>
                      <span className={styles.backEyebrow}>BEHIND THE NOTE</span>
                      <h3 className={styles.cardTitle}>{card.backTitle}</h3>
                      <p className={styles.cardBody}>{card.backBody}</p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TactileDesk;
