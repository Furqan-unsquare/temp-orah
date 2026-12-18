import { contact } from "@/content/site";
import { PillButton } from "@/components/ui/PillButton";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`${styles.section} page-x`} aria-labelledby="contact-title">
      <div className={styles.copy}>
        <h2 id="contact-title" className={styles.heading}>
          <span className={styles.desktop}>{contact.heading}</span>
          <span className={styles.mobile}>
            {contact.headingMobile[0]}
            <br />
            {contact.headingMobile[1]}
          </span>
        </h2>
        <p className={styles.lines}>
          {contact.lines[0]}
          <br />
          {contact.lines[1]}
        </p>
      </div>
      <PillButton href={contact.cta.href} label={contact.cta.label} />
    </section>
  );
}
