import Card from '@/components/Card';
import CardList from '@/components/CardList';
import Section from '@/components/Section';
import { PROJECTS } from '@/data/projects';
import styles from './Projects.module.css';

function Thumbnail({ image, title }) {
  if (image) {
    return <img className={styles.thumb} src={image} alt="" loading="lazy" />;
  }
  return (
    <div className={`${styles.thumb} ${styles.placeholder}`} aria-hidden="true">
      {title.charAt(0)}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <CardList>
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <Card
              hasMedia
              aside={<Thumbnail image={project.image} title={project.title} />}
              title={project.title}
              href={project.href}
              tags={project.tags}
            >
              {project.description}
            </Card>
          </li>
        ))}
      </CardList>
    </Section>
  );
}
