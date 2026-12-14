import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  Mail,
  Sparkles,
} from "lucide-react";
import ximaLogo from "../../../../assets/ximalogo.png";
import cmbLogo from "../../../../assets/cmbbank.png";
import cdutLogo from "../../../../assets/cdut.png";
import HeroColorBlocks from "./HeroColorBlocks";
import styles from "./index.module.less";
import {
  easeSilky,
  springSnappy,
  transitionHero,
} from "../../../../motion/config";

const EMAIL = "374270864@qq.com";
const RESUME_URL = `${process.env.PUBLIC_URL || "/self-introduction-web/"}resume.html`;

const credentials = [
  {
    logo: ximaLogo,
    title: "喜马拉雅",
    sub: "前端负责人 → AI 产品负责人（2026 晋升）",
  },
  {
    logo: cmbLogo,
    title: "招商银行 · 招银网络科技",
    sub: "Web 前端工程师 · 编程比赛第一名",
  },
  {
    logo: cdutLogo,
    title: "成都理工大学（双一流）",
    sub: "数字媒体技术 · 专业前 5% · 国奖",
  },
];

const Hero: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard block
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.aurora} aria-hidden />
      <div className={styles.gridLines} aria-hidden />

      <div className={styles.container}>
        <div className={styles.heroSplit}>
          <div className={styles.mainCopy}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeSilky }}
              className={styles.statusPill}
            >
              <span className={styles.statusDot} aria-hidden />
              <span>Open to Opportunities</span>
              <span className={styles.statusSep} aria-hidden>
                ·
              </span>
              <span className={styles.statusRole}>
                AI 应用 / 全栈 / 前端开发工程师
              </span>
            </motion.div>

            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitionHero, delay: 0.06 }}
            >
              赵莹玥 · AI 产品与全栈架构师
              <span className={styles.titleSub}>
                以工程精度与多智能体架构，交付下一代 AI 产品
              </span>
            </motion.h1>

            <motion.p
              className={styles.lead}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, ease: easeSilky, delay: 0.12 }}
            >
              6 年产研融合经验，现任职喜马拉雅 AI 产品负责人（原前端技术负责人），曾就职招商银行·招银网络科技。深度协同 AI 独立打通「需求 → 原型 → UI → 全栈开发 → 复盘」闭环，主导过 50+ 垂直 Agent 投研系统与 0 递归污染 AI 知识引擎 0→1 落地。
            </motion.p>

            <motion.div
              className={styles.ctaRow}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeSilky, delay: 0.18 }}
            >
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={springSnappy}
                className={styles.primaryBtn}
              >
                <span>探索代表作品</span>
                <ArrowUpRight className={styles.btnIcon} strokeWidth={2} aria-hidden />
              </motion.a>

              <motion.a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={springSnappy}
                className={styles.secondaryBtn}
              >
                <FileText className={styles.btnIcon} strokeWidth={1.9} aria-hidden />
                <span>在线查看简历</span>
              </motion.a>

              <button
                type="button"
                className={styles.emailBtn}
                onClick={handleCopyEmail}
                aria-label="复制联系邮箱"
              >
                <Mail className={styles.emailIcon} strokeWidth={1.9} aria-hidden />
                <span className={styles.emailText}>{EMAIL}</span>
                {copiedEmail ? (
                  <Check className={styles.copyDoneIcon} strokeWidth={2.4} aria-hidden />
                ) : (
                  <Copy className={styles.copyIcon} strokeWidth={1.9} aria-hidden />
                )}
              </button>
            </motion.div>
          </div>

          <motion.figure
            className={styles.heroIllusWrap}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, ease: easeSilky, delay: 0.14 }}
          >
            <HeroColorBlocks />
            <figcaption className={styles.heroIllusCaption}>
              FIG.01 // INTERACTIVE COLOR BLOCKS · CLICK TO PLAY
            </figcaption>
          </motion.figure>
        </div>

        {/* 底部极简履历背书条（Linear Command-Strip 风格） */}
        <motion.div
          className={styles.credBar}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeSilky, delay: 0.24 }}
          aria-label="核心履历与荣誉背书"
        >
          {credentials.map((item) => (
            <div key={item.title} className={styles.credCell}>
              <span className={styles.credLogoWrap}>
                <img src={item.logo} alt={item.title} className={styles.credLogo} />
              </span>
              <div className={styles.credText}>
                <div className={styles.credTitle}>{item.title}</div>
                <div className={styles.credSub}>{item.sub}</div>
              </div>
            </div>
          ))}
          <div className={styles.credCell}>
            <span className={styles.credAwardIcon} aria-hidden>
              <Award className={styles.awardSvg} strokeWidth={1.9} />
            </span>
            <div className={styles.credText}>
              <div className={styles.credTitle}>
                2024 AI 创新一等奖
                <Sparkles className={styles.sparkIcon} aria-hidden />
              </div>
              <div className={styles.credSub}>2025 P6 · 2026 AI 产品负责人</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
