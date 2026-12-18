import { projects } from "@/content/site";
import { ProjectTile, homeTileSize } from "./ProjectTile";
import styles from "./Works.module.css";

export function Works() {
  return (
    <section id="work" className={`${styles.section} page-x`} aria-labelledby="work-title">
      <h2 id="work-title" className={styles.heading} data-reveal="up" data-threshold="0.5">
        Selected Work
      </h2>

      <ul className={styles.grid} data-cursor="view">
        {projects.map((p, i) => (
          <ProjectTile key={p.slug} project={p} size={homeTileSize(i, projects.length)} />
        ))}
      </ul>
    </section>
  );
}
