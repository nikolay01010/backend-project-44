import _ from "lodash";
import readlineSync from "readline-sync";
import userName from "../src/nameFunction.js";
import gcd from "../src/gcdGame.js";

export default () => {
  const name = userName();
  console.log("Find the greatest common divisor of given numbers.");

  let i = 0;
  while (i < 3) {
    const numOne = _.random(0, 99);
    const numTwo = _.random(0, 99);

    const userResponse = readlineSync.question(
      `Question: ${numOne} ${numTwo}
Your answer: `,
    );

    const correctAnswer = gcd(numOne, numTwo);

    if (Number(userResponse) !== correctAnswer) {
      console.log(
        `${userResponse} is the wrong answer ;(. The correct answer was ${correctAnswer}.`,
      );
      console.log(`Let's try again, ${name}!`);
      return;
    } else {
      console.log("Correct!");
      i++;
    }
  }
  console.log(`Congratulations, ${name}!`);
};
