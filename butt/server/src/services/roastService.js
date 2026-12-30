
const scoringRules = [
  {
    choices: [
      { text: "arvind obviously", points: 2 },
      { text: "you, without competition", points: 3 },
      { text: "both need therapy", points: 1 }
    ]
  },
  {
    choices: [
      { text: "me. always", points: 3 },
      { text: "arvind (in his dreams)", points: 1 },
      { text: "nobody. we just fight", points: 2 }
    ]
  },
  {
    choices: [
      { text: "never (professional liar)", points: 1 },
      { text: "sometimes", points: 2 },
      { text: "it's my full-time job", points: 3 }
    ]
  },
  {
    choices: [
      { text: "live peacefully", points: 3 },
      { text: "get bored", points: 2 },
      { text: "find another victim", points: 1 }
    ]
  },
  {
    choices: [
      { text: "already considering it", points: 3 },
      { text: "maybe tomorrow", points: 2 },
      { text: "never unfortunately", points: 1 }
    ]
  }
];

export const generateRoast = (answers) => {
  const score = answers.reduce((total, answer, index) => {
    const normalizedAnswer = answer.toLowerCase().trim();

    const selectedChoice = scoringRules[index].choices.find(
      (choice) => normalizedAnswer.includes(choice.text)
    );

    return total + (selectedChoice?.points ?? 0);
  }, 0);

  let level;
  let roast;

  if (score >= 12) {
    level = "PUBLIC FRIENDSHIP THREAT 💀";
    roast =
      "Your attitude is officially out of control. " +
      "Arvind deserves compensation for dealing with you.";
  } else if (score >= 8) {
    level = "CERTIFIED MENACE 😂";
    roast =
      "You're professionally annoying. " +
      "Even your friendship comes with a warning label.";
  } else {
    level = "SECRETLY WHOLESOME ❤️";
    roast =
      "You pretend to be difficult, but deep down " +
      "you're actually a decent bestie. Don't tell Arvind.";
  }

  return {
    score,
    level,
    roast
  };
};
