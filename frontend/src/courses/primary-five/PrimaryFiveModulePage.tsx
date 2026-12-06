import { GenericModulePage } from "../components/GenericModulePage";
import { getPrimaryFiveModule, lessonPath, PRIMARY_FIVE_BASE_PATH, PRIMARY_FIVE_COURSE } from "./course-catalogue";
import styles from "./PrimaryFiveCourse.module.css";

export function PrimaryFiveModulePage() {
  return (
    <GenericModulePage
      namespace="primaryFive"
      courseId={PRIMARY_FIVE_COURSE.id}
      basePath={PRIMARY_FIVE_BASE_PATH}
      getModuleById={getPrimaryFiveModule}
      lessonPath={lessonPath}
      comingSoonClassName={styles.comingSoonStatus}
      unavailableLabelClassName={styles.unavailableLabel}
    />
  );
}
