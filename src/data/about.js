/**
 * About copy, as segments so a phrase can be emphasised or linked.
 * A segment is either a plain string or { text, href }.
 */
export const ABOUT = {
  lead: 'I’m Diya. I build mobile apps and, lately, web apps too.',
  paragraphs: [
    [
      'A highly collaborative Software Engineer with a passion for building pixel-perfect UI and writing clean code. I take pride in going beyond simply building products to creating experiences through them. I have a sharp eye for the little details that separate a good product from an exceptional one. I stay current with what’s new in the ecosystem and actively experiment with emerging tools and LLM-driven workflows.',
    ],
    [
      'Currently, a Software Engineer at ',
      { text: 'Fingent', href: 'https://www.fingent.com' },
      ', building cross-platform mobile applications with ',
      { text: 'React Native', href: 'https://reactnative.dev' },
      ' across diverse domains, including humanitarian, B2B, and B2C. I’ve built and shipped ',
      { text: '3+ mobile applications' },
      ' and ',
      { text: '2 websites' },
      ', all live in production.',
    ],
  ],
  closing: '3 years in, still curious and always learning.',
};
