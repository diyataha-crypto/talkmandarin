export interface ResourceLink {
  id: string;
  label: string;
  description: string;
}

/**
 * Placeholder external resources, rendered via StubLink. None of these
 * navigate anywhere - they are visually-styled, clearly-labeled stubs
 * for future wiring (zero network calls in this app).
 */
export const RESOURCE_LINKS: ResourceLink[] = [
  {
    id: 'find-tutor',
    label: 'Find a Tutor',
    description: 'Connect with a live Mandarin tutor for extra speaking practice.',
  },
  {
    id: 'printables',
    label: 'Printable Flashcards',
    description: 'Download printable flashcards to practice offline.',
  },
  {
    id: 'community',
    label: 'Community Forum',
    description: 'Share progress and tips with other families learning Mandarin.',
  },
];
