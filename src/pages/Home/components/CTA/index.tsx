import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Mail,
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
import { Magnetic } from "../../../../motion/primitives";

const PHONE = "13018269809";
const WECHAT = "zhaoyingerya";
const EMAIL = "374270864@qq.com";
const getResumeUrl = () => {
  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/self-introduction-web")
  ) {
    return "/self-introduction-web/resume.html";
  }
  return "/resume.html";
};

const CTA: React.FC = () => {
  const [copied, setCopied] = useState<"phone" | "wechat" | "email" | null>(
    null,
  );

  const handleCopy = async (
    type: "phone" | "wechat" | "email",
    value: string,
  ) => {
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
          <div className={styles.gridOverlay} aria-hidden />
          <div className={styles.gradient2} aria-hidden />

          <div className={styles.content}>
            <div className={styles.panel}>
              <span className={styles.eyebrow}>
                Open to Opportunities · AI 应用 / 全栈 / 前端开发工程师
              </span>
              <h2 className={styles.title}>
                很高兴认识你，期待一起做出好产品
                <span className={styles.titleSub}>
                  Let&apos;s build thoughtful, reliable products together
                </span>
              </h2>

              <p className={styles.body}>
                6 年研发与产研融合经验，具备多 Agent 投研系统、LLM Wiki AI 知识引擎与企业级低代码平台 0→1 落地能力。欢迎通过邮箱、电话或微信直接联系交流，也可一键查阅完整简历。
              </p>

              <div className={styles.actions}>
                <Magnetic strength={0.24}>
                  <motion.a
                    href={getResumeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={springSnappy}
                    className={styles.resumeBtn}
                  >
                    <FileText className={styles.btnIcon} strokeWidth={2} aria-hidden />
                    <span>在线查看完整简历</span>
                    <ArrowUpRight className={styles.btnIcon} strokeWidth={2} aria-hidden />
                  </motion.a>
                </Magnetic>
              </div>

              <div className={styles.contact} aria-label="联系方式">
                <button
                  type="button"
                  className={styles.contactPill}
                  onClick={() => handleCopy("email", EMAIL)}
                  aria-label="复制联系邮箱"
                >
                  <Mail className={styles.icon} strokeWidth={2} aria-hidden />
                  <span className={styles.contactLabel}>邮箱</span>
                  <span className={styles.contactVal}>{EMAIL}</span>
                  <span className={styles.copyTag}>
                    {copied === "email" ? (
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
