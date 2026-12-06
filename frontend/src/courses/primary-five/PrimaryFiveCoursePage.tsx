import { GenericCoursePage } from "../components/GenericCoursePage";
import { lessonPath, modulePath, PRIMARY_FIVE_COURSE, PRIMARY_FIVE_MODULES } from "./course-catalogue";
import styles from "./PrimaryFiveCourse.module.css";

export function PrimaryFiveCoursePage() {
  return (
    <GenericCoursePage
      namespace="primaryFive"
      course={PRIMARY_FIVE_COURSE}
      modules={PRIMARY_FIVE_MODULES}
      comingSoonClassName={styles.comingSoonStatus}
      lessonPath={lessonPath}
      modulePath={modulePath}
    />
  );
}
