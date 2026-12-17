import TagList from '@/components/TagList';
import styles from './Card.module.css';

/**
 * Two-column entry: a narrow aside (a date, or a thumbnail) and the body.
 * With hasMedia, the aside drops below the text on small screens so the
 * title is read first. Once href is set, the whole card becomes clickable.
 */
export default function Card({ aside, title, subtitle, href, tags, hasMedia = false, children }) {
  return (
    <div className={`${styles.root} ${hasMedia ? styles.hasMedia : ''}`}>
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={styles.aside}>
        {aside}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          {href ? (
            <a className={styles.link} href={href} target="_blank" rel="noreferrer noopener">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        <p className={styles.description}>{children}</p>
        {tags?.length > 0 && (
          <div className={styles.tags}>
            <TagList tags={tags} />
          </div>
        )}
      </div>
    </div>
  );
}
