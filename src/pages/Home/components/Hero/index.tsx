import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import ximaLogo from "../../../../assets/ximalogo.png";
import cmbLogo from "../../../../assets/cmbbank.png";
import cdutLogo from "../../../../assets/cdut.png";
import styles from "./index.module.less";
import {
  easeSilky,
  springSnappy,
  transitionHero,
} from "../../../../motion/config";

const RESUME_URL = `${process.env.PUBLIC_URL || "/self-introduction-web/"}resume.html`;

const credentials = [
  {
    logo: ximaLogo,
    title: "喜马拉雅",
  },
  {
    logo: cmbLogo,
    title: "招商银行 · 招银网络科技",
  },
  {
    logo: cdutLogo,
    title: "成都理工大学",
  },
];

const Hero: React.FC = () => {
  return (
    <section className={styles.section}>
      {/* Muse 风格三色柔光弥散背景 */}
      <div className={styles.auraMesh} aria-hidden>
        <div className={styles.auraPeach} />
        <div className={styles.auraLavender} />
        <div className={styles.auraMint} />
      </div>

      <div className={styles.container}>
        <div className={styles.stage}>
          {/* 左侧悬浮视觉卡片：AI 能力 × 设计审美（无冗余胶囊与伪按钮） */}
          <motion.aside
            className={styles.leftCardWrap}
            initial={{ opacity: 0, x: -20, rotate: -5 }}
            animate={{ opacity: 1, x: 0, rotate: -3 }}
            transition={{ duration: 0.72, ease: easeSilky, delay: 0.16 }}
            aria-label="设计与 AI 能力卡片"
          >
            <motion.div
              className={styles.artifactCard}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className={styles.artifactMeta}>
                <span>01 / DESIGN & AI</span>
                <span className={styles.swatches} aria-hidden>
                  <i style={{ background: "#FFB68E" }} />
                  <i style={{ background: "#7C5CFF" }} />
                  <i style={{ background: "#52D3A0" }} />
                </span>
              </div>

              {/* 极简视觉图形：从设计感与产品抽象流向多智能体 */}
              <div className={styles.visualCanvas} aria-hidden>
                <svg viewBox="0 0 184 86" className={styles.visualSvg}>
                  <defs>
                    <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF9E70" />
                      <stop offset="50%" stopColor="#6344F5" />
                      <stop offset="100%" stopColor="#28B981" />
                    </linearGradient>
                  </defs>
                  {/* 细腻网格点 */}
                  <circle cx="24" cy="20" r="1.2" fill="#D5D0E6" />
                  <circle cx="92" cy="20" r="1.2" fill="#D5D0E6" />
                  <circle cx="160" cy="20" r="1.2" fill="#D5D0E6" />
                  <circle cx="24" cy="68" r="1.2" fill="#D5D0E6" />
                  <circle cx="92" cy="68" r="1.2" fill="#D5D0E6" />
                  <circle cx="160" cy="68" r="1.2" fill="#D5D0E6" />

                  {/* 连接贝塞尔曲线 */}
                  <path
                    d="M 28 52 C 58 52, 62 28, 92 28 C 122 28, 126 52, 156 52"
                    fill="none"
                    stroke="url(#flow-grad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* 三个视觉节点 */}
                  <circle cx="28" cy="52" r="9" fill="#FFEFE2" stroke="#FF9E70" strokeWidth="1.5" />
                  <circle cx="28" cy="52" r="3" fill="#FF8C55" />

                  <circle cx="92" cy="28" r="11" fill="#F0EBFF" stroke="#6344F5" strokeWidth="1.5" />
                  <circle cx="92" cy="28" r="4" fill="#6344F5" />

                  <circle cx="156" cy="52" r="9" fill="#DCFCEB" stroke="#28B981" strokeWidth="1.5" />
                  <circle cx="156" cy="52" r="3" fill="#1FA36E" />
                </svg>
              </div>

              <div className={styles.artifactTitle}>设计品味 × AI 架构</div>
              <p className={styles.artifactDesc}>
                产品抽象、交互美学与 Multi-Agent / MCP 体系贯通，独立完成 0→1 体验闭环。
              </p>
            </motion.div>
          </motion.aside>

          {/* 中央核心内容区：克制聚焦，仅保留 1 个视觉主按钮 */}
          <div className={styles.centerColumn}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeSilky }}
              className={styles.eyebrow}
            >
              <span className={styles.liveDot} aria-hidden />
              <span>FDE / AI Agent 工程师 / 全栈工程师 / 前端工程师</span>
            </motion.div>

            <motion.h1
              className={styles.headline}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitionHero, delay: 0.06 }}
            >
              <span className={styles.headlineTop}>懂需求，有审美，</span>
              <span className={styles.headlineAccent}>用 AI 把好想法做出来。</span>
            </motion.h1>

            <motion.p
              className={styles.subtitle}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, ease: easeSilky, delay: 0.12 }}
            >
              我是赵莹玥，6 年产研融合经验，现任职喜马拉雅 AI 产品负责人。在 AI 时代，以能力广度、判断力与审美，独立贯通设计到全栈交付。
            </motion.p>

            {/* 单一清晰的主按钮 + 极简简历文字链接 */}
            <motion.div
              className={styles.actionRow}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: easeSilky, delay: 0.18 }}
            >
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={springSnappy}
                className={styles.primaryBtn}
              >
                <span>探索代表作品</span>
                <ArrowUpRight className={styles.btnIcon} strokeWidth={2} aria-hidden />
              </motion.a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textAction}
              >
                <FileText className={styles.textActionIcon} strokeWidth={1.8} aria-hidden />
                <span>在线查看简历</span>
              </a>
            </motion.div>
          </div>

          {/* 右侧悬浮视觉卡片：全栈编码 × 团队管理 */}
          <motion.aside
            className={styles.rightCardWrap}
            initial={{ opacity: 0, x: 20, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 3 }}
            transition={{ duration: 0.72, ease: easeSilky, delay: 0.2 }}
            aria-label="编码与管理能力卡片"
          >
            <motion.div
              className={styles.artifactCard}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <div className={styles.artifactMeta}>
                <span>02 / CODE & LEAD</span>
                <span className={styles.metaHighlight}>100% 按期</span>
              </div>

              {/* 极简代码片段 + 交付节奏条 */}
              <div className={styles.codeCanvas} aria-hidden>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>stack</span>
                  <span className={styles.codePunct}>:</span>{" "}
                  <span className={styles.codeStr}>"React · TS · Python"</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>craft</span>
                  <span className={styles.codePunct}>:</span>{" "}
                  <span className={styles.codeVal}>"架构治理 & 工程提效"</span>
                </div>
                <div className={styles.deliveryMeter}>
                  <div className={styles.meterTrack}>
                    <div className={styles.meterFill} />
                  </div>
                  <span className={styles.meterLabel}>带教 & 交付</span>
                </div>
              </div>

              <div className={styles.artifactTitle}>全栈编码 × 团队管理</div>
              <p className={styles.artifactDesc}>
                兼具前端与 Python 全栈架构力，带领团队与校招生稳定交付复杂核心系统。
              </p>
            </motion.div>
          </motion.aside>
        </div>

        {/* 底部履历与教育背书条 */}
        <motion.div
          className={styles.trustedStrip}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeSilky, delay: 0.26 }}
          aria-label="工作与教育经历"
        >
          <span className={styles.trustedLabel}>EXPERIENCE & EDUCATION</span>
          <div className={styles.trustedLogos}>
            {credentials.map((item) => (
              <div key={item.title} className={styles.trustedItem}>
                <img src={item.logo} alt={item.title} className={styles.trustedLogo} />
                <span className={styles.trustedName}>{item.title}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
