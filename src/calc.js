import _ from "lodash";
import readlineSync from "readline-sync";
import userName from "../src/nameFunction.js";

export default () => {
  const name = userName();

  console.log("What is the result of the expression?");
  const operators = ["+", "-", "*"];

  let i = 0;
  while (i < 3) {
    const firstNum = _.random(0, 99);
    const secondNum = _.random(0, 99);
    const randomOperator = _.sample(operators);

    const randomExpression = `${firstNum} ${randomOperator} ${secondNum}`;

    let result;

    switch (randomOperator) {
      case "+":
        result = firstNum + secondNum;
        break;
      case "-":
        result = firstNum - secondNum;
        break;
      case "*":
        result = firstNum * secondNum;
        break;
    }

    const correctAnswer = String(result);

    const userResponse = readlineSync.question(
      `Question: ${randomExpression}
Your answer: `,
    );

    if (correctAnswer !== userResponse) {
      console.log(
        `${userResponse} is the wrong answer ;(. The correct answer was ${correctAnswer}`,
      );
      console.log(`Let's try again, ${name}`);
      return;
    } else {
      console.log("Correct!");
      i++;
    }
  }
  console.log(`Congratulations, ${name}!`);
};
