import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { PRIMARY_COURSES } from "../app/course-navigation";
import { PortalIcon } from "../components/PortalIcon";
import heroArt from "../assets/dashboard/hero-bandeau.webp";
import freePathArt from "../assets/dashboard/icones/carte-parcours-libre.png";
import controllerArt from "../assets/dashboard/icones/carte-jeux.png";
import booksIcon from "../assets/dashboard/icones/icone-livres.png";
import progressArt from "../assets/dashboard/icones/carte-progression.png";
import atomIcon from "../assets/dashboard/icones/sec-1-atome.png";
import chartIcon from "../assets/dashboard/icones/sec-2-graphique.png";
import squareIcon from "../assets/dashboard/icones/sec-3-x2.png";
import microscopeIcon from "../assets/dashboard/icones/sec-4-microscope.png";
import codeIcon from "../assets/dashboard/icones/sec-5-code.png";
import moleculeIcon from "../assets/dashboard/icones/sec-6-molecule.png";
import exetatArt from "../assets/dashboard/exetat.webp";
import gamesArt from "../assets/dashboard/games-afro-canadiens-v2.webp";
import { HowToUse } from "./HowToUse";
import styles from "./DashboardPage.module.css";
import path from "./Pathways.module.css";
import abacusScene from "../assets/dashboard/cartes/carte-1re-abaque.webp";
import pencilsScene from "../assets/dashboard/cartes/carte-2e-crayons.webp";
import globeScene from "../assets/dashboard/cartes/carte-3e-globe.webp";
import compassScene from "../assets/dashboard/cartes/carte-4e-compas.webp";
import scienceScene from "../assets/dashboard/cartes/carte-5e-sciences.webp";
import synthesisScene from "../assets/dashboard/cartes/carte-6e-synthese.webp";

// Scène 3D de chaque classe, posée en fond de carte (ordinateur et tablette seulement). Une classe sans image garde son halo.
const LEVEL_ART: Record<number, string | undefined> = { 1: abacusScene, 2: pencilsScene, 3: globeScene, 4: compassScene, 5: scienceScene, 6: synthesisScene };
// Photos claires : le texte de la carte reste en bleu nuit (les photos sombres passent le texte en blanc).
const ART_LIGHT = new Set([1, 2, 3, 4, 5, 6]);

// La même photo prolonge aussi le haut de la carte (variable CSS), pour que la photo entière puisse être réduite sans laisser de vide.
const artStyle = (level: number): React.CSSProperties | undefined => (LEVEL_ART[level] ? ({ "--art": `url(${LEVEL_ART[level]})` } as React.CSSProperties) : undefined);

const SECONDARY_ICONS = [atomIcon, chartIcon, squareIcon, microscopeIcon, codeIcon, moleculeIcon];

// "1re primaire" devient un grand "1re" surmontant "primaire" : le nom accessible reste la phrase complète.
function LevelName({ label }: { label: string }) {
  const [number, ...cycle] = label.split(" ");
  return (
    <span className={path.levelName}>
      <span className={path.levelNumber}>{number}</span>
      <span className={path.levelCycle}>{cycle.join(" ")}</span>
    </span>
  );
}

export function DashboardPage() {
  const { t } = useTranslation("dashboard");
  const { t: common } = useTranslation("common");
  const quickCards = [
    { id: "games", to: "/jeux", art: controllerArt },
    { id: "freePath", to: "/parcours-libre", art: freePathArt },
    { id: "progress", to: "/progression", art: progressArt },
  ] as const;

  return (
    <div className={styles.page}>
      <section className={styles.hero} style={{ "--hero-art": `url(${heroArt})` } as React.CSSProperties} aria-label={t("home.greeting")}>
        <img className={styles.heroArt} src={heroArt} alt="" fetchPriority="high" />
        {/* Nom écrit sur l'écran de la tablette de l'image (décoratif) ; affiché seulement quand le bandeau est assez large pour que sa position soit exacte. */}
        <span className={styles.heroTabletText} aria-hidden="true"><b>Yamba</b><i>Academy</i></span>
        <div className={styles.heroText}>
          <p className={styles.heroSub}>{t("home.greetingSub")}</p>
          <div className={styles.heroActions}>
            <Link className={`${styles.heroButton} ${styles.heroSecondary}`} to="/jeux">{t("home.heroCta.games")}</Link>
          </div>
        </div>
      </section>

      <section className={path.pathways} aria-label="Choix des parcours">
        <div className={path.cycles}>
          <section className={path.primary} aria-labelledby="primary-title">
            <div className={path.cycleHeading}>
              <PortalIcon name="school" />
              <img className={path.cycleIcon} src={booksIcon} alt="" />
              <div><h2 id="primary-title">{t("home.primary.title")}</h2><p>{t("home.primary.description")}</p></div>
            </div>
            <div className={path.levelGrid}>
              {PRIMARY_COURSES.map((course) => course.availability === "available" ? (
                <Link key={course.id} to={course.route} className={LEVEL_ART[course.level] ? `${path.level} ${path.withArt}${ART_LIGHT.has(course.level) ? ` ${path.artLight}` : ""}` : path.level} style={artStyle(course.level)}>
                  {LEVEL_ART[course.level] ? <img className={path.levelArt} src={LEVEL_ART[course.level]} alt="" loading="lazy" /> : null}
                  <LevelName label={t(`home.primary.level${course.level}`)} />
                  <span className={path.levelFooter}>
                    <span className={path.levelAction}>{t("home.start")}</span>
                    <span className={path.levelArrow} aria-hidden="true">→</span>
                  </span>
                </Link>
              ) : (
                <div key={course.id} className={`${path.level} ${path.locked}${LEVEL_ART[course.level] ? ` ${path.withArt}${ART_LIGHT.has(course.level) ? ` ${path.artLight}` : ""}` : ""}`} style={artStyle(course.level)} aria-disabled="true">
                  {LEVEL_ART[course.level] ? <img className={path.levelArt} src={LEVEL_ART[course.level]} alt="" loading="lazy" /> : null}
                  <LevelName label={t(`home.primary.level${course.level}`)} />
                  <small>{common("courseNavigation.comingSoon")}</small>
                </div>
              ))}
            </div>
          </section>
          <section className={path.secondary} aria-labelledby="secondary-title">
            <div className={path.cycleHeading}>
              <PortalIcon name="cap" />
              <div><h2 id="secondary-title">{t("home.secondary.title")}</h2><p>{t("home.secondary.description")}</p></div>
            </div>
            {/* Aucun niveau du secondaire n'est ouvert : une seule carte au lieu de six tuiles inactives. */}
            <div className={path.soonCard} aria-disabled="true">
              <span className={path.soonIcons} aria-hidden="true">
                {SECONDARY_ICONS.map((icon) => <img key={icon} src={icon} alt="" loading="lazy" />)}
              </span>
              <strong>{t("home.secondary.soon")}</strong>
              <span>{t("home.secondary.range")}</span>
            </div>
          </section>
        </div>

        <div className={styles.quickGrid}>
          {quickCards.map(({ id, to, art }) => (
            <Link key={id} to={to} className={styles.quick}>
              <img className={styles.quickArt} src={art} alt="" loading="lazy" />
              <span className={styles.quickText}>
                <strong>{t(`home.quick.${id}.title`)}</strong>
                <span>{t(`home.quick.${id}.description`)}</span>
              </span>
              <span className={styles.quickChevron} aria-hidden="true">›</span>
            </Link>
          ))}
        </div>
      </section>


      <div className={styles.bannerGrid}>
        <section className={`${styles.banner} ${styles.gamesBanner}`} style={{ backgroundImage: `linear-gradient(90deg, rgb(12 18 48 / 78%), rgb(12 18 48 / 20%) 65%, transparent), url(${gamesArt})` }} aria-labelledby="games-title">
          <div className={styles.bannerContent}>
            <p className={styles.bannerEyebrow}>{t("home.games.eyebrow")}</p>
            <h2 id="games-title">{t("home.games.title")}<br /><span>{t("home.games.highlight")}</span></h2>
            <p>{t("home.games.description")}</p>
            <Link className={styles.whiteButton} to="/jeux">{t("home.games.cta")}<span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section className={`${styles.banner} ${styles.exetatBanner}`} aria-labelledby="exetat-title">
          <div className={styles.bannerContent}>
            <p className={styles.bannerEyebrow}>{t("home.exetat.eyebrow")}</p>
            <h2 id="exetat-title">{t("home.exetat.title")}</h2>
            <p>{t("home.exetat.description")}</p>
            <Link className={styles.whiteButton} to="/exetat">{t("home.exetat.cta")}<span aria-hidden="true">→</span></Link>
          </div>
          <img className={styles.exetatArt} src={exetatArt} alt="" />
        </section>
      </div>

      <HowToUse />

    </div>
  );
}
