
import _ from 'lodash';
import readlineSync from "readline-sync";
import userName from "../src/nameFunction.js"


export default () => {

    
const name = userName()

let i = 0;
console.log(`Answer "yes" if the number is even, otherwise answer "no".`)
while (i < 3){
    const randomNumber = _.random(0, 99)
   const userResponse = readlineSync.question(
`Question: ${randomNumber}
Your answer: `);
    
    if ((randomNumber % 2 === 0) && (userResponse === 'yes')){
        i++
        console.log("Correct!")
    }
    else if ((randomNumber % 2 !== 0) && (userResponse === 'no')){
       
        i++
        console.log("Correct!")
    }
    else if ((randomNumber % 2 === 0) && (userResponse === 'no')){
        console.log(`'no' is the wrong answer ;(. The correct answer was 'yes'.`)
        return
    }
    else if ((randomNumber % 2 !== 0) && (userResponse === 'yes')){
         console.log(`'yes' is the wrong answer ;(. The correct answer was 'no'.`)
        return
    }
    console.log("Let's try again")
    return
}
console.log(`Congratulations, ${name}!`)
}

