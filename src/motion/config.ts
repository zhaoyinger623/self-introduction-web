/**
 * 全站衔接动画：统一缓动、弹簧、视口与交错，配合 App 中 MotionConfig 使用
 * 原则：短促利落（0.45~0.58s）、小位移（14~18px）、提前触发无白屏、交互用物理弹簧
 */
export const easeSilky = [0.22, 1, 0.36, 1] as const;

export const transitionSilky = {
  duration: 0.48,
  ease: easeSilky,
} as const;

export const transitionSilkySlow = {
  duration: 0.58,
  ease: easeSilky,
} as const;

export const transitionHero = {
  duration: 0.62,
  ease: easeSilky,
} as const;

/** 按钮、浮层等微交互使用的物理弹簧 */
export const springSnappy = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

/** 区块进入视口前轻微预触发，快速滚动也不出现大片空白 */
export const viewportSection = {
  once: true,
  amount: 0.05 as const,
  margin: "0px 0px 40px 0px" as const,
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.02 },
  },
};

export const staggerContainerTight = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.01 },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionSilky,
  },
};
