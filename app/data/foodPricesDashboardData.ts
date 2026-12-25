export type FoodCommodity =
  | 'Average'
  | 'Beef'
  | 'Chicken'
  | 'Cooking oil'
  | 'Eggs'
  | 'Garlic'
  | 'Rice'
  | 'Shallots'
  | 'Sugar';

export interface ProvincePremiumRow {
  province: string;
  Average: number;
  Beef: number;
  Chicken: number;
  'Cooking oil': number;
  Eggs: number;
  Garlic: number;
  Rice: number;
  Shallots: number;
  Sugar: number;
}

export interface RamadanEffectRow {
  commodity: string;
  ramadanMedian: number;
  otherMedian: number;
  yearsWithRise: number;
  y2024: number;
  y2025: number;
  y2026: number;
}

export const FOOD_QUALITY_SUMMARY = {
  "rawRows": 347002,
  "cleanRows": 140891,
  "markets": 221,
  "provinces": 34,
  "gatesPassed": 8,
  "totalGates": 8,
  "flaggedExceptions": 16
};

export const PROVINCE_PREMIUMS: ProvincePremiumRow[] = [
  {
    "province": "Maluku Utara",
    "Average": 23.7,
    "Beef": 1.9,
    "Chicken": 14.9,
    "Cooking oil": 9.1,
    "Eggs": 39.8,
    "Garlic": 48.0,
    "Rice": 13.3,
    "Shallots": 52.9,
    "Sugar": 9.6
  },
  {
    "province": "Papua",
    "Average": 23.2,
    "Beef": 0.3,
    "Chicken": 25.4,
    "Cooking oil": 16.4,
    "Eggs": 23.6,
    "Garlic": 38.6,
    "Rice": 17.2,
    "Shallots": 57.3,
    "Sugar": 6.5
  },
  {
    "province": "Papua Barat",
    "Average": 18.4,
    "Beef": 4.0,
    "Chicken": 25.8,
    "Cooking oil": 12.7,
    "Eggs": 20.4,
    "Garlic": 29.4,
    "Rice": 12.9,
    "Shallots": 37.6,
    "Sugar": 4.2
  },
  {
    "province": "Maluku",
    "Average": 11.0,
    "Beef": -5.6,
    "Chicken": 22.2,
    "Cooking oil": 6.8,
    "Eggs": 20.7,
    "Garlic": 10.8,
    "Rice": 13.8,
    "Shallots": 15.9,
    "Sugar": 3.6
  },
  {
    "province": "Kalimantan Utara",
    "Average": 8.5,
    "Beef": 11.0,
    "Chicken": 18.9,
    "Cooking oil": 0.1,
    "Eggs": 4.5,
    "Garlic": 5.9,
    "Rice": 9.4,
    "Shallots": 13.6,
    "Sugar": 4.7
  },
  {
    "province": "Gorontalo",
    "Average": 7.0,
    "Beef": -1.7,
    "Chicken": -11.3,
    "Cooking oil": 26.6,
    "Eggs": 20.2,
    "Garlic": 8.2,
    "Rice": -1.5,
    "Shallots": 8.6,
    "Sugar": 7.0
  },
  {
    "province": "Kalimantan Tengah",
    "Average": 5.4,
    "Beef": 8.7,
    "Chicken": -3.4,
    "Cooking oil": 8.0,
    "Eggs": 6.8,
    "Garlic": -0.5,
    "Rice": 19.3,
    "Shallots": 2.1,
    "Sugar": 2.5
  },
  {
    "province": "Sulawesi Tenggara",
    "Average": 4.5,
    "Beef": -4.5,
    "Chicken": -8.4,
    "Cooking oil": 11.7,
    "Eggs": 3.5,
    "Garlic": 19.3,
    "Rice": -0.3,
    "Shallots": 13.5,
    "Sugar": 1.5
  },
  {
    "province": "Kalimantan Timur",
    "Average": 4.3,
    "Beef": 12.5,
    "Chicken": 0.3,
    "Cooking oil": 2.3,
    "Eggs": 2.7,
    "Garlic": 2.2,
    "Rice": 7.5,
    "Shallots": 5.6,
    "Sugar": 1.6
  },
  {
    "province": "Sulawesi Utara",
    "Average": 3.6,
    "Beef": 1.5,
    "Chicken": 5.3,
    "Cooking oil": -3.6,
    "Eggs": 6.3,
    "Garlic": 6.4,
    "Rice": -0.6,
    "Shallots": 11.0,
    "Sugar": 2.6
  },
  {
    "province": "Sumatera Barat",
    "Average": 3.6,
    "Beef": 4.6,
    "Chicken": 32.8,
    "Cooking oil": -0.2,
    "Eggs": -1.5,
    "Garlic": -11.3,
    "Rice": 19.4,
    "Shallots": -14.0,
    "Sugar": -1.2
  },
  {
    "province": "Kalimantan Selatan",
    "Average": 3.2,
    "Beef": 12.5,
    "Chicken": 8.3,
    "Cooking oil": 2.1,
    "Eggs": -1.4,
    "Garlic": -6.3,
    "Rice": 16.9,
    "Shallots": -5.7,
    "Sugar": -0.8
  },
  {
    "province": "Kalimantan Barat",
    "Average": 2.8,
    "Beef": 8.4,
    "Chicken": -10.8,
    "Cooking oil": 2.6,
    "Eggs": 10.9,
    "Garlic": -6.9,
    "Rice": 11.7,
    "Shallots": 4.4,
    "Sugar": 2.1
  },
  {
    "province": "DKI Jakarta",
    "Average": 2.6,
    "Beef": 0.6,
    "Chicken": 2.4,
    "Cooking oil": -1.8,
    "Eggs": -6.4,
    "Garlic": 14.3,
    "Rice": 1.4,
    "Shallots": 8.3,
    "Sugar": 1.8
  },
  {
    "province": "Kepulauan Bangka Belitung",
    "Average": 2.1,
    "Beef": -0.8,
    "Chicken": 6.8,
    "Cooking oil": -7.9,
    "Eggs": 13.5,
    "Garlic": -4.0,
    "Rice": 1.3,
    "Shallots": 12.4,
    "Sugar": -4.0
  },
  {
    "province": "Nusa Tenggara Timur",
    "Average": 2.1,
    "Beef": -18.7,
    "Chicken": 25.6,
    "Cooking oil": 4.2,
    "Eggs": 10.3,
    "Garlic": 11.2,
    "Rice": -9.8,
    "Shallots": -9.5,
    "Sugar": 3.5
  },
  {
    "province": "Sulawesi Tengah",
    "Average": 2.0,
    "Beef": -5.3,
    "Chicken": -10.1,
    "Cooking oil": 3.2,
    "Eggs": 6.8,
    "Garlic": 9.7,
    "Rice": -1.7,
    "Shallots": 11.2,
    "Sugar": 2.2
  },
  {
    "province": "Bengkulu",
    "Average": 1.0,
    "Beef": 1.9,
    "Chicken": 4.0,
    "Cooking oil": -1.7,
    "Eggs": -2.6,
    "Garlic": 3.6,
    "Rice": 0.0,
    "Shallots": 4.7,
    "Sugar": -1.6
  },
  {
    "province": "Aceh",
    "Average": -0.7,
    "Beef": 11.3,
    "Chicken": -4.7,
    "Cooking oil": 0.8,
    "Eggs": 3.6,
    "Garlic": -4.6,
    "Rice": -1.7,
    "Shallots": -12.4,
    "Sugar": 2.5
  },
  {
    "province": "Daerah Istimewa Yogyakarta",
    "Average": -1.6,
    "Beef": 5.1,
    "Chicken": -5.5,
    "Cooking oil": -1.6,
    "Eggs": -11.2,
    "Garlic": 7.7,
    "Rice": -4.9,
    "Shallots": 2.0,
    "Sugar": -4.1
  },
  {
    "province": "Banten",
    "Average": -1.6,
    "Beef": 2.3,
    "Chicken": 3.3,
    "Cooking oil": -14.1,
    "Eggs": -6.4,
    "Garlic": -0.1,
    "Rice": -1.1,
    "Shallots": 3.6,
    "Sugar": -0.4
  },
  {
    "province": "Jawa Barat",
    "Average": -2.1,
    "Beef": 4.5,
    "Chicken": -0.9,
    "Cooking oil": -3.3,
    "Eggs": -8.4,
    "Garlic": -0.6,
    "Rice": -2.5,
    "Shallots": -3.0,
    "Sugar": -2.3
  },
  {
    "province": "Jambi",
    "Average": -4.1,
    "Beef": 2.0,
    "Chicken": -0.9,
    "Cooking oil": 1.3,
    "Eggs": -10.8,
    "Garlic": -13.6,
    "Rice": 5.6,
    "Shallots": -16.1,
    "Sugar": -0.3
  },
  {
    "province": "Sumatera Utara",
    "Average": -4.3,
    "Beef": -1.5,
    "Chicken": 0.2,
    "Cooking oil": -4.3,
    "Eggs": -0.8,
    "Garlic": -10.3,
    "Rice": -3.9,
    "Shallots": -13.4,
    "Sugar": -0.5
  },
  {
    "province": "Riau",
    "Average": -4.3,
    "Beef": 0.0,
    "Chicken": -16.7,
    "Cooking oil": -4.5,
    "Eggs": 1.3,
    "Garlic": -9.8,
    "Rice": 8.4,
    "Shallots": -12.9,
    "Sugar": -0.4
  },
  {
    "province": "Nusa Tenggara Barat",
    "Average": -4.5,
    "Beef": -5.5,
    "Chicken": 0.6,
    "Cooking oil": 3.2,
    "Eggs": -1.1,
    "Garlic": -7.2,
    "Rice": -11.4,
    "Shallots": -15.2,
    "Sugar": 0.2
  },
  {
    "province": "Sumatera Selatan",
    "Average": -5.1,
    "Beef": 1.6,
    "Chicken": -7.0,
    "Cooking oil": -9.3,
    "Eggs": -9.2,
    "Garlic": -4.6,
    "Rice": 1.2,
    "Shallots": -10.7,
    "Sugar": -3.0
  },
  {
    "province": "Sulawesi Barat",
    "Average": -5.3,
    "Beef": -7.4,
    "Chicken": -21.5,
    "Cooking oil": 5.0,
    "Eggs": -12.0,
    "Garlic": 2.8,
    "Rice": -8.5,
    "Shallots": 1.4,
    "Sugar": -1.9
  },
  {
    "province": "Jawa Tengah",
    "Average": -6.4,
    "Beef": -4.6,
    "Chicken": -4.6,
    "Cooking oil": -4.4,
    "Eggs": -13.3,
    "Garlic": -7.9,
    "Rice": -0.7,
    "Shallots": -9.3,
    "Sugar": -6.4
  },
  {
    "province": "Bali",
    "Average": -6.6,
    "Beef": -3.9,
    "Chicken": 6.8,
    "Cooking oil": -1.8,
    "Eggs": -4.2,
    "Garlic": -17.5,
    "Rice": -4.9,
    "Shallots": -22.8,
    "Sugar": -4.6
  },
  {
    "province": "Lampung",
    "Average": -6.8,
    "Beef": -5.5,
    "Chicken": -9.9,
    "Cooking oil": -5.1,
    "Eggs": -9.2,
    "Garlic": -9.5,
    "Rice": -2.1,
    "Shallots": -10.8,
    "Sugar": -2.4
  },
  {
    "province": "Sulawesi Selatan",
    "Average": -8.2,
    "Beef": -11.3,
    "Chicken": -23.7,
    "Cooking oil": -3.1,
    "Eggs": -10.9,
    "Garlic": -1.8,
    "Rice": -5.7,
    "Shallots": -6.5,
    "Sugar": -2.3
  },
  {
    "province": "Kepulauan Riau",
    "Average": -9.1,
    "Beef": -13.5,
    "Chicken": 6.9,
    "Cooking oil": -11.0,
    "Eggs": 0.1,
    "Garlic": -25.2,
    "Rice": -1.8,
    "Shallots": -14.3,
    "Sugar": -14.2
  },
  {
    "province": "Jawa Timur",
    "Average": -10.2,
    "Beef": -7.6,
    "Chicken": -7.4,
    "Cooking oil": -6.0,
    "Eggs": -13.4,
    "Garlic": -23.0,
    "Rice": -4.3,
    "Shallots": -11.2,
    "Sugar": -8.8
  }
];

export const RAMADAN_EFFECTS: RamadanEffectRow[] = [
  {
    "commodity": "Chicken",
    "ramadanMedian": 5.3,
    "otherMedian": 0.0,
    "yearsWithRise": 6,
    "y2024": 13.5,
    "y2025": -2.8,
    "y2026": 5.3
  },
  {
    "commodity": "Sugar",
    "ramadanMedian": 2.4,
    "otherMedian": 0.0,
    "yearsWithRise": 5,
    "y2024": 3.6,
    "y2025": 2.9,
    "y2026": 1.4
  },
  {
    "commodity": "Garlic",
    "ramadanMedian": 2.1,
    "otherMedian": 0.0,
    "yearsWithRise": 5,
    "y2024": 2.1,
    "y2025": 2.0,
    "y2026": 0.0
  },
  {
    "commodity": "Cooking oil",
    "ramadanMedian": 1.9,
    "otherMedian": 0.0,
    "yearsWithRise": 4,
    "y2024": 4.3,
    "y2025": 2.1,
    "y2026": 0.0
  },
  {
    "commodity": "Eggs",
    "ramadanMedian": 0.2,
    "otherMedian": 0.0,
    "yearsWithRise": 4,
    "y2024": 11.3,
    "y2025": -3.2,
    "y2026": 0.0
  },
  {
    "commodity": "Beef",
    "ramadanMedian": 0.0,
    "otherMedian": 0.0,
    "yearsWithRise": 3,
    "y2024": 0.0,
    "y2025": 0.0,
    "y2026": 0.0
  },
  {
    "commodity": "Rice",
    "ramadanMedian": 0.0,
    "otherMedian": 0.0,
    "yearsWithRise": 2,
    "y2024": 6.5,
    "y2025": 0.0,
    "y2026": 0.0
  },
  {
    "commodity": "Shallots",
    "ramadanMedian": -5.9,
    "otherMedian": 2.9,
    "yearsWithRise": 3,
    "y2024": -13.3,
    "y2025": -5.9,
    "y2026": -12.5
  }
];