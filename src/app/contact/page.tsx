import type { Metadata } from "next";
import { contact, services } from "@/content/site";
import { SplitText } from "@/components/ui/SplitText";
import { ContactForm } from "./ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.page.introText,
};

export default function ContactPage() {
  const { title, introHeading, introText, email, submitLabel, success } = contact.page;

  return (
    <main id="main" className={`${styles.page} page-x`}>
      <header className={styles.head}>
        <h1 className={styles.title}>
          <span className="visually-hidden">{title.join(" ")}</span>
          <span aria-hidden="true">
            <SplitText as="span" by="word" text={title[0]} className={styles.line} threshold={0} />
          </span>
        </h1>
        <div className={styles.row}>
          <span aria-hidden="true">
            <SplitText as="span" by="word" text={title[1]} className={`${styles.line} ${styles.title}`} start={0.2} threshold={0} />
          </span>
          <div className={styles.intro} data-reveal="from-right" data-threshold="0">
            <h2 className={styles.introHeading}>{introHeading}</h2>
            <p className={styles.introText}>{introText}</p>
          </div>
        </div>
      </header>

      <ContactForm
        services={services.items.map((s) => s.label)}
        email={email}
        submitLabel={submitLabel}
        successMessage={success}
      />
    </main>
  );
}
