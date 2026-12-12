import { SECTIONS } from '@/constants/sections';
import About from './sections/About';
import styles from './Home.module.css';

/** Sections built so far. Add an id here when its section lands, and the nav picks it up. */
const PRESENT = ['about'];

export const HOME_SECTIONS = SECTIONS.filter(({ id }) => PRESENT.includes(id));

export default function Home() {
  return (
    <div className={styles.root}>
      <About />
    </div>
  );
}
