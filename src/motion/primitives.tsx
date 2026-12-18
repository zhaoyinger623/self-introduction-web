import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { easeExpoOut, springMagnetic, viewportSection } from "./config";

/** 磁吸容器：鼠标靠近时产生克制的物理磁吸跟随 */
export const Magnetic: React.FC<{
  children: ReactNode;
  className?: string;
  strength?: number;
}> = ({ children, className, strength = 0.22 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springMagnetic);
  const y = useSpring(rawY, springMagnetic);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: "inline-flex" }}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
};

/** 3D 微倾 + 指针高光容器（适合悬浮卡片与纸张预览块） */
export const TiltCard: React.FC<{
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}> = ({ children, className, maxTilt = 5.5, glare = true }) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);
  const glareBg = useMotionTemplate`radial-gradient(240px circle at ${glareX}% ${glareY}%, rgba(99, 68, 245, 0.11), transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * maxTilt * 2);
    rawRy.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
        position: "relative",
      }}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            background: glareBg,
            opacity: glareOpacity,
            transition: "opacity 0.28s ease",
          }}
        />
      )}
    </motion.div>
  );
};

/** 滚动计数数字（支持 "6年" / "20+" / "400w+" / "100%"） */
export const CountUpValue: React.FC<{
  value: string;
  duration?: number;
}> = ({ value, duration = 1.25 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : value);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration,
      ease: easeExpoOut,
      onUpdate: (latest) => {
        const formatted = Number.isInteger(target)
          ? Math.round(latest).toString()
          : latest.toFixed(1);
        setDisplay(`${formatted}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, target, suffix, duration]);

  return <span ref={ref}>{display}</span>;
};

/** 编辑风遮罩行浮现 */
export const MaskedLine: React.FC<{
  children: ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => (
  <span
    style={{
      display: "block",
      overflow: "hidden",
      paddingBottom: "0.08em",
      marginBottom: "-0.08em",
    }}
  >
    <motion.span
      className={className}
      style={{ display: "block" }}
      initial={{ y: "108%", opacity: 0, filter: "blur(5px)" }}
      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.82, ease: easeExpoOut, delay }}
    >
      {children}
    </motion.span>
  </span>
);

/** 章节发丝线随滚入绘制 */
export const DrawHairline: React.FC<{ className?: string }> = ({ className }) => (
  <motion.div
    aria-hidden
    className={className}
    initial={{ scaleX: 0, opacity: 0.4 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={viewportSection}
    transition={{ duration: 0.85, ease: easeExpoOut }}
    style={{ transformOrigin: "0% 50%" }}
  />
);
