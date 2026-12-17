import { SECTIONS } from '@/constants/sections';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import styles from './Home.module.css';

/** Sections built so far. Add an id here when its section lands, and the nav picks it up. */
const PRESENT = ['about', 'experience', 'projects'];

export const HOME_SECTIONS = SECTIONS.filter(({ id }) => PRESENT.includes(id));

export default function Home() {
  return (
    <div className={styles.root}>
      <About />
      <Experience />
      <Projects />
    </div>
  );
}
