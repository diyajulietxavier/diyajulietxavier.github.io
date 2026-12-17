import Card from '@/components/Card';
import CardList from '@/components/CardList';
import Section from '@/components/Section';
import { EXPERIENCE } from '@/data/experience';
import { PROFILE } from '@/data/profile';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <CardList>
        {EXPERIENCE.map((job) => (
          <li key={job.id}>
            <Card
              aside={`${job.start} — ${job.end}`}
              title={`${job.title} · ${job.company}`}
              href={job.href}
              tags={job.tags}
            >
              {job.description}
            </Card>
          </li>
        ))}
      </CardList>

      <div className={styles.more}>
        {PROFILE.resumeHref ? (
          <a className={styles.moreLink} href={PROFILE.resumeHref} target="_blank" rel="noreferrer noopener">
            View Full Résumé <span aria-hidden="true">→</span>
          </a>
        ) : (
          <span className={styles.moreLink}>
            View Full Résumé <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </Section>
  );
}
