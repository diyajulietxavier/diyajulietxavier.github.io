import styles from './RichText.module.css';

/**
 * Renders a paragraph from segments: plain strings, or { text, href }
 * for a phrase that should stand out (and optionally link out).
 */
export default function RichText({ segments, className = '' }) {
  return (
    <p className={`${styles.root} ${className}`}>
      {segments.map((segment, index) => {
        if (typeof segment === 'string') return segment;

        const { text, href } = segment;
        if (!href) {
          return (
            <strong key={index} className={styles.strong}>
              {text}
            </strong>
          );
        }

        return (
          <a
            key={index}
            className={styles.link}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
          >
            {text}
          </a>
        );
      })}
    </p>
  );
}
