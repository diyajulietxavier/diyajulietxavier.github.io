import RichText from '@/components/RichText';
import Section from '@/components/Section';
import { ABOUT } from '@/data/about';

export default function About() {
  return (
    <Section id="about" title="About">
      {ABOUT.map((segments, index) => (
        <RichText key={index} segments={segments} />
      ))}
    </Section>
  );
}
