export interface StateMetric {
  state: string;
  orders: number;
  lateOrders: number;
  lateRate: number;
  reviewScore: number;
  lowRatingShare: number;
  medianDelay: number;
  excessLate: number;
  qualified: boolean;
}

export interface CategoryMetric {
  category: string;
  orders: number;
  lateOrders: number;
  lateRate: number;
  reviewScore: number;
  lowRatingShare: number;
}

export interface MonthMetric {
  month: string;
  orders: number;
  lateOrders: number;
  lateRate: number;
  reviewScore: number;
}

export const OLIST_STATES: StateMetric[] = [
  {
    "state": "RJ",
    "orders": 12350,
    "lateOrders": 1495,
    "lateRate": 12.11,
    "reviewScore": 3.97,
    "lowRatingShare": 18.29,
    "medianDelay": 9.0,
    "excessLate": 658.5,
    "qualified": true
  },
  {
    "state": "BA",
    "orders": 3256,
    "lateOrders": 396,
    "lateRate": 12.16,
    "reviewScore": 3.93,
    "lowRatingShare": 17.03,
    "medianDelay": 7.0,
    "excessLate": 175.5,
    "qualified": true
  },
  {
    "state": "CE",
    "orders": 1279,
    "lateOrders": 176,
    "lateRate": 13.76,
    "reviewScore": 3.94,
    "lowRatingShare": 17.12,
    "medianDelay": 10.0,
    "excessLate": 89.4,
    "qualified": true
  },
  {
    "state": "ES",
    "orders": 1995,
    "lateOrders": 214,
    "lateRate": 10.73,
    "reviewScore": 4.08,
    "lowRatingShare": 13.76,
    "medianDelay": 6.0,
    "excessLate": 78.9,
    "qualified": true
  },
  {
    "state": "MA",
    "orders": 717,
    "lateOrders": 125,
    "lateRate": 17.43,
    "reviewScore": 3.83,
    "lowRatingShare": 19.94,
    "medianDelay": 8.0,
    "excessLate": 76.4,
    "qualified": true
  },
  {
    "state": "SC",
    "orders": 3546,
    "lateOrders": 291,
    "lateRate": 8.21,
    "reviewScore": 4.13,
    "lowRatingShare": 13.02,
    "medianDelay": 6.0,
    "excessLate": 50.8,
    "qualified": true
  },
  {
    "state": "PE",
    "orders": 1593,
    "lateOrders": 153,
    "lateRate": 9.6,
    "reviewScore": 4.08,
    "lowRatingShare": 14.82,
    "medianDelay": 9.0,
    "excessLate": 45.1,
    "qualified": true
  },
  {
    "state": "PA",
    "orders": 946,
    "lateOrders": 106,
    "lateRate": 11.21,
    "reviewScore": 3.91,
    "lowRatingShare": 17.9,
    "medianDelay": 9.0,
    "excessLate": 41.9,
    "qualified": true
  },
  {
    "state": "MS",
    "orders": 701,
    "lateOrders": 68,
    "lateRate": 9.7,
    "reviewScore": 4.16,
    "lowRatingShare": 13.3,
    "medianDelay": 6.5,
    "excessLate": 20.5,
    "qualified": true
  },
  {
    "state": "PB",
    "orders": 517,
    "lateOrders": 54,
    "lateRate": 10.44,
    "reviewScore": 4.08,
    "lowRatingShare": 14.84,
    "medianDelay": 7.0,
    "excessLate": 19.0,
    "qualified": true
  },
  {
    "state": "GO",
    "orders": 1957,
    "lateOrders": 128,
    "lateRate": 6.54,
    "reviewScore": 4.1,
    "lowRatingShare": 13.1,
    "medianDelay": 7.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "RS",
    "orders": 5344,
    "lateOrders": 325,
    "lateRate": 6.08,
    "reviewScore": 4.19,
    "lowRatingShare": 11.89,
    "medianDelay": 7.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "MT",
    "orders": 886,
    "lateOrders": 53,
    "lateRate": 5.98,
    "reviewScore": 4.15,
    "lowRatingShare": 12.74,
    "medianDelay": 8.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "DF",
    "orders": 2080,
    "lateOrders": 118,
    "lateRate": 5.67,
    "reviewScore": 4.13,
    "lowRatingShare": 13.04,
    "medianDelay": 5.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "MG",
    "orders": 11354,
    "lateOrders": 519,
    "lateRate": 4.57,
    "reviewScore": 4.19,
    "lowRatingShare": 11.71,
    "medianDelay": 5.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "SP",
    "orders": 40494,
    "lateOrders": 1820,
    "lateRate": 4.49,
    "reviewScore": 4.25,
    "lowRatingShare": 10.64,
    "medianDelay": 5.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "PR",
    "orders": 4923,
    "lateOrders": 199,
    "lateRate": 4.04,
    "reviewScore": 4.24,
    "lowRatingShare": 10.84,
    "medianDelay": 5.0,
    "excessLate": 0.0,
    "qualified": true
  },
  {
    "state": "AL",
    "orders": 397,
    "lateOrders": 85,
    "lateRate": 21.41,
    "reviewScore": 3.85,
    "lowRatingShare": 21.07,
    "medianDelay": 7.0,
    "excessLate": 58.1,
    "qualified": false
  },
  {
    "state": "PI",
    "orders": 476,
    "lateOrders": 66,
    "lateRate": 13.87,
    "reviewScore": 3.99,
    "lowRatingShare": 16.14,
    "medianDelay": 6.0,
    "excessLate": 33.8,
    "qualified": false
  },
  {
    "state": "SE",
    "orders": 335,
    "lateOrders": 51,
    "lateRate": 15.22,
    "reviewScore": 3.91,
    "lowRatingShare": 18.86,
    "medianDelay": 9.0,
    "excessLate": 28.3,
    "qualified": false
  },
  {
    "state": "RN",
    "orders": 474,
    "lateOrders": 44,
    "lateRate": 9.28,
    "reviewScore": 4.15,
    "lowRatingShare": 12.95,
    "medianDelay": 8.0,
    "excessLate": 11.9,
    "qualified": false
  },
  {
    "state": "TO",
    "orders": 274,
    "lateOrders": 27,
    "lateRate": 9.85,
    "reviewScore": 4.15,
    "lowRatingShare": 12.09,
    "medianDelay": 6.0,
    "excessLate": 8.4,
    "qualified": false
  },
  {
    "state": "RR",
    "orders": 41,
    "lateOrders": 5,
    "lateRate": 12.2,
    "reviewScore": 3.9,
    "lowRatingShare": 14.63,
    "medianDelay": 10.0,
    "excessLate": 2.2,
    "qualified": false
  },
  {
    "state": "AC",
    "orders": 80,
    "lateOrders": 3,
    "lateRate": 3.75,
    "reviewScore": 4.09,
    "lowRatingShare": 15.0,
    "medianDelay": 24.0,
    "excessLate": 0.0,
    "qualified": false
  },
  {
    "state": "AP",
    "orders": 67,
    "lateOrders": 2,
    "lateRate": 2.99,
    "reviewScore": 4.24,
    "lowRatingShare": 6.06,
    "medianDelay": 72.5,
    "excessLate": 0.0,
    "qualified": false
  },
  {
    "state": "RO",
    "orders": 243,
    "lateOrders": 7,
    "lateRate": 2.88,
    "reviewScore": 4.17,
    "lowRatingShare": 11.98,
    "medianDelay": 5.0,
    "excessLate": 0.0,
    "qualified": false
  },
  {
    "state": "AM",
    "orders": 145,
    "lateOrders": 4,
    "lateRate": 2.76,
    "reviewScore": 4.24,
    "lowRatingShare": 13.19,
    "medianDelay": 8.0,
    "excessLate": 0.0,
    "qualified": false
  }
];

export const OLIST_CATEGORIES: CategoryMetric[] = [
  {
    "category": "bed_bath_table",
    "orders": 9272,
    "lateOrders": 689,
    "lateRate": 7.43,
    "reviewScore": 4.0,
    "lowRatingShare": 15.9
  },
  {
    "category": "health_beauty",
    "orders": 8647,
    "lateOrders": 649,
    "lateRate": 7.51,
    "reviewScore": 4.23,
    "lowRatingShare": 11.42
  },
  {
    "category": "sports_leisure",
    "orders": 7529,
    "lateOrders": 495,
    "lateRate": 6.57,
    "reviewScore": 4.23,
    "lowRatingShare": 11.37
  },
  {
    "category": "computers_accessories",
    "orders": 6529,
    "lateOrders": 417,
    "lateRate": 6.39,
    "reviewScore": 4.08,
    "lowRatingShare": 14.48
  },
  {
    "category": "furniture_decor",
    "orders": 6307,
    "lateOrders": 449,
    "lateRate": 7.12,
    "reviewScore": 4.06,
    "lowRatingShare": 15.3
  },
  {
    "category": "housewares",
    "orders": 5743,
    "lateOrders": 308,
    "lateRate": 5.36,
    "reviewScore": 4.19,
    "lowRatingShare": 11.75
  },
  {
    "category": "watches_gifts",
    "orders": 5493,
    "lateOrders": 406,
    "lateRate": 7.39,
    "reviewScore": 4.12,
    "lowRatingShare": 13.68
  },
  {
    "category": "telephony",
    "orders": 4093,
    "lateOrders": 291,
    "lateRate": 7.11,
    "reviewScore": 4.05,
    "lowRatingShare": 14.13
  },
  {
    "category": "auto",
    "orders": 3809,
    "lateOrders": 278,
    "lateRate": 7.3,
    "reviewScore": 4.15,
    "lowRatingShare": 12.95
  },
  {
    "category": "toys",
    "orders": 3803,
    "lateOrders": 243,
    "lateRate": 6.39,
    "reviewScore": 4.24,
    "lowRatingShare": 11.37
  },
  {
    "category": "cool_stuff",
    "orders": 3559,
    "lateOrders": 210,
    "lateRate": 5.9,
    "reviewScore": 4.22,
    "lowRatingShare": 11.27
  },
  {
    "category": "garden_tools",
    "orders": 3448,
    "lateOrders": 225,
    "lateRate": 6.53,
    "reviewScore": 4.18,
    "lowRatingShare": 12.22
  },
  {
    "category": "perfumery",
    "orders": 3086,
    "lateOrders": 202,
    "lateRate": 6.55,
    "reviewScore": 4.26,
    "lowRatingShare": 11.8
  },
  {
    "category": "baby",
    "orders": 2809,
    "lateOrders": 226,
    "lateRate": 8.05,
    "reviewScore": 4.1,
    "lowRatingShare": 14.28
  },
  {
    "category": "electronics",
    "orders": 2517,
    "lateOrders": 192,
    "lateRate": 7.63,
    "reviewScore": 4.12,
    "lowRatingShare": 13.21
  },
  {
    "category": "stationery",
    "orders": 2264,
    "lateOrders": 148,
    "lateRate": 6.54,
    "reviewScore": 4.29,
    "lowRatingShare": 10.04
  }
];

export const OLIST_MONTHS: MonthMetric[] = [
  {
    "month": "2017-01",
    "orders": 750,
    "lateOrders": 22,
    "lateRate": 2.93,
    "reviewScore": 4.06
  },
  {
    "month": "2017-02",
    "orders": 1653,
    "lateOrders": 49,
    "lateRate": 2.96,
    "reviewScore": 4.02
  },
  {
    "month": "2017-03",
    "orders": 2546,
    "lateOrders": 116,
    "lateRate": 4.56,
    "reviewScore": 4.07
  },
  {
    "month": "2017-04",
    "orders": 2303,
    "lateOrders": 151,
    "lateRate": 6.56,
    "reviewScore": 4.05
  },
  {
    "month": "2017-05",
    "orders": 3545,
    "lateOrders": 106,
    "lateRate": 2.99,
    "reviewScore": 4.14
  },
  {
    "month": "2017-06",
    "orders": 3135,
    "lateOrders": 95,
    "lateRate": 3.03,
    "reviewScore": 4.15
  },
  {
    "month": "2017-07",
    "orders": 3872,
    "lateOrders": 108,
    "lateRate": 2.79,
    "reviewScore": 4.18
  },
  {
    "month": "2017-08",
    "orders": 4193,
    "lateOrders": 122,
    "lateRate": 2.91,
    "reviewScore": 4.24
  },
  {
    "month": "2017-09",
    "orders": 4150,
    "lateOrders": 182,
    "lateRate": 4.39,
    "reviewScore": 4.19
  },
  {
    "month": "2017-10",
    "orders": 4478,
    "lateOrders": 187,
    "lateRate": 4.18,
    "reviewScore": 4.12
  },
  {
    "month": "2017-11",
    "orders": 7288,
    "lateOrders": 904,
    "lateRate": 12.4,
    "reviewScore": 3.91
  },
  {
    "month": "2017-12",
    "orders": 5513,
    "lateOrders": 411,
    "lateRate": 7.46,
    "reviewScore": 4.02
  },
  {
    "month": "2018-01",
    "orders": 7069,
    "lateOrders": 403,
    "lateRate": 5.7,
    "reviewScore": 4.04
  },
  {
    "month": "2018-02",
    "orders": 6555,
    "lateOrders": 926,
    "lateRate": 14.13,
    "reviewScore": 3.83
  },
  {
    "month": "2018-03",
    "orders": 7003,
    "lateOrders": 1328,
    "lateRate": 18.96,
    "reviewScore": 3.75
  },
  {
    "month": "2018-04",
    "orders": 6798,
    "lateOrders": 306,
    "lateRate": 4.5,
    "reviewScore": 4.16
  },
  {
    "month": "2018-05",
    "orders": 6749,
    "lateOrders": 443,
    "lateRate": 6.56,
    "reviewScore": 4.19
  },
  {
    "month": "2018-06",
    "orders": 6096,
    "lateOrders": 71,
    "lateRate": 1.16,
    "reviewScore": 4.28
  },
  {
    "month": "2018-07",
    "orders": 6156,
    "lateOrders": 208,
    "lateRate": 3.38,
    "reviewScore": 4.26
  },
  {
    "month": "2018-08",
    "orders": 6351,
    "lateOrders": 393,
    "lateRate": 6.19,
    "reviewScore": 4.26
  }
];
