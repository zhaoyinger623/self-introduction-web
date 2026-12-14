import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import styles from "./index.module.less";
import {
  springSnappy,
  transitionSilkySlow,
  viewportSection,
} from "../../../../motion/config";

const PHONE = "13018269809";
const WECHAT = "zhaoyingerya";
const RESUME_URL = `${process.env.PUBLIC_URL || "/self-introduction-web/"}resume.html`;

const CTA: React.FC = () => {
  const [copied, setCopied] = useState<"phone" | "wechat" | null>(null);

  const handleCopy = async (type: "phone" | "wechat", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => {
        setCopied((prev) => (prev === type ? null : prev));
      }, 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewportSection}
          transition={transitionSilkySlow}
          className={styles.cardWrap}
        >
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1400"
            alt=""
            className={styles.bgImg}
            referrerPolicy="no-referrer"
          />
          <div className={styles.gradient1} aria-hidden />
          <div className={styles.gradient2} aria-hidden />

          <div className={styles.content}>
            <div className={styles.panel}>
              <span className={styles.eyebrow}>
                Let&apos;s Connect · Open to Opportunities
              </span>
              <h2 className={styles.title}>
                当产品视野遇见工程与 AI 实践
                <span className={styles.titleSub}>
                  Product vision meets AI &amp; front-end craft
                </span>
              </h2>

              <p className={styles.body}>
                作为兼具产品思维与 AI 实战经验的前端负责人，我习惯从问题定义一路交付到可观测、可复用的生产结果。期待加入重视战略思考与高质量落地的团队，欢迎随时联系聊聊。
              </p>

              <div className={styles.actions}>
                <motion.a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={springSnappy}
                  className={styles.resumeBtn}
                >
                  <FileText className={styles.btnIcon} strokeWidth={2} aria-hidden />
                  <span>在线查看完整简历</span>
                  <ArrowUpRight className={styles.btnIcon} strokeWidth={2} aria-hidden />
                </motion.a>
              </div>

              <div className={styles.contact} aria-label="联系方式">
                <button
                  type="button"
                  className={styles.contactPill}
                  onClick={() => handleCopy("phone", PHONE)}
                  aria-label="复制手机号"
                >
                  <Phone className={styles.icon} strokeWidth={2} aria-hidden />
                  <span className={styles.contactLabel}>电话</span>
                  <span className={styles.contactVal}>{PHONE}</span>
                  <span className={styles.copyTag}>
                    {copied === "phone" ? (
                      <>
                        <Check className={styles.copyIcon} strokeWidth={2.4} />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy className={styles.copyIcon} strokeWidth={2} />
                        复制
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  className={styles.contactPill}
                  onClick={() => handleCopy("wechat", WECHAT)}
                  aria-label="复制微信号"
                >
                  <MessageCircle className={styles.icon} strokeWidth={2} aria-hidden />
                  <span className={styles.contactLabel}>微信</span>
                  <span className={styles.contactVal}>{WECHAT}</span>
                  <span className={styles.copyTag}>
                    {copied === "wechat" ? (
                      <>
                        <Check className={styles.copyIcon} strokeWidth={2.4} />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy className={styles.copyIcon} strokeWidth={2} />
                        复制
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
