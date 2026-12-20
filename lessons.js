export const lessons = [
  {
    title: "Same numerator",
    description: "Compare the size of equal pieces.",
    diagnostic: {
      pair: [[3, 4], [3, 8]],
      question: "Which fraction is larger?",
      context: "Both fractions describe the same-sized whole.",
      choices: ["The left fraction", "The right fraction", "They're equal"],
      reasons: [
        "Cutting the same whole into fewer equal pieces gives larger pieces.",
        "The larger denominator makes the fraction larger.",
        "Both fractions have the same numerator."
      ],
      answer: 0,
      reason: 0,
      feedback: [
        "You focused on the size of each piece.",
        "You read the denominator as the size of the fraction. It counts the pieces in a whole.",
        "Both fractions count three pieces. Those pieces can still have different sizes."
      ]
    },
    examples: [
      { label: "3 pieces", pair: [[3, 4], [3, 8]], note: "Three quarters cover more than three eighths. Each quarter is twice the size of an eighth." },
      { label: "2 pieces", pair: [[2, 6], [2, 3]], note: "Two thirds cover more than two sixths. Each third is twice the size of a sixth." }
    ],
    model: "When the whole and the number of shaded pieces stay the same, fewer total pieces make each shaded piece larger.",
    transfer: {
      pair: [[5, 12], [5, 6]],
      question: "Which ribbon piece is longer?",
      context: "Two ribbons started the same length. One piece is 5/12 of its ribbon. The other is 5/6.",
      choices: ["The left piece", "The right piece", "They're equal"],
      reasons: [
        "Both pieces use five parts, so they have the same length.",
        "Twelfths are larger because twelve is larger than six.",
        "Sixths are larger than twelfths when the whole lengths are equal."
      ],
      answer: 1,
      reason: 2,
      explanation: "A sixth of a ribbon is twice as long as a twelfth of the same-sized ribbon. Five sixths is therefore longer than five twelfths."
    }
  },
  {
    title: "Equivalent fractions",
    description: "See when two fractions name the same amount.",
    diagnostic: {
      pair: [[2, 3], [4, 6]],
      question: "Do these fractions cover the same amount?",
      context: "Both fractions describe the same-sized whole.",
      choices: ["The left covers more", "The right covers more", "They cover the same amount"],
      reasons: [
        "Four shaded pieces cover more than two.",
        "Every third splits into two sixths, so the shaded area stays the same.",
        "Thirds are bigger pieces, so two thirds must cover more."
      ],
      answer: 2,
      reason: 1,
      feedback: [
        "You compared the number of shaded pieces. Their sizes also matter.",
        "You tracked what happens to the same shaded area as the pieces are split.",
        "Each third is bigger than a sixth. There are twice as many shaded sixths."
      ]
    },
    examples: [
      { label: "Split into sixths", pair: [[2, 3], [4, 6]], note: "Splitting each third in two doubles the total and shaded counts. The shaded area stays the same." },
      { label: "Split into eighths", pair: [[3, 4], [6, 8]], note: "Each shaded quarter becomes two shaded eighths. The same part of the bar is still shaded." }
    ],
    model: "Splitting every piece into the same number of smaller pieces changes both counts by the same factor and preserves the amount.",
    transfer: {
      pair: [[6, 10], [3, 5]],
      question: "Did both bottles get equally full?",
      context: "Two bottles hold the same amount when full. One is 6/10 full, and the other is 3/5 full.",
      choices: ["The left is fuller", "The right is fuller", "They're equally full"],
      reasons: [
        "Two tenths make one fifth, so six tenths make three fifths.",
        "Six parts fill more of a bottle than three parts.",
        "Fifths are bigger, so the bottle measured in fifths is fuller."
      ],
      answer: 2,
      reason: 0,
      explanation: "Each fifth covers two tenths. Three fifths covers six tenths of the same-sized bottle."
    }
  },
  {
    title: "Different wholes",
    description: "Look at the whole before comparing amounts.",
    diagnostic: {
      pair: [[1, 2], [1, 2]],
      wholes: [12, 8],
      unit: "cm",
      question: "Which piece of ribbon is longer?",
      context: "You take half of a 12 cm ribbon and half of an 8 cm ribbon.",
      choices: ["The left piece", "The right piece", "They're equal"],
      reasons: [
        "Both pieces are one half, so they have the same length.",
        "A half of a shorter ribbon is longer.",
        "Taking half of a longer ribbon leaves a longer piece."
      ],
      answer: 0,
      reason: 2,
      feedback: [
        "You identified the same fraction of each ribbon. The ribbons start at different lengths.",
        "A half keeps the same share of its ribbon, so its length grows with the whole.",
        "You compared the size of each whole as well as the fraction taken."
      ]
    },
    examples: [
      { label: "Ribbon lengths", pair: [[1, 2], [1, 2]], wholes: [12, 8], unit: "cm", note: "Half of 12 cm is 6 cm. Half of 8 cm is 4 cm." },
      { label: "Different ribbons", pair: [[1, 3], [1, 3]], wholes: [9, 15], unit: "cm", note: "One third of 9 cm is 3 cm. One third of 15 cm is 5 cm." }
    ],
    model: "A fraction tells you the share of a whole. The actual amount depends on how big that whole is.",
    transfer: {
      pair: [[1, 4], [1, 4]],
      wholes: [8, 20],
      unit: "L",
      question: "Which tank contains more water?",
      context: "An 8 L tank and a 20 L tank are both one-quarter full.",
      choices: ["The left tank", "The right tank", "They contain equal amounts"],
      reasons: [
        "They are both one-quarter full, so they hold the same amount.",
        "A quarter of 20 L is 5 L, which is more than a quarter of 8 L.",
        "A quarter of a smaller tank is a larger quantity."
      ],
      answer: 1,
      reason: 1,
      explanation: "One quarter of 8 L is 2 L. One quarter of 20 L is 5 L. The equal fractions describe shares of different capacities."
    }
  }
];
