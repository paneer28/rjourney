// The programs R Journey runs. Only list programs the organization actually
// runs or has actually planned.
//
// Two fields decide where each one appears on the Our programs page (/programs):
//   kind:   'own'      → the "Run by us" list
//           'partner'  → the "With partners" list
//   status: 'past'     → under "Past"
//           'now'      → under "Now"
//           'planned'  → under "Coming soon" (shown with no photo)
// Within each group, programs appear in the order they're listed here.

import type { ImageSlot } from './images';
import type { FormName } from './site';

export type ProgramKind = 'own' | 'partner';
export type ProgramStatus = 'past' | 'now' | 'planned';

export interface Program {
  id: string; // anchor on the Our programs page, e.g. /programs#stem-builders-camp
  name: string;
  kind: ProgramKind;
  status: ProgramStatus;
  paragraphs: string[]; // Our programs page text
  form?: FormName; // defaults to the general 'signup' form. Past and planned programs use 'interest'
  image?: ImageSlot; // past and now programs (planned ones show no photo)
  panelColor?: 'yellow' | 'orange' | 'pink'; // past and now programs
  // Home page clearing card (only for programs in `homeCards` below):
  cardColor?: 'yellow' | 'orange';
  cardSummary?: string; // one sentence: home page cards, and the short line on Coming soon cards (the full text goes under "More about this program")
}

// TODO: confirm with owner: each program's `kind` and `status`.
export const programs: Program[] = [
  {
    id: 'nurture-with-love',
    name: 'Nurture with Love',
    kind: 'own',
    status: 'now',
    cardColor: 'orange',
    cardSummary: 'Children and teens with ASD arrange bouquets by hand, then help sell them.',
    panelColor: 'orange',
    image: {
      src: '/images/flower-sale-bouquets.jpg',
      alt: "Three bouquets of dahlias and baby's breath in glass jars tied with twine.",
      label: 'Photo: bouquets from Nurture with Love',
      position: 'center 100%',
      zoom: 1.3, // closer in on the bouquets...
      zoomOrigin: 'center 52%', // ...with the picture pushed up about an eighth of the frame
    },
    paragraphs: [
      'Children and teens with ASD who are curious about floristry arrange fresh bouquets by hand. Then the bouquets go on sale, and the young florists help sell them.',
      'Arranging flowers builds fine motor skills. Selling them gives neurodivergent young people practice talking with customers. Every bouquet sold pays for more R Journey programs.',
    ],
  },
  {
    id: 'sewing-program',
    name: 'Sewing Program',
    kind: 'own',
    status: 'planned',
    form: 'interest',
    cardColor: 'yellow',
    cardSummary: 'Teens and young adults with autism will learn to sew, from first stitches to finished projects.',
    paragraphs: [
      "R Journey's Sewing Program will give teens and young adults with autism a calm, structured space to learn a practical skill. Participants will start with the basics: threading a needle, simple hand stitches and safe use of a sewing machine. From there they'll move on to finished projects they can be proud of, such as tote bags, pillow covers and simple repairs.",
      'Sewing builds fine motor skills, focus and patience. It also teaches how to follow a sequence of steps, which helps at home, at school and at work. In small groups, participants will also practice working side by side with others.',
      'Over time, the program can lead to making and selling items, which opens a path toward vocational readiness and real income.',
    ],
  },
  {
    id: 'microgreens-program',
    name: 'Microgreens Program',
    kind: 'own',
    status: 'planned',
    form: 'interest',
    cardColor: 'orange',
    cardSummary: 'Participants will grow fresh greens from seed to harvest, one predictable step at a time.',
    paragraphs: [
      "R Journey's Microgreens Program will teach participants how to grow fresh, nutritious greens from seed to harvest, usually in just one to three weeks. Each step is hands-on and predictable: preparing trays, planting seeds, watering on a schedule, checking growth and harvesting. That makes it a good fit for learners who do well with routine and clear results.",
      'Along the way, participants will build responsibility, time management, early math and measuring skills, and food safety habits.',
      'As the program grows, participants will learn to package, label and sell microgreens to families, local restaurants and farmers markets. These are real-world job and small-business skills that support independence into adulthood.',
    ],
  },
  {
    id: 'buddy-program',
    name: 'Buddy Program',
    kind: 'own',
    status: 'planned',
    form: 'interest',
    cardSummary: 'Teens with ASD will team up with a buddy to try out a real workplace.',
    paragraphs: [
      'Teens with ASD will be paired with a neurotypical teen to shadow or help out at a real workplace, chosen around what each neurodivergent teen is interested in. A teen who loves flowers, for example, could spend time in a flower shop.',
      'Both buddies get something from it: early job skills, more responsibility, and a new friend. We plan to make the Buddy Program free to join.',
    ],
  },
  {
    id: 'stem-builders-camp',
    name: 'STEM Builders Camp',
    kind: 'partner',
    status: 'planned', // until there are session dates; `image` and `panelColor` are kept for when it runs
    form: 'interest',
    cardColor: 'orange',
    cardSummary: 'Children with ASD will learn the basics of coding, one step at a time.',
    panelColor: 'yellow',
    image: {
      src: '/images/stem-builders.jpg',
      alt: 'Two young people at a laptop, one pointing to blocks of code on the screen, with a small robot model on the table.',
      label: 'Photo: STEM Builders Camp',
    },
    paragraphs: [
      'Children with ASD will learn the basics of coding: how to give a computer clear instructions and see what it does with them.',
      'We will run the camp with STEM Leaders, whose coaches will teach the sessions. For neurodivergent children who enjoy patterns, logic, and building things, it will be an early look at skills that can lead to real work later on.',
    ],
  },
  {
    id: 'badminton-camp',
    name: 'Badminton Camp',
    kind: 'partner',
    status: 'now',
    form: 'badminton',
    cardColor: 'yellow',
    cardSummary: 'Children with ASD learn to play badminton with volunteer coaches.',
    panelColor: 'yellow',
    image: {
      src: '/images/badminton-camp-3.jpg',
      alt: 'A coach and a young player in a red shirt on a badminton court, with shuttlecocks scattered around them.',
      label: 'Photo: Badminton Camp',
      position: 'center 55%', // keeps both people whole
      zoom: 1.2, // a little closer...
      zoomOrigin: 'left center', // ...growing from the left edge, which shifts the picture right
    },
    paragraphs: [
      'Children with ASD learn badminton from the very first serve. Volunteers from R Journey and Rookie Rackets, a fellow nonprofit, coach together, and Peak Sports in Morrisville donates the court time.',
      'Badminton is good for coordination, and it gives neurodivergent children a way into a sport at their own pace.',
    ],
  },
  {
    id: 'violin-program',
    name: 'Violin Program',
    kind: 'partner',
    status: 'planned',
    form: 'interest',
    cardSummary: 'Children and teens with ASD will get the chance to try the violin.',
    paragraphs: [
      'A violin program for children and teens with ASD is on the way.',
      "We're still working out the details. If your neurodivergent child would like to try the violin, tell us and we'll let you know when it starts.",
    ],
  },
];

// The four cards on the home page, in display order (colors alternate
// yellow, orange, yellow, orange). Each needs `cardColor` and `cardSummary`.
// A planned one shows a "Coming soon" tag.
export const homeCards: Program[] = ['badminton-camp', 'microgreens-program', 'sewing-program', 'stem-builders-camp'].map((id) => {
  const program = programs.find((p) => p.id === id);
  if (!program) throw new Error(`homeCards: no program with id "${id}"`);
  return program;
});

// The Our programs page lists and their time groups, in display order.
export const kinds: { kind: ProgramKind; label: string; view: string }[] = [
  { kind: 'own', label: 'Run by us', view: 'own' }, // the default list
  { kind: 'partner', label: 'With partners', view: 'partners' }, // ?view=partners
];

export const statuses: { status: ProgramStatus; label: string }[] = [
  { status: 'past', label: 'Past' },
  { status: 'now', label: 'Now' },
  { status: 'planned', label: 'Coming soon' },
];

// Faint fragments of common assumptions shown over the home page cards
// at rest, then cleared on hover, focus, or tap. Decorative only.
export const clutterFragments = [
  'just shy',
  'will grow out of it',
  'not listening',
  'too picky',
  'just a phase',
  'not trying',
];
