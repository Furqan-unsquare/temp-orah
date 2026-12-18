import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink as Link } from "@/components/transition/PageTransition";
import { notFound } from "next/navigation";
import { getProject, projectHref, projects } from "@/content/site";
import styles from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

/** Every project page is prerendered at build time; unknown slugs 404. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.details[0]?.text,
    openGraph: { title: project.title, images: [{ url: project.image.src }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const placeholders = project.placeholderSlides ?? 0;

  return (
    <main id="main" className={styles.page}>
      <div className={`${styles.head} page-x`}>
        <Link href="/work" className={styles.back}>
          <span aria-hidden="true">←</span> Back
        </Link>

        <div className={styles.row}>
          <h1 className={styles.title} data-reveal="up">
            {project.title}
          </h1>
          <div className={styles.details}>
            {project.details.map((d) => (
              <div key={d.heading} className={styles.detail}>
                <h2 className={styles.detailHeading}>{d.heading}</h2>
                <p className={styles.detailText}>{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.gallery}>
        <figure className={styles.slide}>
          <Image src={project.image} alt={`${project.title} — cover`} fill sizes="100vw" preload className={styles.img} />
        </figure>
        {project.gallery.map((img, i) => (
          <figure key={i} className={styles.slide}>
            <Image src={img} alt={`${project.title} — image ${i + 2}`} fill sizes="100vw" className={styles.img} />
          </figure>
        ))}
        {Array.from({ length: placeholders }, (_, i) => (
          <div key={`ph-${i}`} className={styles.placeholder} aria-hidden="true">
            <span className={styles.phTitle}>{project.title}</span>
            <span className={styles.phNote}>Case study image {String(project.gallery.length + i + 2).padStart(2, "0")} · placeholder</span>
          </div>
        ))}
      </div>

      <nav className={`${styles.next} page-x`} aria-label="Next project">
        <span className={styles.nextLabel}>Next project</span>
        <Link href={projectHref(next.slug)} className={styles.nextLink}>
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  );
}
