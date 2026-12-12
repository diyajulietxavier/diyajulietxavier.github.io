import RichText from '@/components/RichText';
import { ABOUT } from '@/data/about';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.root} id="about" aria-labelledby="about-heading">
      <div className={styles.headingBar}>
        <h2 className={styles.heading} id="about-heading">
          About
        </h2>
      </div>

      <p className={styles.lead}>{ABOUT.lead}</p>

      {ABOUT.paragraphs.map((segments, index) => (
        <RichText key={index} segments={segments} />
      ))}

      <p className={styles.closing}>{ABOUT.closing}</p>
    </section>
  );
}
