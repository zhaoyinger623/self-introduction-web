import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import ximaLogo from "../../../../assets/ximalogo.png";
import cmbLogo from "../../../../assets/cmbbank.png";
import cdutLogo from "../../../../assets/cdut.png";
import styles from "./index.module.less";
import {
  easeExpoOut,
  easeSilky,
  springSnappy,
} from "../../../../motion/config";
import { Magnetic, TiltCard } from "../../../../motion/primitives";

const getResumeUrl = () => {
  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/self-introduction-web")
  ) {
    return "/self-introduction-web/resume.html";
  }
  return "/resume.html";
};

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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // 滚动空间视差：向下滚动时两张悬浮卡沿 Z/X/Y 轻柔错位散开
  const auraY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const leftParallaxY = useTransform(scrollYProgress, [0, 1], [0, -76]);
  const leftParallaxX = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const rightParallaxY = useTransform(scrollYProgress, [0, 1], [0, -96]);
  const rightParallaxX = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const centerParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section ref={sectionRef} className={styles.section}>
      {/* Muse 风格三色柔光弥散背景 + 慢速视差 */}
      <motion.div
        className={styles.auraMesh}
        style={{ y: auraY }}
        aria-hidden
      >
        <div className={styles.auraPeach} />
        <div className={styles.auraLavender} />
        <div className={styles.auraMint} />
      </motion.div>

      <div className={styles.container}>
        <div className={styles.stage}>
          {/* 左侧悬浮视觉卡片：AI 能力 × 设计审美 */}
          <motion.aside
            className={styles.leftCardWrap}
            style={{ y: leftParallaxY, x: leftParallaxX, opacity: cardsOpacity }}
            initial={{ opacity: 0, x: -32, y: 18, rotate: -6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -3 }}
            transition={{ duration: 0.9, ease: easeExpoOut, delay: 0.22 }}
            aria-label="设计与 AI 能力卡片"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <TiltCard maxTilt={6} className={styles.artifactCard}>
                <div className={styles.artifactMeta}>
                  <span>01 / DESIGN &amp; AI</span>
                  <span className={styles.swatches} aria-hidden>
                    <i style={{ background: "#FFB68E" }} />
                    <i style={{ background: "#7C5CFF" }} />
                    <i style={{ background: "#52D3A0" }} />
                  </span>
                </div>

                {/* 极简视觉图形：绘制贝塞尔曲线 + 沿路径流动的微光粒子 */}
                <div className={styles.visualCanvas} aria-hidden>
                  <svg viewBox="0 0 184 86" className={styles.visualSvg}>
                    <defs>
                      <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF9E70" />
                        <stop offset="50%" stopColor="#6344F5" />
                        <stop offset="100%" stopColor="#28B981" />
                      </linearGradient>
                    </defs>
                    <circle cx="24" cy="20" r="1.2" fill="#D5D0E6" />
                    <circle cx="92" cy="20" r="1.2" fill="#D5D0E6" />
                    <circle cx="160" cy="20" r="1.2" fill="#D5D0E6" />
                    <circle cx="24" cy="68" r="1.2" fill="#D5D0E6" />
                    <circle cx="92" cy="68" r="1.2" fill="#D5D0E6" />
                    <circle cx="160" cy="68" r="1.2" fill="#D5D0E6" />

                    <motion.path
                      id="heroFlowCurve"
                      d="M 28 52 C 58 52, 62 28, 92 28 C 122 28, 126 52, 156 52"
                      fill="none"
                      stroke="url(#flow-grad)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.25, ease: easeExpoOut, delay: 0.45 }}
                    />

                    {/* 沿贝塞尔曲线循环流淌的微光脉冲点 */}
                    <circle r="3.4" fill="#6344F5" opacity="0.9">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M 28 52 C 58 52, 62 28, 92 28 C 122 28, 126 52, 156 52"
                      />
                    </circle>
                    <circle r="7" fill="#6344F5" opacity="0.22">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M 28 52 C 58 52, 62 28, 92 28 C 122 28, 126 52, 156 52"
                      />
                    </circle>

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
              </TiltCard>
            </motion.div>
          </motion.aside>

          {/* 中央核心内容区：编辑风遮罩逐行入场 + 磁吸主按钮 */}
          <motion.div
            className={styles.centerColumn}
            style={{ y: centerParallaxY }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeExpoOut }}
              className={styles.eyebrow}
            >
              <span className={styles.liveDot} aria-hidden />
              <span>FDE / AI Agent 工程师 / 全栈工程师 / 前端工程师</span>
            </motion.div>

            <motion.h1
              className={styles.headline}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: easeExpoOut, delay: 0.08 }}
            >
              <span className={styles.headlineTop}>懂需求，有审美，</span>
              <span className={styles.headlineAccent}>用 AI 把好想法做出来。</span>
            </motion.h1>

            <motion.p
              className={styles.subtitle}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeExpoOut, delay: 0.16 }}
            >
              我是赵莹玥，6 年产研融合经验，现任职喜马拉雅 AI 产品负责人。在 AI 时代，以能力广度、判断力与审美，独立贯通设计到全栈交付。
            </motion.p>

            {/* 磁吸主按钮 + 极简简历文字链接 */}
            <motion.div
              className={styles.actionRow}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: easeExpoOut, delay: 0.42 }}
            >
              <Magnetic strength={0.22}>
                <motion.a
                  href="#portfolio"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={springSnappy}
                  className={styles.primaryBtn}
                >
                  <span>探索代表作品</span>
                  <ArrowUpRight className={styles.btnIcon} strokeWidth={2} aria-hidden />
                </motion.a>
              </Magnetic>

              <a
                href={getResumeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textAction}
              >
                <FileText className={styles.textActionIcon} strokeWidth={1.8} aria-hidden />
                <span>在线查看简历</span>
              </a>
            </motion.div>
          </motion.div>

          {/* 右侧悬浮视觉卡片：全栈编码 × 团队管理 */}
          <motion.aside
            className={styles.rightCardWrap}
            style={{ y: rightParallaxY, x: rightParallaxX, opacity: cardsOpacity }}
            initial={{ opacity: 0, x: 32, y: 18, rotate: 6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 3 }}
            transition={{ duration: 0.9, ease: easeExpoOut, delay: 0.28 }}
            aria-label="编码与管理能力卡片"
          >
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 7.0, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
              <TiltCard maxTilt={6} className={styles.artifactCard}>
                <div className={styles.artifactMeta}>
                  <span>02 / CODE &amp; LEAD</span>
                  <span className={styles.metaHighlight}>100% 按期</span>
                </div>

                {/* 极简代码片段 + 动态注入交付节奏条 */}
                <div className={styles.codeCanvas} aria-hidden>
                  <div className={styles.codeLine}>
                    <span className={styles.codeKey}>stack</span>
                    <span className={styles.codePunct}>:</span>{" "}
                    <span className={styles.codeStr}>"React · TS · Python"</span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codeKey}>craft</span>
                    <span className={styles.codePunct}>:</span>{" "}
                    <span className={styles.codeVal}>"架构治理 &amp; 工程提效"</span>
                  </div>
                  <div className={styles.deliveryMeter}>
                    <div className={styles.meterTrack}>
                      <motion.div
                        className={styles.meterFill}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.15, ease: easeExpoOut, delay: 0.55 }}
                        style={{ transformOrigin: "0% 50%" }}
                      />
                    </div>
                    <span className={styles.meterLabel}>带教 &amp; 交付</span>
                  </div>
                </div>

                <div className={styles.artifactTitle}>全栈编码 × 团队管理</div>
                <p className={styles.artifactDesc}>
                  兼具前端与 Python 全栈架构力，带领团队与校招生稳定交付复杂核心系统。
                </p>
              </TiltCard>
            </motion.div>
          </motion.aside>
        </div>

        {/* 底部履历与教育背书条 */}
        <motion.div
          className={styles.trustedStrip}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeSilky, delay: 0.48 }}
          aria-label="工作与教育经历"
        >
          <span className={styles.trustedLabel}>EXPERIENCE &amp; EDUCATION</span>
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
