
function analyzeNumbers(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    console.log(sum);

    if(numbers !== 0 || numbers !== null) {
        average = sum / numbers.length
        console.log(average);
    } else {
        console.log('error D:')
    }

    biggestNum = Math.max(...numbers);
    console.log(biggestNum)

    smallestNum = Math.min(...numbers);
    console.log(smallestNum)


    let countOddNum = 0;
    let countEvenNum = 0;
    for (let i = 0; i < numbers.length; i++) {
        if(numbers[i] % 2 === 0) {
            countEvenNum++;
        } else {
            countOddNum++;
        }
    }
    console.log(countEvenNum)
    console.log(countOddNum)


    /*
    for(let i = 2; i < numbers; i++) {
        if (numbers % i == 0) {
        } else {
        }
    }

    idk

    forgot to put all of it into an object 
    */
}

analyzeNumbers([2, 3, 4, 7, 8, 11]);
