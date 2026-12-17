import styles from './CardList.module.css';

/** A list of cards. On wide screens, hovering one card fades the others. */
export default function CardList({ children }) {
  return <ol className={styles.root}>{children}</ol>;
}
