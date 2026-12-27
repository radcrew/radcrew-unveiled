/**
 * Content that is not real yet carries a `sample` note saying what has to replace it. Pages show
 * those items with the Sample pill, and `docs/sample-content.md` lists every one; a test keeps the
 * list and the content in step. Real content leaves the note out.
 */
export type Sample = {
  /** What is missing, in a sentence: why this is sample content and what replaces it. */
  sample?: string;
};

/** Marks every item in a list as sample content with the same note. */
export const asSample = <T extends object>(note: string, items: T[]): (T & Sample)[] =>
  items.map((item) => ({ ...item, sample: note }));
