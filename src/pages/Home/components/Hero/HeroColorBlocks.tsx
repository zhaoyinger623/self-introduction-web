import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./index.module.less";
import { springSnappy } from "../../../../motion/config";

/**
 * Google Chrome / Material You 轻盈几何玻璃卡片 + 彩色小圆点交互视觉
 * 纯矢量无缝融入纯白冷灰网格画布，摒弃厚重实心积木，强调通透卡片层次与明快四色点缀
 */
const HeroColorBlocks: React.FC = () => {
  const [pulseSeed, setPulseSeed] = useState(0);

  return (
    <div
      className={styles.geoArtStage}
      onClick={() => setPulseSeed((s) => s + 1)}
      role="button"
      tabIndex={0}
      aria-label="点击触发几何卡片与彩色小圆点交互"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setPulseSeed((s) => s + 1);
        }
      }}
    >
      <svg
        viewBox="0 0 440 340"
        className={styles.geoArtSvg}
        aria-hidden
      >
        <defs>
          <filter id="chrome-card-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="14"
              floodColor="#202124"
              floodOpacity="0.065"
            />
          </filter>
          <linearGradient id="chrome-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DF5A84" />
            <stop offset="100%" stopColor="#C83E6B" />
          </linearGradient>
        </defs>

        {/* 柔和底层浅色几何光晕色块（覆盆子玫瑰 + 浅杏 + 柔薰衣草） */}
        <motion.circle
          cx="126"
          cy="112"
          r="74"
          fill="#FDF0F4"
          opacity="0.95"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="248"
          y="168"
          width="146"
          height="112"
          rx="56"
          fill="#F3F0FF"
          opacity="0.88"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="322"
          cy="94"
          r="46"
          fill="#FFF4EB"
          opacity="0.95"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 极细轨道与绕行彩色小圆点 */}
        <circle
          cx="222"
          cy="170"
          r="128"
          fill="none"
          stroke="rgba(32, 33, 36, 0.07)"
          strokeWidth="1.1"
          strokeDasharray="4 6"
        />
        <g transform="translate(222, 170)">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="0" cy="0" r="128" fill="none" stroke="none" />
            <circle cx="0" cy="-128" r="6" fill="#C83E6B" />
            <circle cx="128" cy="0" r="5" fill="#F27A54" />
            <circle cx="0" cy="128" r="5.5" fill="#F4B942" />
            <circle cx="-128" cy="0" r="5" fill="#6E7BF2" />
          </motion.g>
        </g>

        {/* 主玻璃卡片 1：模拟 Chrome / AI 工作台窗口 */}
        <motion.g
          key={`main-card-${pulseSeed}`}
          filter="url(#chrome-card-shadow)"
          initial={{ scale: 0.97 }}
          animate={{ scale: 1, y: [0, -4, 0] }}
          whileHover={{ scale: 1.03 }}
          transition={{
            scale: springSnappy,
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "212px 168px" }}
        >
          <rect
            x="104"
            y="84"
            width="216"
            height="152"
            rx="20"
            fill="#FFFFFF"
            stroke="#E8EAED"
            strokeWidth="1.2"
          />
          {/* 顶部三色柔和圆点 + 地址条 */}
          <circle cx="126" cy="105" r="4" fill="#EA4335" opacity="0.85" />
          <circle cx="140" cy="105" r="4" fill="#FBBC04" opacity="0.85" />
          <circle cx="154" cy="105" r="4" fill="#34A853" opacity="0.85" />
          <rect x="172" y="100" width="126" height="10" rx="5" fill="#F1F3F4" />

          {/* 内部模块化色块骨架 */}
          <rect x="122" y="126" width="84" height="54" rx="12" fill="#FDF0F4" />
          <circle cx="144" cy="153" r="11" fill="url(#chrome-blue-grad)" />
          <rect x="163" y="146" width="32" height="5" rx="2.5" fill="#C83E6B" opacity="0.45" />
          <rect x="163" y="156" width="22" height="5" rx="2.5" fill="#C83E6B" opacity="0.25" />

          <rect x="216" y="126" width="84" height="24" rx="10" fill="#FFF4EB" />
          <circle cx="230" cy="138" r="4.5" fill="#F27A54" />
          <rect x="242" y="135.5" width="44" height="5" rx="2.5" fill="#F27A54" opacity="0.4" />

          <rect x="216" y="156" width="84" height="24" rx="10" fill="#F3F0FF" />
          <circle cx="230" cy="168" r="4.5" fill="#6E7BF2" />
          <rect x="242" y="165.5" width="40" height="5" rx="2.5" fill="#6E7BF2" opacity="0.4" />

          {/* 底部进度条胶囊 */}
          <rect x="122" y="194" width="178" height="24" rx="12" fill="#F8F9FA" stroke="#E8EAED" strokeWidth="1" />
          <rect x="132" y="203" width="66" height="6" rx="3" fill="#C83E6B" />
          <rect x="204" y="203" width="36" height="6" rx="3" fill="#F4B942" />
          <circle cx="282" cy="206" r="5" fill="#34A874" />
        </motion.g>

        {/* 左下悬浮小卡片：彩色数据胶囊 */}
        <motion.g
          key={`pill-left-${pulseSeed}`}
          filter="url(#chrome-card-shadow)"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1, y: [0, 5, 0] }}
          whileHover={{ scale: 1.06, rotate: -1.5 }}
          transition={{
            scale: springSnappy,
            y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "106px 248px" }}
        >
          <rect
            x="48"
            y="222"
            width="116"
            height="52"
            rx="16"
            fill="#FFFFFF"
            stroke="#E8EAED"
            strokeWidth="1.2"
          />
          <circle cx="74" cy="248" r="13" fill="#FEF7E0" />
          <circle cx="74" cy="248" r="6" fill="#FBBC04" />
          <rect x="96" y="240" width="48" height="6" rx="3" fill="#202124" opacity="0.82" />
          <rect x="96" y="252" width="34" height="5" rx="2.5" fill="#9AA0A6" opacity="0.55" />
        </motion.g>

        {/* 右上悬浮小胶囊：AI Agent 状态丸 */}
        <motion.g
          key={`pill-right-${pulseSeed}`}
          filter="url(#chrome-card-shadow)"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1, x: [0, 4, 0] }}
          whileHover={{ scale: 1.06, rotate: 1.5 }}
          transition={{
            scale: springSnappy,
            x: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "338px 116px" }}
        >
          <rect
            x="284"
            y="94"
            width="108"
            height="44"
            rx="22"
            fill="#FFFFFF"
            stroke="#E8EAED"
            strokeWidth="1.2"
          />
          <circle cx="308" cy="116" r="8" fill="#FDF0F4" />
          <circle cx="308" cy="116" r="4" fill="#C83E6B" />
          <rect x="324" y="110" width="48" height="5" rx="2.5" fill="#202124" opacity="0.78" />
          <rect x="324" y="119" width="30" height="4" rx="2" fill="#DF5A84" opacity="0.55" />
        </motion.g>

        {/* 轻盈散落的彩色小圆点阵列 */}
        <motion.circle
          cx="66"
          cy="148"
          r="7"
          fill="#C83E6B"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="82" cy="166" r="3.5" fill="#F27A54" opacity="0.85" />
        <motion.circle
          cx="364"
          cy="188"
          r="6.5"
          fill="#6E7BF2"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="344" cy="212" r="4" fill="#F4B942" />
        <circle cx="242" cy="274" r="5" fill="#F27A54" opacity="0.8" />
        <circle cx="262" cy="284" r="3.5" fill="#C83E6B" opacity="0.65" />
        <circle cx="178" cy="56" r="4.5" fill="#34A874" opacity="0.75" />
        <circle cx="198" cy="48" r="3" fill="#F4B942" />
      </svg>
    </div>
  );
};

export default HeroColorBlocks;
