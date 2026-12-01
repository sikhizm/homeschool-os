export const nurseryLibraryHref = '/library/nursery';

type NurseryResource = {
  id: string;
  title: string;
  description: string;
  pages: number;
};

type NurseryCategory = {
  id: string;
  title: string;
  resources: readonly NurseryResource[];
};

export const nurseryCollections: readonly NurseryCategory[] = [
  {
    id: 'tracing',
    title: 'Printable tracing',
    resources: [
      { id: 'first-strokes-and-shapes', title: 'First Strokes and Shapes', description: 'Straight lines, curves, zigzags and simple shapes.', pages: 3 },
      { id: 'big-letters-a-to-f', title: 'Big Letters A to F', description: 'Trace six uppercase letters and say a word for each.', pages: 3 },
      { id: 'count-and-trace-1-to-5', title: 'Count and Trace 1 to 5', description: 'Count the dots and trace each number.', pages: 2 },
    ],
  },
  {
    id: 'stories',
    title: 'Picture storybooks',
    resources: [
      { id: 'the-red-umbrella', title: 'The Red Umbrella', description: 'Two little ducks share an umbrella on a rainy day.', pages: 5 },
      { id: 'a-seed-for-mira', title: 'A Seed for Mira', description: 'A tiny seed grows, one surprise at a time.', pages: 5 },
    ],
  },
  {
    id: 'rhymes',
    title: 'Poems and action rhymes',
    resources: [
      { id: 'little-action-rhymes', title: 'Little Action Rhymes', description: 'Four illustrated poems to read aloud and act out together.', pages: 5 },
    ],
  },
];

export function isNurseryStage(stage: string) {
  return /\bnursery\b/i.test(stage);
}

export function nurseryPdfUrl(resourceId: string) {
  return `/nursery/${resourceId}.pdf`;
}
