import { useId } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { transitionSilky, viewportSection } from "../../../../motion/config";

type StatItem = {
  value: string;
  label: string;
  desc: string;
  detail: ReactNode;
};

const stats: StatItem[] = [
  {
    value: "6年",
    label: "开发经验",
    desc: "前端与工程化实践",
    detail: (
      <>
        拥有 <span className="stats-detail-hit">6年</span>{" "}
        前端实践，从需求澄清、技术方案到上线闭环；可承担系统架构拆解、代码评审与质量门禁，并在多团队协作中推动节奏对齐与风险前置。
      </>
    ),
  },
  {
    value: "7个",
    label: "大型项目",
    desc: "0→1 主导落地",
    detail: (
      <>
        主导或深度参与 <span className="stats-detail-hit">7个</span>{" "}
        中大型项目交付，覆盖需求评审、里程碑拆解、变更治理与复盘；在人员与优先级波动时仍坚持可测、可回滚与可观测的上线标准。
      </>
    ),
  },
  {
    value: ">10%",
    label: "团队管理",
    desc: "人效与协同提升",
    detail: (
      <>
        通过流程梳理、脚手架与规范沉淀，推动前端团队人效提升{" "}
        <span className="stats-detail-hit">&gt;10%</span>
        ；带教校招生独立承担中高难度需求，重视代码习惯与知识传承，让交付速度与质量可复用。
      </>
    ),
  },
  {
    value: "AI 0→1",
    label: "AI 实战落地",
    desc: "多 Agent · AI 创新一等奖",
    detail: (
      <>
        获 <span className="stats-detail-hit">2024 AI 创新一等奖</span>
        ，持续跟踪大模型与 Agent 前沿；主导多智能体投研系统 0→1，落地意图分层、Plan-and-Execute 与 SSE 过程可观测，并推动团队研发提效。
      </>
    ),
  },
];

function StatFlipCard({ stat }: { stat: StatItem }) {
  return (
    <div className="stats-flip-wrap">
      <div
        className="stats-flip-root"
        tabIndex={0}
        role="group"
        aria-label={`${stat.label} ${stat.value}，悬停或聚焦查看详细说明`}
      >
        <div className="stats-flip-inner">
          <div className="stats-flip-face stats-flip-front">
            <div className="stats-value">{stat.value}</div>
            <div className="stats-caption-primary">{stat.label}</div>
            <div className="stats-caption-secondary">{stat.desc}</div>
          </div>
          <div className="stats-flip-face stats-flip-back">
            <p className="stats-detail-body">{stat.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const Stats: React.FC = () => {
  const uid = useId().replace(/:/g, "");

  return (
    <section className="stats-overlap-wrap" aria-label="关键数据">
      <motion.div
        className="stats-bar-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSection}
        transition={transitionSilky}
      >
        <div className="stats-scroll-notch" aria-hidden>
          <svg
            className="stats-scroll-notch-shape"
            viewBox="0 0 360 76"
            preserveAspectRatio="xMidYMax meet"
            overflow="visible"
            aria-hidden
          >
            <defs>
              <path
                id={`notch-arc-${uid}`}
                d="M 112 58 Q 180 24 248 58"
                fill="none"
              />
            </defs>
            {/* 平滑 S 型贝塞尔波浪：左右两端切线水平，与白底卡片上缘无缝衔接 */}
            <path
              fill="#ffffff"
              d="M 0 74 C 86 74, 118 14, 180 14 C 242 14, 274 74, 360 74 L 360 80 L 0 80 Z"
            />
            <text
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="600"
              letterSpacing="0.08em"
              style={{
                fontFamily: "var(--font-sans), system-ui, sans-serif",
                textTransform: "lowercase",
              }}
            >
              <textPath
                href={`#notch-arc-${uid}`}
                startOffset="50%"
                textAnchor="middle"
              >
                scroll to explore
              </textPath>
            </text>
          </svg>

          <div className="stats-scroll-notch-content">
            <svg
              className="stats-scroll-notch-caret stats-notch-arrow"
              viewBox="0 0 20 16"
              aria-hidden
            >
              <path
                d="M10 2v9M4.5 8.5L10 14l5.5-5.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="stats-grid-ref">
          {stats.map((stat) => (
            <StatFlipCard
              key={`${stat.label}-${stat.value}`}
              stat={stat}
            />
          ))}
        </div>

        <div className="stats-bar-rule" aria-hidden />
      </motion.div>
    </section>
  );
};

export default Stats;
