import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Compass, Cpu, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import {
  fadeUpItem,
  springSnappy,
  staggerContainerTight,
  viewportSection,
} from "../../../../motion/config";
import { CountUpValue } from "../../../../motion/primitives";
import styles from "./index.module.less";

type StatItem = {
  index: string;
  tone: "peach" | "lavender" | "mint" | "sky" | "rose";
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  value: string;
  label: string;
  desc: string;
  detail: ReactNode;
};

const stats: StatItem[] = [
  {
    index: "01",
    tone: "peach",
    icon: Compass,
    value: "6年",
    label: "产研融合经验",
    desc: "喜马拉雅 · 招商银行",
    detail: (
      <>
        从 Web 前端成长为{" "}
        <span className={styles.hit}>AI 产品负责人</span>
        ，兼具全栈架构、产品/UI 设计与团队管理能力。
      </>
    ),
  },
  {
    index: "02",
    tone: "lavender",
    icon: Cpu,
    value: "20+",
    label: "垂直投研 Agent",
    desc: "多智能体编排与 MCP",
    detail: (
      <>
        0→1 主导 Alpha Insight，稳定编排{" "}
        <span className={styles.hit}>20+ 垂直 Agent</span>
        ，配套 SSE 可观测、节点断点与多模型容灾。
      </>
    ),
  },
  {
    index: "03",
    tone: "mint",
    icon: Layers,
    value: "6个",
    label: "从 0 到 1 产品落地",
    desc: "产品 · UI · 项目管理 · 产研交付",
    detail: (
      <>
        主导完成 <span className={styles.hit}>6 个从 0 到 1 的产品</span>
        ，打通产品设计、UI 设计、项目管理、产研分工到交付上线的完整闭环。
      </>
    ),
  },
  {
    index: "04",
    tone: "rose",
    icon: TrendingUp,
    value: "400w+",
    label: "低代码平台降本",
    desc: "0→1 建设 · 用户自助搭建 500+ 应用",
    detail: (
      <>
        从 0 到 1 主导低代码平台建设，赋能业务用户自助搭建{" "}
        <span className={styles.hit}>500+ 应用与 1600+ 页面</span>
        ，为公司节省 400w+ 研发成本。
      </>
    ),
  },
  {
    index: "05",
    tone: "sky",
    icon: ShieldCheck,
    value: "100%",
    label: "按期交付与带教",
    desc: "校招生全员独立扛核心任务",
    detail: (
      <>
        带领前端团队实现全项目{" "}
        <span className={styles.hit}>100% 按期交付</span>
        ，推动前端 + AI 工程提效体系落地。
      </>
    ),
  },
];

const Stats: React.FC = () => {
  return (
    <section className={styles.section} aria-label="核心量化成果">
      <div className={styles.container}>
        <motion.div
          className={styles.grid}
          variants={staggerContainerTight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSection}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.article
                key={stat.label}
                variants={fadeUpItem}
                whileHover={{ y: -5 }}
                transition={springSnappy}
                className={`${styles.card} ${styles[`tone_${stat.tone}`]}`}
              >
                <div className={styles.cardTop}>
                  <span className={styles.iconCircle} aria-hidden>
                    <Icon className={styles.iconSvg} strokeWidth={1.9} />
                  </span>
                  <span className={styles.indexNum}>{stat.index}</span>
                </div>
                <div className={styles.value}>
                  <CountUpValue value={stat.value} />
                </div>
                <div className={styles.label}>{stat.label}</div>
                <div className={styles.desc}>{stat.desc}</div>
                <p className={styles.detail}>{stat.detail}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
