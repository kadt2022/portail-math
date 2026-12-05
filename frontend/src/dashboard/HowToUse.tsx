import { useTranslation } from "react-i18next";

import tabletArt from "../assets/dashboard/tablette-yamba.webp";
import styles from "./HowToUse.module.css";

const STEP_KEYS = ["choose", "learn", "practice", "progress"] as const;

export function HowToUse() {
  const { t } = useTranslation("common");

  return (
    <section className={styles.howTo} aria-labelledby="home-how-title">
      {/* Décor : la tablette Yamba Academy au coin supérieur droit, grands écrans seulement. */}
      <img className={styles.tablet} src={tabletArt} alt="" aria-hidden="true" />
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>{t("about.howEyebrow")}</p>
        <h2 id="home-how-title">{t("about.howTitle")}</h2>
        <p>{t("about.howLead").split(/(?<=\.)\s+/).map((sentence, i) => <span key={i} className={styles.leadLine}>{sentence}</span>)}</p>
      </div>

      <div className={styles.steps}>
        {STEP_KEYS.map((key, index) => (
          <article className={styles.step} key={key}>
            <span className={styles.stepNumber} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{t(`about.steps.${key}.title`)}</h3>
            <p>{t(`about.steps.${key}.description`)}</p>
          </article>
        ))}
      </div>

      <div className={styles.paceNote}>
        <strong>{t("about.paceTitle")}</strong>
        <p>{t("about.paceText")}</p>
      </div>
    </section>
  );
}
