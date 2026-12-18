import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  ZoomIn,
  X,
} from "lucide-react";
import componentsDoc from "../../../../assets/components-doc.png";
import styles from "./index.module.less";
import {
  easeSilky,
  paperFanItem,
  staggerContainer,
  transitionSilky,
  viewportSection,
} from "../../../../motion/config";
import { DrawHairline, TiltCard } from "../../../../motion/primitives";
import {
  engineeringTrack,
  newsletterGallery,
  simplicityTalk,
  teamLeadershipIntro,
} from "./mock";

type LightboxState =
  | { kind: "pdf"; index: number }
  | { kind: "docs" }
  | null;

const getPublicAssetUrl = (path: string) => {
  const clean = path.replace(/^\/+/, "");
  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/self-introduction-web")
  ) {
    return `/self-introduction-web/${clean}`;
  }
  return `/${clean}`;
};

const TeamLeadership: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const talkPdfUrl = getPublicAssetUrl(simplicityTalk.pdfPath);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (lightbox.kind === "pdf") {
        const total = newsletterGallery.pages.length;
        if (e.key === "ArrowRight") {
          setLightbox({ kind: "pdf", index: (lightbox.index + 1) % total });
        } else if (e.key === "ArrowLeft") {
          setLightbox({
            kind: "pdf",
            index: (lightbox.index - 1 + total) % total,
          });
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  const activePdf =
    lightbox?.kind === "pdf"
      ? newsletterGallery.pages[lightbox.index]
      : null;

  return (
    <section id="team" className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={transitionSilky}
        >
          <span className={styles.eyebrow}>{teamLeadershipIntro.eyebrow}</span>
          <h2 className={styles.title}>{teamLeadershipIntro.title}</h2>
          <p className={styles.lead}>{teamLeadershipIntro.lead}</p>
        </motion.header>

        {/* ===== 模块 01：设计理念布道（简约至上） ===== */}
        <motion.div
          className={styles.trackBlock}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={{ ...transitionSilky, delay: 0.04 }}
        >
          <div className={styles.talkShowcase}>
            <div className={styles.talkMain}>
              <span className={styles.trackEyebrow}>{simplicityTalk.eyebrow}</span>
              <h3 className={styles.talkTitle}>{simplicityTalk.title}</h3>
              <p className={styles.talkThesis}>{simplicityTalk.thesis}</p>
              <p className={styles.talkDesc}>{simplicityTalk.desc}</p>

              <div className={styles.strategyGrid}>
                {simplicityTalk.strategies.map((s) => (
                  <div key={s.key} className={styles.strategyItem}>
                    <span className={styles.strategyKey}>{s.key}</span>
                    <p className={styles.strategyDesc}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <TiltCard maxTilt={5} className={styles.talkPdfCardWrap}>
              <a
                href={talkPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.talkPdfCard}
                aria-label="在新窗口打开《前端分享讲稿》完整 PDF"
              >
                <div className={styles.talkPdfSheet}>
                  <img
                    src={simplicityTalk.pdfCover}
                    alt="前端分享讲稿 PDF 首页预览"
                    className={styles.talkPdfImg}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.talkPdfBadge}>
                    <FileText size={13} strokeWidth={2} />
                    <span>PDF</span>
                  </span>
                </div>
                <div className={styles.talkPdfFooter}>
                  <span className={styles.talkPdfMeta}>{simplicityTalk.pdfMeta}</span>
                  <span className={styles.talkPdfAction}>
                    点击查看 PDF <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                </div>
              </a>
            </TiltCard>
          </div>
        </motion.div>

        <DrawHairline className={styles.animatedDivider} />

        {/* ===== 模块 02：部门《前端月刊》PDF 实景展墙 ===== */}
        <motion.div
          className={styles.newsletterBlock}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={{ ...transitionSilky, delay: 0.04 }}
        >
          <div className={styles.pdfHeader}>
            <span className={styles.trackEyebrow}>{newsletterGallery.eyebrow}</span>
            <h3 className={styles.sectionBlockTitle}>{newsletterGallery.title}</h3>
            <p className={styles.pdfSub}>{newsletterGallery.subtitle}</p>
          </div>

          <motion.div
            className={styles.pdfGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSection}
          >
            {newsletterGallery.pages.map((page, idx) => (
              <motion.div key={page.id} variants={paperFanItem}>
                <TiltCard maxTilt={4.5}>
                  <button
                    type="button"
                    className={styles.pdfCard}
                    onClick={() => setLightbox({ kind: "pdf", index: idx })}
                    aria-label={`放大查看 ${page.issue} ${page.title}`}
                  >
                    <div className={styles.pdfSheet}>
                      <img
                        src={page.src}
                        alt={`${page.issue} - ${page.title}`}
                        className={styles.pdfImg}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={styles.pdfZoomHint} aria-hidden>
                        <ZoomIn size={14} />
                        <span>放大预览</span>
                      </span>
                    </div>
                    <div className={styles.pdfMeta}>
                      <span className={styles.pdfIssue}>{page.issue}</span>
                      <strong className={styles.pdfPageTitle}>{page.title}</strong>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <DrawHairline className={styles.animatedDivider} />

        {/* ===== 模块 03：工程机制与梯队培养 ===== */}
        <motion.div
          className={styles.engineeringBlock}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSection}
          transition={{ ...transitionSilky, delay: 0.06 }}
        >
          <div className={styles.engineeringHead}>
            <span className={styles.trackEyebrow}>{engineeringTrack.eyebrow}</span>
            <h3 className={styles.engineeringTitle}>{engineeringTrack.title}</h3>
          </div>

          <div className={styles.foundationLayout}>
            <figure className={styles.figure}>
              <button
                type="button"
                className={styles.shotButton}
                onClick={() => setLightbox({ kind: "docs" })}
                aria-label="放大查看 HR 工作平台 Rspress 组件文档站截图"
              >
                <div className={styles.shotFrame}>
                  <img
                    src={componentsDoc}
                    alt="基于 Rspress 的 HR 工作平台组件文档：侧栏导航、Props 表与示例预览"
                    className={styles.shotImg}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </button>
              <figcaption className={styles.caption}>
                HR 工作平台组件文档站（Rspress）· 点击放大查看
              </figcaption>
            </figure>

            <ol className={styles.pillarList}>
              {engineeringTrack.pillars.map((item) => (
                <li key={item.id} className={styles.pillarRow}>
                  <span className={styles.pillarNo}>{item.no}</span>
                  <div className={styles.pillarBody}>
                    <h4 className={styles.pillarTitle}>{item.title}</h4>
                    <p className={styles.pillarDesc}>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>

      {/* ===== Lightbox for PDF pages & Rspress Docs ===== */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className={styles.lightboxBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="文档图片放大预览"
          >
            <motion.div
              className={styles.lightboxInner}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: easeSilky }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={() => setLightbox(null)}
                aria-label="关闭预览"
              >
                <X size={20} />
              </button>

              {lightbox.kind === "pdf" && activePdf ? (
                <div className={styles.pdfLightboxWrap}>
                  <div className={styles.pdfLightboxStage}>
                    <button
                      type="button"
                      className={styles.lightboxNavBtn}
                      aria-label="上一页"
                      onClick={() => {
                        const total = newsletterGallery.pages.length;
                        setLightbox({
                          kind: "pdf",
                          index: (lightbox.index - 1 + total) % total,
                        });
                      }}
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <img
                      src={activePdf.src}
                      alt={`${activePdf.issue} - ${activePdf.title}`}
                      className={styles.pdfLightboxImg}
                    />

                    <button
                      type="button"
                      className={styles.lightboxNavBtn}
                      aria-label="下一页"
                      onClick={() => {
                        const total = newsletterGallery.pages.length;
                        setLightbox({
                          kind: "pdf",
                          index: (lightbox.index + 1) % total,
                        });
                      }}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                  <div className={styles.pdfLightboxBar}>
                    <span className={styles.pdfLightboxIssue}>{activePdf.issue}</span>
                    <strong className={styles.pdfLightboxTitle}>
                      {activePdf.title}
                    </strong>
                    <span className={styles.pdfLightboxCaption}>
                      {activePdf.caption}
                    </span>
                  </div>
                </div>
              ) : (
                <img
                  src={componentsDoc}
                  alt="基于 Rspress 的 HR 工作平台组件文档"
                  className={styles.lightboxImg}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TeamLeadership;
