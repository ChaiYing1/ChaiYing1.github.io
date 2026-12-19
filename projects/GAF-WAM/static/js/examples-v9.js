// Figures 4 and 6, Tables 12 and 13. Simulation successes and intervention tests use separate media.
const experiments = {
 "features": [
  {
   "sim": "libero",
   "title": "LIBERO-10 · Task 03",
   "baseline": [
    "l-10-03-stage1.png",
    "l-10-03-baseline-epoch1.png",
    "l-10-03-baseline-epoch3.png",
    "l-10-03-baseline-epoch6.png"
   ],
   "rgb": "l-10-03-rgb.png",
   "ours": [
    "l-10-03-stage1.png",
    "l-10-03-ours-epoch1.png",
    "l-10-03-ours-epoch3.png",
    "l-10-03-ours-epoch6.png"
   ],
   "teacher": "l-10-03-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-10 · Task 09",
   "baseline": [
    "l-10-09-stage1.png",
    "l-10-09-baseline-epoch1.png",
    "l-10-09-baseline-epoch3.png",
    "l-10-09-baseline-epoch6.png"
   ],
   "rgb": "l-10-09-rgb.png",
   "ours": [
    "l-10-09-stage1.png",
    "l-10-09-ours-epoch1.png",
    "l-10-09-ours-epoch3.png",
    "l-10-09-ours-epoch6.png"
   ],
   "teacher": "l-10-09-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-10 · Task 01",
   "baseline": [
    "l-10-01-stage1.jpg",
    "l-10-01-baseline-epoch1.jpg",
    "l-10-01-baseline-epoch3.jpg",
    "l-10-01-baseline-epoch6.jpg"
   ],
   "rgb": "l-10-01-rgb.jpg",
   "ours": [
    "l-10-01-stage1.jpg",
    "l-10-01-ours-epoch1.jpg",
    "l-10-01-ours-epoch3.jpg",
    "l-10-01-ours-epoch6.jpg"
   ],
   "teacher": "l-10-01-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-10 · Task 02",
   "baseline": [
    "l-10-02-stage1.jpg",
    "l-10-02-baseline-epoch1.jpg",
    "l-10-02-baseline-epoch3.jpg",
    "l-10-02-baseline-epoch6.jpg"
   ],
   "rgb": "l-10-02-rgb.jpg",
   "ours": [
    "l-10-02-stage1.jpg",
    "l-10-02-ours-epoch1.jpg",
    "l-10-02-ours-epoch3.jpg",
    "l-10-02-ours-epoch6.jpg"
   ],
   "teacher": "l-10-02-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-Goal · Task 00",
   "baseline": [
    "l-goal-00-stage1.jpg",
    "l-goal-00-baseline-epoch1.jpg",
    "l-goal-00-baseline-epoch3.jpg",
    "l-goal-00-baseline-epoch6.jpg"
   ],
   "rgb": "l-goal-00-rgb.jpg",
   "ours": [
    "l-goal-00-stage1.jpg",
    "l-goal-00-ours-epoch1.jpg",
    "l-goal-00-ours-epoch3.jpg",
    "l-goal-00-ours-epoch6.jpg"
   ],
   "teacher": "l-goal-00-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-Object · Task 06",
   "baseline": [
    "l-object-06-stage1.jpg",
    "l-object-06-baseline-epoch1.jpg",
    "l-object-06-baseline-epoch3.jpg",
    "l-object-06-baseline-epoch6.jpg"
   ],
   "rgb": "l-object-06-rgb.jpg",
   "ours": [
    "l-object-06-stage1.jpg",
    "l-object-06-ours-epoch1.jpg",
    "l-object-06-ours-epoch3.jpg",
    "l-object-06-ours-epoch6.jpg"
   ],
   "teacher": "l-object-06-teacher.jpg"
  },
  {
   "sim": "libero",
   "title": "LIBERO-Spatial · Task 08",
   "baseline": [
    "l-spatial-08-stage1.jpg",
    "l-spatial-08-baseline-epoch1.jpg",
    "l-spatial-08-baseline-epoch3.jpg",
    "l-spatial-08-baseline-epoch6.jpg"
   ],
   "rgb": "l-spatial-08-rgb.jpg",
   "ours": [
    "l-spatial-08-stage1.jpg",
    "l-spatial-08-ours-epoch1.jpg",
    "l-spatial-08-ours-epoch3.jpg",
    "l-spatial-08-ours-epoch6.jpg"
   ],
   "teacher": "l-spatial-08-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Place Cans in Plastic Box",
   "condition": "Clean",
   "baseline": [
    "r-cans-stage1.png",
    "r-cans-baseline-epoch1.png",
    "r-cans-baseline-epoch3.png",
    "r-cans-baseline-epoch6.png"
   ],
   "rgb": "r-cans-rgb.png",
   "ours": [
    "r-cans-stage1.png",
    "r-cans-ours-epoch1.png",
    "r-cans-ours-epoch3.png",
    "r-cans-ours-epoch6.png"
   ],
   "teacher": "r-cans-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Beat Block Hammer",
   "condition": "Clean",
   "baseline": [
    "r-hammer-stage1.png",
    "r-hammer-baseline-epoch1.png",
    "r-hammer-baseline-epoch3.png",
    "r-hammer-baseline-epoch6.png"
   ],
   "rgb": "r-hammer-rgb.png",
   "ours": [
    "r-hammer-stage1.png",
    "r-hammer-ours-epoch1.png",
    "r-hammer-ours-epoch3.png",
    "r-hammer-ours-epoch6.png"
   ],
   "teacher": "r-hammer-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Put Object Cabinet",
   "condition": "Clean",
   "baseline": [
    "r-cabinet-stage1.jpg",
    "r-cabinet-baseline-epoch1.jpg",
    "r-cabinet-baseline-epoch3.jpg",
    "r-cabinet-baseline-epoch6.jpg"
   ],
   "rgb": "r-cabinet-rgb.jpg",
   "ours": [
    "r-cabinet-stage1.jpg",
    "r-cabinet-ours-epoch1.jpg",
    "r-cabinet-ours-epoch3.jpg",
    "r-cabinet-ours-epoch6.jpg"
   ],
   "teacher": "r-cabinet-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Place Shoe",
   "condition": "Clean",
   "baseline": [
    "r-shoe-stage1.jpg",
    "r-shoe-baseline-epoch1.jpg",
    "r-shoe-baseline-epoch3.jpg",
    "r-shoe-baseline-epoch6.jpg"
   ],
   "rgb": "r-shoe-rgb.jpg",
   "ours": [
    "r-shoe-stage1.jpg",
    "r-shoe-ours-epoch1.jpg",
    "r-shoe-ours-epoch3.jpg",
    "r-shoe-ours-epoch6.jpg"
   ],
   "teacher": "r-shoe-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Turn Switch",
   "condition": "Randomized",
   "baseline": [
    "r-switch-stage1.jpg",
    "r-switch-baseline-epoch1.jpg",
    "r-switch-baseline-epoch3.jpg",
    "r-switch-baseline-epoch6.jpg"
   ],
   "rgb": "r-switch-rgb.jpg",
   "ours": [
    "r-switch-stage1.jpg",
    "r-switch-ours-epoch1.jpg",
    "r-switch-ours-epoch3.jpg",
    "r-switch-ours-epoch6.jpg"
   ],
   "teacher": "r-switch-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Stack Blocks Three",
   "condition": "Randomized",
   "baseline": [
    "r-blocks-stage1.jpg",
    "r-blocks-baseline-epoch1.jpg",
    "r-blocks-baseline-epoch3.jpg",
    "r-blocks-baseline-epoch6.jpg"
   ],
   "rgb": "r-blocks-rgb.jpg",
   "ours": [
    "r-blocks-stage1.jpg",
    "r-blocks-ours-epoch1.jpg",
    "r-blocks-ours-epoch3.jpg",
    "r-blocks-ours-epoch6.jpg"
   ],
   "teacher": "r-blocks-teacher.jpg"
  },
  {
   "sim": "robotwin",
   "title": "Place Cans in Plastic Box · Randomized",
   "condition": "Randomized",
   "baseline": [
    "r-cans-rand-stage1.jpg",
    "r-cans-rand-baseline-epoch1.jpg",
    "r-cans-rand-baseline-epoch3.jpg",
    "r-cans-rand-baseline-epoch6.jpg"
   ],
   "rgb": "r-cans-rand-rgb.jpg",
   "ours": [
    "r-cans-rand-stage1.jpg",
    "r-cans-rand-ours-epoch1.jpg",
    "r-cans-rand-ours-epoch3.jpg",
    "r-cans-rand-ours-epoch6.jpg"
   ],
   "teacher": "r-cans-rand-teacher.jpg"
  }
 ],
 "tests": [
  {
   "id": "ll03",
   "sim": "libero",
   "suite": "Long",
   "title": "Put the bowl in the drawer",
   "displacement": [
    58.01,
    68.36,
    64.84,
    69.14
   ]
  },
  {
   "id": "ll04",
   "sim": "libero",
   "suite": "Long",
   "title": "Place two mugs on plates",
   "displacement": [
    75.0,
    55.47,
    71.09,
    58.98
   ]
  },
  {
   "id": "ls02",
   "sim": "libero",
   "suite": "Spatial",
   "title": "Move the right bowl to the plate",
   "displacement": [
    48.83,
    59.77,
    46.88,
    55.86
   ]
  },
  {
   "id": "ls06",
   "sim": "libero",
   "suite": "Spatial",
   "title": "Move the bowl beside the box to the plate",
   "displacement": [
    60.16,
    81.64,
    57.81,
    75.78
   ]
  },
  {
   "id": "lg01",
   "sim": "libero",
   "suite": "Goal",
   "title": "Place the bowl on the stove",
   "displacement": [
    50.0,
    58.79,
    47.66,
    55.08
   ]
  },
  {
   "id": "lg06",
   "sim": "libero",
   "suite": "Goal",
   "title": "Put the blue package in the bowl",
   "displacement": [
    32.03,
    64.06,
    25.78,
    64.65
   ]
  },
  {
   "id": "lo00",
   "sim": "libero",
   "suite": "Object",
   "title": "Put the can in the basket",
   "displacement": [
    74.8,
    47.66,
    69.73,
    47.46
   ]
  },
  {
   "id": "lo07",
   "sim": "libero",
   "suite": "Object",
   "title": "Put the milk carton in the basket",
   "displacement": [
    75.2,
    45.9,
    70.12,
    45.51
   ]
  },
  {
   "id": "rrcar",
   "sim": "robotwin",
   "suite": "Randomized",
   "title": "Put the toy car in the drawer",
   "displacement": [
    10.38,
    69.33,
    12.75,
    57.17
   ]
  },
  {
   "id": "rrshoes",
   "sim": "robotwin",
   "suite": "Randomized",
   "title": "Pack both shoes in the box",
   "displacement": [
    6.5,
    70.0,
    11.75,
    63.33
   ]
  },
  {
   "id": "rcmug",
   "sim": "robotwin",
   "suite": "Clean",
   "title": "Hang the blue mug",
   "displacement": [
    27.25,
    49.0,
    28.25,
    36.67
   ]
  },
  {
   "id": "rcblocks",
   "sim": "robotwin",
   "suite": "Clean",
   "title": "Stack three blocks",
   "displacement": [
    12.12,
    59.5,
    9.88,
    71.0
   ]
  }
 ],
 "scores": {
  "Spatial": [
   [
    "Black bowl between plate and ramekin → plate",
    98,
    100,
    98,
    100,
    100
   ],
   [
    "Black bowl next to ramekin → plate",
    98,
    100,
    100,
    100,
    100
   ],
   [
    "Black bowl at table center → plate",
    96,
    98,
    100,
    100,
    100
   ],
   [
    "Black bowl on cookie box → plate",
    96,
    98,
    100,
    100,
    100
   ],
   [
    "Black bowl inside top drawer → plate",
    90,
    88,
    92,
    94,
    96
   ],
   [
    "Black bowl on ramekin → plate",
    94,
    94,
    96,
    98,
    100
   ],
   [
    "Black bowl next to cookie box → plate",
    98,
    98,
    100,
    100,
    100
   ],
   [
    "Black bowl on stove → plate",
    96,
    98,
    100,
    100,
    100
   ],
   [
    "Black bowl next to plate → plate",
    98,
    98,
    100,
    100,
    100
   ],
   [
    "Black bowl on wooden cabinet → plate",
    90,
    92,
    96,
    100,
    100
   ]
  ],
  "Object": [
   [
    "Alphabet soup → basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Cream cheese → basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Salad dressing → basket",
    98,
    100,
    96,
    100,
    100
   ],
   [
    "BBQ sauce → basket",
    98,
    100,
    94,
    100,
    100
   ],
   [
    "Ketchup → basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Tomato sauce → basket",
    100,
    100,
    100,
    100,
    98
   ],
   [
    "Butter → basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Milk → basket",
    98,
    100,
    96,
    100,
    100
   ],
   [
    "Chocolate pudding → basket",
    98,
    98,
    98,
    100,
    100
   ],
   [
    "Orange juice → basket",
    98,
    100,
    98,
    100,
    100
   ]
  ],
  "Goal": [
   [
    "Open middle drawer",
    88,
    88,
    44,
    68,
    100
   ],
   [
    "Place bowl on stove",
    98,
    98,
    90,
    98,
    100
   ],
   [
    "Place wine bottle on cabinet",
    96,
    96,
    92,
    88,
    92
   ],
   [
    "Open top drawer and place bowl inside",
    92,
    90,
    72,
    78,
    100
   ],
   [
    "Place bowl on cabinet",
    100,
    98,
    100,
    92,
    100
   ],
   [
    "Push plate to front of stove",
    94,
    92,
    60,
    84,
    100
   ],
   [
    "Place cream cheese in bowl",
    92,
    88,
    92,
    56,
    100
   ],
   [
    "Turn on stove",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Place bowl on plate",
    100,
    100,
    98,
    100,
    100
   ],
   [
    "Place wine bottle on rack",
    92,
    82,
    64,
    50,
    98
   ]
  ],
  "Long": [
   [
    "Place alphabet soup and tomato sauce in basket",
    100,
    98,
    98,
    100,
    98
   ],
   [
    "Place cream cheese box and butter in basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Turn on stove and place moka pot on it",
    96,
    84,
    66,
    88,
    98
   ],
   [
    "Place bowl in bottom drawer and close it",
    98,
    94,
    98,
    98,
    98
   ],
   [
    "Place two mugs on their respective plates",
    100,
    98,
    96,
    100,
    100
   ],
   [
    "Place book in back compartment of caddy",
    98,
    94,
    84,
    98,
    100
   ],
   [
    "Place mug on plate and pudding to its right",
    98,
    94,
    100,
    96,
    98
   ],
   [
    "Place alphabet soup and cream cheese box in basket",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Place both moka pots on stove",
    96,
    82,
    80,
    96,
    96
   ],
   [
    "Place mug in microwave and close it",
    92,
    78,
    78,
    92,
    94
   ]
  ],
  "Clean": [
   [
    "Adjust bottle",
    96,
    100,
    100,
    100,
    100
   ],
   [
    "Beat block hammer",
    95,
    99,
    97,
    93,
    100
   ],
   [
    "Blocks ranking RGB",
    99,
    100,
    98,
    95,
    99
   ],
   [
    "Blocks ranking size",
    99,
    93,
    82,
    71,
    76
   ],
   [
    "Click alarmclock",
    100,
    99,
    99,
    100,
    100
   ],
   [
    "Click bell",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Dump bin bigbin",
    93,
    98,
    96,
    99,
    95
   ],
   [
    "Grab roller",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Handover block",
    100,
    96,
    90,
    59,
    98
   ],
   [
    "Handover mic",
    92,
    99,
    88,
    99,
    100
   ],
   [
    "Hanging mug",
    27,
    58,
    43,
    66,
    70
   ],
   [
    "Lift pot",
    100,
    100,
    99,
    99,
    100
   ],
   [
    "Move can pot",
    94,
    86,
    77,
    88,
    99
   ],
   [
    "Move pillbottle pad",
    100,
    99,
    94,
    93,
    100
   ],
   [
    "Move playingcard away",
    100,
    100,
    99,
    96,
    99
   ],
   [
    "Move stapler pad",
    64,
    77,
    60,
    86,
    86
   ],
   [
    "Open laptop",
    97,
    99,
    98,
    98,
    93
   ],
   [
    "Open microwave",
    56,
    48,
    85,
    100,
    64
   ],
   [
    "Pick diverse bottles",
    95,
    83,
    93,
    79,
    93
   ],
   [
    "Pick dual bottles",
    100,
    100,
    99,
    92,
    100
   ],
   [
    "Place A to B left",
    98,
    94,
    89,
    96,
    97
   ],
   [
    "Place A to B right",
    99,
    96,
    89,
    93,
    99
   ],
   [
    "Place bread basket",
    96,
    95,
    89,
    91,
    92
   ],
   [
    "Place bread skillet",
    93,
    91,
    92,
    93,
    97
   ],
   [
    "Place burger fries",
    96,
    95,
    98,
    98,
    99
   ],
   [
    "Place can basket",
    80,
    69,
    82,
    78,
    62
   ],
   [
    "Place cans plastic box",
    100,
    99,
    98,
    97,
    97
   ],
   [
    "Place container plate",
    99,
    99,
    98,
    99,
    100
   ],
   [
    "Place dual shoes",
    90,
    94,
    80,
    93,
    90
   ],
   [
    "Place empty cup",
    100,
    100,
    96,
    98,
    100
   ],
   [
    "Place fan",
    90,
    97,
    87,
    97,
    99
   ],
   [
    "Place mouse pad",
    94,
    82,
    82,
    70,
    96
   ],
   [
    "Place object basket",
    80,
    82,
    84,
    82,
    85
   ],
   [
    "Place object scale",
    100,
    95,
    93,
    90,
    99
   ],
   [
    "Place object stand",
    99,
    87,
    100,
    97,
    94
   ],
   [
    "Place phone stand",
    94,
    99,
    72,
    88,
    100
   ],
   [
    "Place shoe",
    97,
    97,
    98,
    99,
    98
   ],
   [
    "Press stapler",
    74,
    92,
    92,
    95,
    53
   ],
   [
    "Put bottles dustbin",
    71,
    92,
    91,
    70,
    98
   ],
   [
    "Put object cabinet",
    83,
    91,
    67,
    78,
    92
   ],
   [
    "Rotate QR code",
    94,
    89,
    75,
    74,
    89
   ],
   [
    "Scan object",
    93,
    94,
    89,
    94,
    91
   ],
   [
    "Shake bottle",
    100,
    100,
    99,
    100,
    100
   ],
   [
    "Shake bottle horizontally",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Stack blocks three",
    99,
    96,
    96,
    94,
    100
   ],
   [
    "Stack blocks two",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Stack bowls three",
    85,
    82,
    84,
    79,
    80
   ],
   [
    "Stack bowls two",
    96,
    97,
    99,
    98,
    95
   ],
   [
    "Stamp seal",
    95,
    92,
    96,
    96,
    99
   ],
   [
    "Turn switch",
    56,
    61,
    65,
    74,
    76
   ]
  ],
  "Randomized": [
   [
    "Adjust bottle",
    97,
    100,
    100,
    100,
    100
   ],
   [
    "Beat block hammer",
    97,
    94,
    96,
    94,
    99
   ],
   [
    "Blocks ranking RGB",
    99,
    100,
    98,
    95,
    98
   ],
   [
    "Blocks ranking size",
    91,
    81,
    79,
    80,
    81
   ],
   [
    "Click alarmclock",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Click bell",
    100,
    100,
    100,
    100,
    100
   ],
   [
    "Dump bin bigbin",
    95,
    97,
    94,
    91,
    96
   ],
   [
    "Grab roller",
    100,
    100,
    99,
    100,
    100
   ],
   [
    "Handover block",
    90,
    74,
    84,
    66,
    94
   ],
   [
    "Handover mic",
    93,
    100,
    86,
    100,
    100
   ],
   [
    "Hanging mug",
    32,
    51,
    54,
    75,
    59
   ],
   [
    "Lift pot",
    100,
    100,
    98,
    99,
    100
   ],
   [
    "Move can pot",
    91,
    89,
    84,
    91,
    99
   ],
   [
    "Move pillbottle pad",
    99,
    99,
    91,
    98,
    100
   ],
   [
    "Move playingcard away",
    100,
    100,
    100,
    95,
    100
   ],
   [
    "Move stapler pad",
    67,
    69,
    70,
    82,
    93
   ],
   [
    "Open laptop",
    93,
    100,
    99,
    99,
    93
   ],
   [
    "Open microwave",
    78,
    40,
    93,
    97,
    54
   ],
   [
    "Pick diverse bottles",
    90,
    88,
    90,
    83,
    95
   ],
   [
    "Pick dual bottles",
    98,
    96,
    100,
    95,
    100
   ],
   [
    "Place A to B left",
    91,
    96,
    91,
    94,
    94
   ],
   [
    "Place A to B right",
    91,
    94,
    88,
    93,
    98
   ],
   [
    "Place bread basket",
    93,
    94,
    91,
    87,
    93
   ],
   [
    "Place bread skillet",
    94,
    96,
    85,
    87,
    93
   ],
   [
    "Place burger fries",
    95,
    98,
    98,
    97,
    97
   ],
   [
    "Place can basket",
    80,
    63,
    88,
    83,
    50
   ],
   [
    "Place cans plastic box",
    99,
    97,
    98,
    100,
    98
   ],
   [
    "Place container plate",
    95,
    98,
    100,
    99,
    99
   ],
   [
    "Place dual shoes",
    89,
    91,
    83,
    99,
    93
   ],
   [
    "Place empty cup",
    100,
    100,
    97,
    99,
    100
   ],
   [
    "Place fan",
    87,
    93,
    92,
    87,
    96
   ],
   [
    "Place mouse pad",
    91,
    90,
    80,
    71,
    95
   ],
   [
    "Place object basket",
    85,
    83,
    86,
    82,
    82
   ],
   [
    "Place object scale",
    91,
    94,
    94,
    90,
    100
   ],
   [
    "Place object stand",
    98,
    89,
    95,
    98,
    97
   ],
   [
    "Place phone stand",
    97,
    98,
    83,
    80,
    99
   ],
   [
    "Place shoe",
    92,
    99,
    98,
    97,
    96
   ],
   [
    "Press stapler",
    83,
    95,
    87,
    100,
    34
   ],
   [
    "Put bottles dustbin",
    78,
    89,
    95,
    68,
    97
   ],
   [
    "Put object cabinet",
    83,
    94,
    73,
    64,
    89
   ],
   [
    "Rotate QR code",
    92,
    92,
    88,
    67,
    86
   ],
   [
    "Scan object",
    87,
    90,
    77,
    85,
    89
   ],
   [
    "Shake bottle",
    100,
    100,
    100,
    99,
    100
   ],
   [
    "Shake bottle horizontally",
    98,
    100,
    100,
    97,
    100
   ],
   [
    "Stack blocks three",
    98,
    97,
    97,
    95,
    99
   ],
   [
    "Stack blocks two",
    100,
    99,
    100,
    100,
    100
   ],
   [
    "Stack bowls three",
    80,
    87,
    84,
    84,
    83
   ],
   [
    "Stack bowls two",
    94,
    94,
    96,
    99,
    92
   ],
   [
    "Stamp seal",
    97,
    94,
    98,
    90,
    100
   ],
   [
    "Turn switch",
    46,
    63,
    57,
    58,
    78
   ]
  ]
 },
 "examples": {
  "Spatial": [
   {
    "id": "spatial-01",
    "task": "pick_up_the_black_bowl_in_the_top_drawer_of_the_wooden_cabinet_and_place_it_on_the_plate",
    "title": "Move the bowl from the drawer to the plate",
    "poster": "static/images/spatial-01.jpg",
    "film": "spatial-01"
   },
   {
    "id": "spatial-02",
    "task": "pick_up_the_black_bowl_on_the_cookie_box_and_place_it_on_the_plate",
    "title": "Move the bowl from the cookie box to the plate",
    "poster": "static/images/spatial-02.jpg",
    "film": "spatial-02"
   },
   {
    "id": "spatial-03",
    "task": "pick_up_the_black_bowl_between_the_plate_and_the_ramekin_and_place_it_on_the_plate",
    "title": "Move the black bowl between the plate and the ramekin onto the plate.",
    "poster": "static/images/spatial-03.jpg",
    "film": "spatial-03"
   },
   {
    "id": "spatial-04",
    "task": "pick_up_the_black_bowl_on_the_stove_and_place_it_on_the_plate",
    "title": "Move the bowl from the stove to the plate",
    "poster": "static/images/spatial-04.jpg",
    "film": "spatial-04"
   },
   {
    "id": "spatial-05",
    "task": "pick_up_the_black_bowl_on_the_wooden_cabinet_and_place_it_on_the_plate",
    "title": "Move the bowl from the cabinet to the plate",
    "poster": "static/images/spatial-05.jpg",
    "film": "spatial-05"
   }
  ],
  "Object": [
   {
    "id": "object-01",
    "task": "pick_up_the_milk_and_place_it_in_the_basket",
    "title": "Put the milk in the basket",
    "poster": "static/images/object-01.jpg",
    "film": "object-01"
   },
   {
    "id": "object-02",
    "task": "pick_up_the_alphabet_soup_and_place_it_in_the_basket",
    "title": "Put the alphabet soup in the basket",
    "poster": "static/images/object-02.jpg",
    "film": "object-02"
   },
   {
    "id": "object-03",
    "task": "pick_up_the_bbq_sauce_and_place_it_in_the_basket",
    "title": "Put the BBQ sauce in the basket",
    "poster": "static/images/object-03.jpg",
    "film": "object-03"
   },
   {
    "id": "object-04",
    "task": "pick_up_the_chocolate_pudding_and_place_it_in_the_basket",
    "title": "Put the chocolate pudding in the basket",
    "poster": "static/images/object-04.jpg",
    "film": "object-04"
   },
   {
    "id": "object-05",
    "task": "pick_up_the_butter_and_place_it_in_the_basket",
    "title": "Put the butter in the basket",
    "poster": "static/images/object-05.jpg",
    "film": "object-05"
   }
  ],
  "Goal": [
   {
    "id": "goal-01",
    "task": "open_the_top_drawer_and_put_the_bowl_inside",
    "title": "Open the top drawer and put the bowl inside",
    "poster": "static/images/goal-01.jpg",
    "film": "goal-01"
   },
   {
    "id": "goal-02",
    "task": "push_the_plate_to_the_front_of_the_stove",
    "title": "Push the plate in front of the stove",
    "poster": "static/images/goal-02.jpg",
    "film": "goal-02"
   },
   {
    "id": "goal-03",
    "task": "put_the_wine_bottle_on_the_rack",
    "title": "Place the wine bottle on the rack",
    "poster": "static/images/goal-03.jpg",
    "film": "goal-03"
   },
   {
    "id": "goal-04",
    "task": "turn_on_the_stove",
    "title": "Turn on the stove",
    "poster": "static/images/goal-04.jpg",
    "film": "goal-04"
   },
   {
    "id": "goal-05",
    "task": "put_the_cream_cheese_in_the_bowl",
    "title": "Place the cream cheese in the bowl",
    "poster": "static/images/goal-05.jpg",
    "film": "goal-05"
   }
  ],
  "Long": [
   {
    "id": "long-01",
    "task": "KITCHEN_SCENE3_turn_on_the_stove_and_put_the_moka_pot_on_it",
    "title": "Turn on the stove and place the moka pot",
    "poster": "static/images/long-01.jpg",
    "film": "long-01"
   },
   {
    "id": "long-02",
    "task": "KITCHEN_SCENE6_put_the_yellow_and_white_mug_in_the_microwave_and_close_it",
    "title": "Put the mug in the microwave and close it",
    "poster": "static/images/long-02.jpg",
    "film": "long-02"
   },
   {
    "id": "long-03",
    "task": "LIVING_ROOM_SCENE5_put_the_white_mug_on_the_left_plate_and_put_the_yellow_and_white_mug_on_the_right_plate",
    "title": "Place the mugs on separate plates",
    "poster": "static/images/long-03.jpg",
    "film": "long-03"
   },
   {
    "id": "long-04",
    "task": "KITCHEN_SCENE4_put_the_black_bowl_in_the_bottom_drawer_of_the_cabinet_and_close_it",
    "title": "Put the bowl away and close the drawer",
    "poster": "static/images/long-04.jpg",
    "film": "long-04"
   },
   {
    "id": "long-05",
    "task": "STUDY_SCENE1_pick_up_the_book_and_place_it_in_the_back_compartment_of_the_caddy",
    "title": "Place the book in the back of the caddy",
    "poster": "static/images/long-05.jpg",
    "film": "long-05"
   }
  ],
  "Clean": [
   {
    "id": "clean-01",
    "task": "place_cans_plasticbox",
    "title": "Place both cans in the plastic box",
    "poster": "static/images/clean-01.jpg",
    "film": "clean-01"
   },
   {
    "id": "clean-02",
    "task": "beat_block_hammer",
    "title": "Strike the block with the hammer",
    "poster": "static/images/clean-02.jpg",
    "film": "clean-02"
   },
   {
    "id": "clean-03",
    "task": "lift_pot",
    "title": "Lift the pot with both arms",
    "poster": "static/images/clean-03.jpg",
    "film": "clean-03"
   },
   {
    "id": "clean-04",
    "task": "dump_bin_bigbin",
    "title": "Empty the small bin into the large bin",
    "poster": "static/images/clean-04.jpg",
    "film": "clean-04"
   },
   {
    "id": "clean-05",
    "task": "place_burger_fries",
    "title": "Place the burger and fries on the tray",
    "poster": "static/images/clean-05.jpg",
    "film": "clean-05"
   }
  ],
  "Randomized": [
   {
    "id": "randomized-05",
    "task": "scan_object",
    "title": "Scan the object",
    "poster": "static/images/randomized-05.jpg",
    "film": "randomized-05"
   },
   {
    "id": "randomized-mug",
    "task": "hanging_mug",
    "title": "Hang the mug",
    "poster": "static/images/randomized-mug.jpg",
    "film": "randomized-mug"
   },
   {
    "id": "randomized-02",
    "task": "handover_block",
    "title": "Pass the block between grippers",
    "poster": "static/images/randomized-02.jpg",
    "film": "randomized-02"
   },
   {
    "id": "randomized-03",
    "task": "place_dual_shoes",
    "title": "Pack both shoes in the box",
    "poster": "static/images/randomized-03.jpg",
    "film": "randomized-03"
   },
   {
    "id": "randomized-04",
    "task": "stack_blocks_three",
    "title": "Stack three blocks",
    "poster": "static/images/randomized-04.jpg",
    "film": "randomized-04"
   }
  ]
 }
};
