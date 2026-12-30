
export function generateRoast(answers) {
  const roastMessages = [
    "Your attitude needs its own software update. 💀",
    "You have officially exhausted Arvind's patience.",
    "Your friendship subscription cannot be cancelled.",
    "Even Google cannot find your innocence.",
    "Congratulations! You are professionally annoying."
  ];

  const randomRoast =
    roastMessages[
      Math.floor(Math.random() * roastMessages.length)
    ];

  return {
    title: "FRIENDSHIP DIAGNOSIS 💀",
    message: randomRoast,
    totalAnswers: answers.length,
    status: "Unfortunately permanent ❤️"
  };
}
