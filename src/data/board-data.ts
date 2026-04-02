export type SquareType = 'start' | 'finish' | 'neutral' | 'reward' | 'penalty';

export interface BoardSquare {
  id: number;
  type: SquareType;
  message?: string;
  points?: number;
  move?: number;
  icon?: string;
}

export const FUN_FACTS = [
  "Recycling one aluminium can saves enough energy to run a TV for 3 hours!",
  "The average person generates 4.4 lbs of trash per day — most of it is recyclable!",
  "Composting food waste reduces methane emissions from landfills by up to 50%!",
  "Only 9% of all plastic ever produced has been recycled!",
  "A glass bottle takes up to 1 million years to decompose in a landfill!",
  "Trees absorb 48 lbs of CO2 per year — planting one makes a huge difference!",
  "Fast fashion produces 10% of all global carbon emissions!",
  "E-waste makes up just 2% of landfill but 70% of toxic waste!"
];

export const BOARD_SQUARES: Record<number, BoardSquare> = {
  1: { id: 1, type: 'start', icon: '🌱' },
  5: { id: 5, type: 'reward', message: "You set up a compost bin!", points: 15, move: 3, icon: '♻️' },
  9: { id: 9, type: 'reward', message: "You recycled your glass bottles!", points: 10, move: 2, icon: '🍾' },
  12: { id: 12, type: 'reward', message: "You carried a reusable bag!", points: 10, move: 2, icon: '🛍️' },
  16: { id: 16, type: 'reward', message: "You sorted plastic correctly!", points: 15, move: 3, icon: '🔄' },
  20: { id: 20, type: 'reward', message: "You planted a tree!", points: 20, move: 4, icon: '🌳' },
  24: { id: 24, type: 'reward', message: "You refused single-use plastic!", points: 15, move: 3, icon: '🚫' },
  28: { id: 28, type: 'reward', message: "You fixed a leaky tap to save water!", points: 10, move: 2, icon: '💧' },
  32: { id: 32, type: 'reward', message: "You donated old clothes instead of binning!", points: 10, move: 2, icon: '👕' },
  36: { id: 36, type: 'reward', message: "You composted food scraps!", points: 15, move: 3, icon: '🍂' },
  40: { id: 40, type: 'reward', message: "You cycled to work instead of driving!", points: 20, move: 4, icon: '🚴' },
  44: { id: 44, type: 'reward', message: "You used a reusable coffee cup!", points: 10, move: 2, icon: '☕' },
  48: { id: 48, type: 'reward', message: "You set up a rain water harvesting system!", points: 20, move: 4, icon: '🌧️' },
  52: { id: 52, type: 'reward', message: "You organized a community clean-up!", points: 25, move: 5, icon: '🤝' },
  56: { id: 56, type: 'reward', message: "You switched to solar energy!", points: 25, move: 5, icon: '☀️' },
  58: { id: 58, type: 'reward', message: "You convinced your school to go zero-waste!", points: 30, move: 2, icon: '🏫' },
  
  3: { id: 3, type: 'penalty', message: "You littered in the park!", points: -15, move: -3, icon: '🗑️' },
  7: { id: 7, type: 'penalty', message: "You left the tap running!", points: -10, move: -2, icon: '💧' },
  11: { id: 11, type: 'penalty', message: "You threw e-waste in general bin!", points: -15, move: -3, icon: '📱' },
  15: { id: 15, type: 'penalty', message: "You burned plastic waste!", points: -20, move: -4, icon: '🔥' },
  19: { id: 19, type: 'penalty', message: "You used a single-use plastic bag!", points: -10, move: -2, icon: '👜' },
  23: { id: 23, type: 'penalty', message: "You poured oil down the drain!", points: -15, move: -3, icon: '🛢️' },
  27: { id: 27, type: 'penalty', message: "You left food waste in landfill!", points: -10, move: -2, icon: '🍎' },
  31: { id: 31, type: 'penalty', message: "You threw batteries in the bin!", points: -15, move: -3, icon: '🔋' },
  35: { id: 35, type: 'penalty', message: "You wasted water in a drought!", points: -20, move: -4, icon: '🌵' },
  39: { id: 39, type: 'penalty', message: "You left engine oil in the garden!", points: -15, move: -3, icon: '⚙️' },
  43: { id: 43, type: 'penalty', message: "You bought fast fashion and threw it away!", points: -10, move: -2, icon: '👗' },
  47: { id: 47, type: 'penalty', message: "You bought new when you could have repaired!", points: -10, move: -2, icon: '🔧' },
  51: { id: 51, type: 'penalty', message: "You used aerosol spray excessively!", points: -15, move: -3, icon: '💨' },
  55: { id: 55, type: 'penalty', message: "You left litter on the beach!", points: -20, move: -4, icon: '🏖️' },
  59: { id: 59, type: 'penalty', message: "You contaminated a recycling bin!", points: -25, move: -5, icon: '♻️' },
  
  60: { id: 60, type: 'finish', icon: '🏆' }
};

// Fill in the rest with neutral
for (let i = 2; i < 60; i++) {
  if (!BOARD_SQUARES[i]) {
    BOARD_SQUARES[i] = { id: i, type: 'neutral' };
  }
}

export function getSquareConfig(id: number): BoardSquare {
  return BOARD_SQUARES[id] || { id, type: 'neutral' };
}
