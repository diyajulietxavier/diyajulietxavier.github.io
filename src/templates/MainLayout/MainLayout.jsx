import { useMemo } from 'react';
import SectionNav from '@/components/SectionNav';
import useActiveSection from '@/hooks/useActiveSection';
import { SECTIONS } from '@/constants/sections';
import { PROFILE } from '@/data/profile';
import styles from './MainLayout.module.css';

export default function MainLayout({ sections = SECTIONS, children }) {
  const ids = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeId = useActiveSection(ids);

  return (
    <div className={styles.root}>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>

      <div className={styles.inner}>
        <header className={styles.rail}>
          <div>
            <h1 className={styles.name}>{PROFILE.name}</h1>
            <p className={styles.title}>{PROFILE.title}</p>
            <SectionNav items={sections} activeId={activeId} />
          </div>
        </header>

        <main className={styles.main} id="content">
          {children}
        </main>
      </div>
    </div>
  );
}
