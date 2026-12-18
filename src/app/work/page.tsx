import type { Metadata } from "next";
import { projects, services, workPage } from "@/content/site";
import { ProjectTile } from "@/components/works/ProjectTile";
import { SplitText } from "@/components/ui/SplitText";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description: workPage.intro,
};

export default function WorkPage() {
  // One section per discipline that has projects, in the same order as the home services list.
  const groups = services.items
    .map((s) => ({ ...s, items: projects.filter((p) => p.category === s.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <main id="main" className={`${styles.page} page-x`}>
      <header className={styles.head}>
        <SplitText as="h1" by="char" text={workPage.title.toUpperCase()} className={styles.title} threshold={0} />
        <p className={styles.intro}>{workPage.intro}</p>
      </header>

      {groups.map((g) => (
        <section key={g.id} id={g.id} className={styles.group} aria-labelledby={`cat-${g.id}`}>
          <h2 id={`cat-${g.id}`} className={styles.category} data-reveal="up" data-threshold="0.5">
            {g.label}
          </h2>
          <ul className={styles.grid} data-cursor="view">
            {g.items.map((p, i) => (
              <ProjectTile
                key={p.slug}
                project={p}
                size={i === g.items.length - 1 && g.items.length % 2 === 1 ? "full" : "half"}
              />
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
