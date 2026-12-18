import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, Check, Copy, FileText, Menu, X } from "lucide-react";
import styles from "./index.module.less";
import { easeSilky, springSnappy } from "../../../../motion/config";
import { Magnetic } from "../../../../motion/primitives";

const PHONE = "13018269809";
const WECHAT = "zhaoyingerya";
const EMAIL = "374270864@qq.com";
const RESUME_URL = `${process.env.PUBLIC_URL || "/self-introduction-web/"}resume.html`;

const NAV_ITEMS = [
  { id: "skills", label: "技能" },
  { id: "experience", label: "成长履历" },
  { id: "portfolio", label: "代表作品" },
  { id: "ai-thinking", label: "AI 认知" },
  { id: "team", label: "团队建设" },
  { id: "desk", label: "代码之外" },
] as const;

const BrandLogoMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
    <path d="M12 10 H26 L36 30 H22 Z" fill="#c4b5fd" />
    <path d="M52 10 H38 L22 40 L29 54 L52 10 Z" fill="#6344f5" />
  </svg>
);

const Navbar: React.FC = () => {
  const [showContact, setShowContact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [copied, setCopied] = useState<"phone" | "wechat" | "email" | null>(
    null,
  );
  const modalRef = useRef<HTMLDivElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 32;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showContact) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowContact(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setShowContact(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showContact]);

  const handleCopy = async (
    type: "phone" | "wechat" | "email",
    value: string,
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => {
        setCopied((prev) => (prev === type ? null : prev));
      }, 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleContactClick = () => {
    setMobileOpen(false);
    setShowContact((prev) => !prev);
  };

  const handleClose = () => {
    setShowContact(false);
  };

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: easeSilky }}
    >
      <div className={styles.inner}>
        <a href="#" className={styles.brand}>
          <BrandLogoMark className={styles.brandLogo} />
          <span className={styles.brandText}>yingyue</span>
          <span className={styles.brandCn}>赵莹玥</span>
        </a>

        <div className={styles.links}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    className={styles.activePill}
                    transition={springSnappy}
                  />
                )}
                <span className={styles.navLinkLabel}>{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className={styles.rightActions}>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeLink}
          >
            <FileText className={styles.resumeIcon} strokeWidth={2} aria-hidden />
            <span>简历</span>
          </a>

          <div className={styles.contactWrap} ref={modalRef}>
            <Magnetic strength={0.2}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={springSnappy}
                className={styles.cta}
                onClick={handleContactClick}
              >
                <span>联系我</span>
                <ArrowRight className={styles.ctaArrow} strokeWidth={2} aria-hidden />
              </motion.button>
            </Magnetic>

            <AnimatePresence>
              {showContact && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={springSnappy}
                  className={styles.modal}
                >
                  <button
                    type="button"
                    className={styles.closeBtn}
                    onClick={handleClose}
                    aria-label="关闭"
                  >
                    ×
                  </button>
                  <h3 className={styles.modalTitle}>联系方式</h3>
                  <div className={styles.contactInfo}>
                    <div className={styles.contactItem}>
                      <span className={styles.contactLabel}>邮箱</span>
                      <div className={styles.contactRow}>
                        <span className={styles.contactValue}>{EMAIL}</span>
                        <button
                          type="button"
                          className={`${styles.copyBtn} ${copied === "email" ? styles.copyBtnDone : ""}`}
                          onClick={() => handleCopy("email", EMAIL)}
                          aria-label={copied === "email" ? "已复制邮箱" : "复制邮箱"}
                          title={copied === "email" ? "已复制" : "复制"}
                        >
                          {copied === "email" ? (
                            <Check className={styles.copyIcon} strokeWidth={2.4} />
                          ) : (
                            <Copy className={styles.copyIcon} strokeWidth={2} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className={styles.contactItem}>
                      <span className={styles.contactLabel}>电话</span>
                      <div className={styles.contactRow}>
                        <span className={styles.contactValue}>{PHONE}</span>
                        <button
                          type="button"
                          className={`${styles.copyBtn} ${copied === "phone" ? styles.copyBtnDone : ""}`}
                          onClick={() => handleCopy("phone", PHONE)}
                          aria-label={copied === "phone" ? "已复制电话" : "复制电话"}
                          title={copied === "phone" ? "已复制" : "复制"}
                        >
                          {copied === "phone" ? (
                            <Check className={styles.copyIcon} strokeWidth={2.4} />
                          ) : (
                            <Copy className={styles.copyIcon} strokeWidth={2} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className={styles.contactItem}>
                      <span className={styles.contactLabel}>微信</span>
                      <div className={styles.contactRow}>
                        <span className={styles.contactValue}>{WECHAT}</span>
                        <button
                          type="button"
                          className={`${styles.copyBtn} ${copied === "wechat" ? styles.copyBtnDone : ""}`}
                          onClick={() => handleCopy("wechat", WECHAT)}
                          aria-label={copied === "wechat" ? "已复制微信" : "复制微信"}
                          title={copied === "wechat" ? "已复制" : "复制"}
                        >
                          {copied === "wechat" ? (
                            <Check className={styles.copyIcon} strokeWidth={2.4} />
                          ) : (
                            <Copy className={styles.copyIcon} strokeWidth={2} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
            onClick={() => {
              setShowContact(false);
              setMobileOpen((prev) => !prev);
            }}
          >
            {mobileOpen ? (
              <X className={styles.mobileToggleIcon} />
            ) : (
              <Menu className={styles.mobileToggleIcon} />
            )}
          </button>
        </div>
      </div>

      <motion.div
        className={styles.scrollProgress}
        style={{ scaleX }}
        aria-hidden
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: easeSilky }}
            className={styles.mobileMenu}
          >
            <div className={styles.mobileLinks}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`${styles.mobileLink} ${
                    activeId === item.id ? styles.mobileLinkActive : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileResumeLink}
                onClick={() => setMobileOpen(false)}
              >
                <FileText className={styles.resumeIcon} strokeWidth={2} aria-hidden />
                <span>在线查看完整简历</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
