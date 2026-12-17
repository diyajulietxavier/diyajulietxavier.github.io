/**
 * About copy. Each paragraph is a list of segments: a plain string, or
 * { text } for a phrase that should stand out. Add href to a segment
 * ({ text, href }) and it becomes a link.
 */
export const ABOUT = [
  ['I’m Diya. I build mobile apps and, lately, web apps too.'],
  [
    'A highly collaborative Software Engineer with a passion for building pixel-perfect UI and writing clean code. I take pride in going beyond simply building products to creating experiences through them. I have a sharp eye for the little details that separate a good product from an exceptional one. I stay current with what’s new in the ecosystem and actively experiment with emerging tools and LLM-driven workflows.',
  ],
  [
    'Currently, a Software Engineer at ',
    { text: 'Fingent' },
    ', building cross-platform mobile applications with ',
    { text: 'React Native' },
    ' across diverse domains, including humanitarian, B2B, and B2C. I’ve built and shipped ',
    { text: '3+ mobile applications' },
    ' and ',
    { text: '2 websites' },
    ', all live in production.',
  ],
  ['3 years in, still curious and always learning.'],
];
