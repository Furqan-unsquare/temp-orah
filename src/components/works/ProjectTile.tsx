import Image from "next/image";
import { TransitionLink as Link } from "@/components/transition/PageTransition";
import type { CSSProperties } from "react";
import { projectHref, type Project } from "@/content/site";
import styles from "./ProjectTile.module.css";

/** sm/lg: the alternating 400 : 848 home grid · half: equal columns · full: whole row */
export type TileSize = "sm" | "lg" | "half" | "full";

const RATIO: Record<TileSize, number> = { sm: 400 / 298, lg: 848 / 581, half: 638 / 480, full: 1296 / 480 };

const SIZES: Record<TileSize, string> = {
  sm: "(max-width: 809px) calc(100vw - 40px), (max-width: 1920px) 30vw, 560px",
  lg: "(max-width: 809px) calc(100vw - 40px), (max-width: 1920px) 63vw, 1180px",
  half: "(max-width: 809px) calc(100vw - 40px), (max-width: 1920px) 46vw, 880px",
  full: "(max-width: 1920px) calc(100vw - 80px), 1776px",
};

export function ProjectTile({ project, size, headingLevel = 3 }: { project: Project; size: TileSize; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const site = project.href?.includes("instagram.com") ? "Instagram" : "the project site";

  const content = (
    <>
      <div className={styles.media}>
        <Image src={project.image} alt={`${project.title} project preview`} fill sizes={SIZES[size]} className={styles.img} />
      </div>
      <div className={styles.info}>
        <Heading className={styles.title}>
          {project.title}
          {project.href && <span className="visually-hidden"> (opens {site} in a new tab)</span>}
        </Heading>
        <ul className={styles.tags} aria-label="Disciplines">
          {project.tags.map((t) => (
            <li key={t} className={styles.tag}>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <li
      className={`${styles.tile} ${styles[size]}`}
      data-reveal="tile"
      data-threshold="0.2"
      style={{ "--ar": RATIO[size] } as CSSProperties}
    >
      {project.href ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.link} data-cursor-label={site === "Instagram" ? "Instagram ↗" : "Visit ↗"}>
          {content}
        </a>
      ) : (
        <Link href={projectHref(project)} className={styles.link}>
          {content}
        </Link>
      )}
    </li>
  );
}

/** Home-grid sizing: rows alternate [sm, lg] / [lg, sm]; an odd last tile spans the row. */
export function homeTileSize(index: number, total: number): TileSize {
  if (index === total - 1 && total % 2 === 1) return "full";
  const row = Math.floor(index / 2);
  const first = index % 2 === 0;
  return row % 2 === 0 ? (first ? "sm" : "lg") : first ? "lg" : "sm";
}
