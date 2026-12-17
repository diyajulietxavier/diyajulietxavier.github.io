import styles from './TagList.module.css';

export default function TagList({ tags, label = 'Technologies used' }) {
  if (!tags?.length) return null;

  return (
    <ul className={styles.root} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
