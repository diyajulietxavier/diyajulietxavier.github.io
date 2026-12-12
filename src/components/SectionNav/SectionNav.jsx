import styles from './SectionNav.module.css';

export default function SectionNav({ items, activeId }) {
  return (
    <nav className={styles.root} aria-label="In-page navigation">
      <ul className={styles.list}>
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id}>
              <a
                className={`${styles.link} ${isActive ? styles.isActive : ''}`}
                href={`#${id}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className={styles.rule} aria-hidden="true" />
                <span className={styles.label}>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
