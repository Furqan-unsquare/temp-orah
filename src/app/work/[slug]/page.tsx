import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink as Link } from "@/components/transition/PageTransition";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, projectHref, type GalleryItem } from "@/content/site";
import styles from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

/** Every case study is prerendered at build time; unknown slugs (and Instagram-only projects) 404. */
export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.details?.[0]?.text,
    openGraph: { title: project.title, images: [{ url: project.image.src }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const index = caseStudies.indexOf(project);
  const next = caseStudies[(index + 1) % caseStudies.length];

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
            {project.details?.map((d) => (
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
        {project.gallery?.map((item, i) => (
          <GallerySlide key={i} item={item} alt={`${project.title} — image ${i + 2}`} />
        ))}
      </div>

      <nav className={`${styles.next} page-x`} aria-label="Next project">
        <span className={styles.nextLabel}>Next project</span>
        <Link href={projectHref(next)} className={styles.nextLink}>
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  );
}

function GallerySlide({ item, alt }: { item: GalleryItem; alt: string }) {
  if (typeof item === "string") {
    return (
      <figure className={styles.slide}>
        <Image src={item} alt={alt} fill sizes="100vw" quality={85} className={styles.img} />
      </figure>
    );
  }

  if ("video" in item) {
    return (
      <figure className={styles.slide}>
        <LoopVideo src={item.video} poster={item.poster} label={alt} className={styles.media} />
      </figure>
    );
  }

  if ("vimeo" in item) {
    return (
      <figure className={styles.slide}>
        <iframe
          className={styles.media}
          src={`https://player.vimeo.com/video/${item.vimeo}?dnt=1&title=0&byline=0&portrait=0`}
          title={item.title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </figure>
    );
  }

  return (
    <figure className={`${styles.slide} ${styles.flipbook}`}>
      <iframe className={styles.media} src={item.flipbook} title={item.title} loading="lazy" allow="clipboard-write" allowFullScreen />
    </figure>
  );
}
