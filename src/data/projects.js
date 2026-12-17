/**
 * Most important first. image is an imported asset (or null for the
 * placeholder); href is optional and turns the title into a link.
 */
export const PROJECTS = [
  {
    id: 'mazha',
    title: 'Rain Tracker',
    href: '',
    image: null,
    description:
      'A rainfall tracker for Amballoor, my hometown. It shows how much rain fell over the past few days, so people can spot trends and plan ahead. I designed, built, and host it myself, and dozens of people in the area now check it every day.',
    tags: [],
  },
  {
    id: 'refugee-app',
    title: 'Refugee Assistance and Resettlement App',
    href: '',
    image: null,
    description:
      'An app that gives refugees secure access to essential services under UN resettlement programs. I built its reusable components from scratch, moved the codebase from MVC to MVVM so it was easier to grow, and brought down startup time.',
    tags: ['React Native', 'TypeScript', 'MVVM'],
  },
  {
    id: 'pension-app',
    title: 'Pension App',
    href: '',
    image: null,
    description:
      'Helps people manage and keep track of their pension investments. I set up Re.Pack for module bundling across a team spread over several countries, brought in GraphQL for data fetching, and wrote unit tests with Jest, using mock APIs so we never had to wait on the backend.',
    tags: ['React Native', 'Re.Pack', 'GraphQL', 'Jest'],
  },
  {
    id: 'event-app',
    title: 'Event Management App',
    href: '',
    image: null,
    description:
      'A platform where officials from large companies around the world meet and do business. I led the React Native version upgrades, untangling dependency conflicts along the way, and built custom animations with Reanimated and Gesture Handler.',
    tags: ['React Native', 'Reanimated', 'Gesture Handler'],
  },
];
