import { motion } from "framer-motion";
import styles from "./index.module.less";
import { transitionSilky, viewportSection } from "../../../../motion/config";

const Footer: React.FC = () => {
  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportSection}
      transition={transitionSilky}
    >
      <div className={styles.inner}>
        <div className={styles.row}>
          <p className={styles.copy}>
            © 2026 Zhao Yingyue. Crafted with Art & Code.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
