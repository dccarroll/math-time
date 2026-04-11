export const TABLE_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export const QUESTIONS_PER_TABLE = 12;

export const TABLE_UNLOCK_COSTS: Record<number, number> = {
  1: 0,     // free
  2: 0,     // free
  3: 50,
  4: 75,
  5: 75,
  6: 100,
  7: 125,
  8: 150,
  9: 175,
  10: 100,  // cheaper — it's easier
  11: 200,
  12: 225,
};

export const TABLE_LABELS: Record<number, string> = {
  1: '1× Table',
  2: '2× Table',
  3: '3× Table',
  4: '4× Table',
  5: '5× Table',
  6: '6× Table',
  7: '7× Table',
  8: '8× Table',
  9: '9× Table',
  10: '10× Table',
  11: '11× Table',
  12: '12× Table',
};
