import styles from './Section.module.css';

/**
 * A page section with a heading that sticks to the top on small screens.
 * On wide screens the left rail's nav does that job, so the heading is
 * kept for screen readers only.
 */
export default function Section({ id, title, children }) {
  const headingId = `${id}-heading`;

  return (
    <section className={styles.root} id={id} aria-labelledby={headingId}>
      <div className={styles.headingBar}>
        <h2 className={styles.heading} id={headingId}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
