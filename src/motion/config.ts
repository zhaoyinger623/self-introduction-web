/**
 * 全站衔接动画：统一缓动、弹簧、视口与交错，配合 App 中 MotionConfig 使用
 * 原则：紧致利落（0.42~0.52s）、零白屏预触发、物理弹簧微交互
 */
export const easeSilky = [0.22, 1, 0.36, 1] as const;

export const easeExpoOut = [0.16, 1, 0.3, 1] as const;

export const transitionSilky = {
  duration: 0.44,
  ease: easeSilky,
} as const;

export const transitionSilkySlow = {
  duration: 0.54,
  ease: easeExpoOut,
} as const;

export const transitionHero = {
  duration: 0.62,
  ease: easeExpoOut,
} as const;

/** 按钮、浮层等微交互使用的物理弹簧 */
export const springSnappy = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

export const springMagnetic = {
  type: "spring" as const,
  stiffness: 260,
  damping: 20,
  mass: 0.5,
};

/** 提前 80px 预触发，滚动到哪里内容就紧跟出现，绝不出现空白断层 */
export const viewportSection = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px 80px 0px" as const,
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.01 },
  },
};

export const staggerContainerTight = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.035, delayChildren: 0.01 },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 18, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: transitionSilky,
  },
};

export const paperFanItem = {
  hidden: { opacity: 0, y: 20, rotate: -1.2, scale: 0.975 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: transitionSilkySlow,
  },
};
