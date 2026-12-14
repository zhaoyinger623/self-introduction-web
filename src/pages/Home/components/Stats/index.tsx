import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  fadeUpItem,
  staggerContainerTight,
  viewportSection,
} from "../../../../motion/config";
import styles from "./index.module.less";

type StatItem = {
  value: string;
  label: string;
  desc: string;
  detail: ReactNode;
};

const stats: StatItem[] = [
  {
    value: "6 年",
    label: "产研融合经验",
    desc: "喜马拉雅 · 招商银行",
    detail: (
      <>
        6 年研发与产研融合实践，从前端开发成长为{" "}
        <span className="stats-detail-hit">AI 产品负责人</span>
        ，兼具全栈架构、产品/UI 设计与团队管理能力。
      </>
    ),
  },
  {
    value: "50+",
    label: "垂直投研 Agent",
    desc: "多智能体稳定编排与 MCP",
    detail: (
      <>
        从 0 到 1 主导 Alpha Insight 多 Agent 投研系统，稳定编排{" "}
        <span className="stats-detail-hit">50+ 垂直 Agent</span>
        ，配套 SSE 可观测、节点级断点与多模型容灾。
      </>
    ),
  },
  {
    value: "500+",
    label: "低代码应用落地",
    desc: "1600+ 页面 · 降本约 400w",
    detail: (
      <>
        主导飞块低代码平台重构并稳定运行至今，累计搭建{" "}
        <span className="stats-detail-hit">500+ 应用与 1600+ 页面</span>
        ，单页开发由天级缩至小时级，节约约 400w 成本。
      </>
    ),
  },
  {
    value: "100%",
    label: "按期交付与带教",
    desc: "校招生全部独立扛核心任务",
    detail: (
      <>
        带领前端团队实现全项目{" "}
        <span className="stats-detail-hit">100% 按期交付</span>
        ，所带校招生 100% 独立承担中高难度任务，推动前端 + AI 研发提效落地。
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
          {stats.map((stat) => (
            <motion.article
              key={stat.label}
              variants={fadeUpItem}
              className={styles.card}
            >
              <div className={styles.value}>{stat.value}</div>
              <div className={styles.label}>{stat.label}</div>
              <div className={styles.desc}>{stat.desc}</div>
              <p className={styles.detail}>{stat.detail}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
