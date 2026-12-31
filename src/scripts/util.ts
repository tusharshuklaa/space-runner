export const $ = (selector: string): NodeListOf<HTMLElement> | HTMLElement => {
  const el = document.querySelectorAll(selector)! as NodeListOf<HTMLElement>;
  if (!el) throw new Error(`Element with selector '${selector}' is not found`);
  return el.length === 1 ? el[0] : el;
};

export const getReadableDate = (timestamp: number): string => {
  const dt = new Date(timestamp);
  return Number.isNaN(dt.getTime()) ? "A few days ago!" : dt.toLocaleDateString();
};

export const getSortedScore = (scores: ITopScore[]): ITopScore[] => {
  return scores.sort((a, b) => {
    const valA = Object.values(a)[0];
    const valB = Object.values(b)[0];
    return valB - valA;
  });
};
