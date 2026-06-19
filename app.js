function maxOfTwoNumbers (x,y) {
    if (x>=y) {
        return x
    } else {
        return y;
    }
}
console.log('Exercise 1 Result:', maxOfTwoNumbers(3,9))

function isAdult(age) {
    if (age >= 18) {
        return 'Adult'
    } else {
        return 'Minor'
    }
}
console.log('Exercise 2 Result:', isAdult(17.9));

function isCharAVowel(char) {
    //A, E, I, O, U
    if (char === "A" || char === "E" || char === "I" || char === "O" || char === "U"
        || char === "a" || char === "e" || char === "i" || char === "o" || char === "u"
     ) {
        return true
     } else {
        return false
     }
}
console.log('Exercise 3 Result:', isCharAVowel("a"));
console.log('Exercise 3 Result:', isCharAVowel("E"));
console.log('Exercise 3 Result:', isCharAVowel("I"));
console.log('Exercise 3 Result:', isCharAVowel("F"));
console.log('Exercise 3 Result:', isCharAVowel("G"));

function generateEmail(name, email) {
    return `${name}@${email}`
}
console.log('Exercise 4 Result:', generateEmail("ali", "gmail.com"));

function greetUser(name, time) {
    return `Good ${time}, ${name} :)`
}
console.log('Exercise 5 Result:', greetUser("Budoor", "Morning"));
console.log('Exercise 5 Result:', greetUser("Zainab", "Evening"));

function maxOfThree(max1, max2, max3) {
    if (max1>=max2 && max1>=max3){
        return max1
    } else if(max2>=max1 && max2>=max3) {
        return max2
    } else {
        return max3
    }
} 
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));
console.log('Exercise 6 Result:', maxOfThree(17, 18, 77));
console.log('Exercise 6 Result:', maxOfThree(-3, 25, 1000));

// This is just an extra function to test the logic in reverse, since it is similar...
function minOfThree(min1, min2, min3) {
    if (min1<=min2 && min1<=min3){
        return min1
    } else if(min2<=min1 && min2<=min3) {
        return min2
    } else {
        return min3
    }
} 
console.log(minOfThree(5, 10, 8));
console.log(minOfThree(17, 18, 77));
console.log(minOfThree(-3, 25, 1000));

function calculateTip(bill, tip) {
return bill * (tip/100) 
// another way I tried, also working
// totalTip = bill *(tip/100)
// return totalTip 
}
console.log('Exercise 7 Result:', calculateTip(50, 20));
console.log('Exercise 7 Result:', calculateTip(100, 20));
console.log('Exercise 7 Result:', calculateTip(200, 25));

function convertTemperature(temp, scale){
if (scale === "c" || scale === "C")
{
    return `${(temp*1.8)+32} (Fahrenheit). ` 
} else if (scale === "f" || scale === "F"){
    return `${(temp-32)*0.5556} (Celsius).`
} else {
    console.log("Please enter a valid scale: 'F' or 'C'")
}
}
console.log('Exercise 8 Result:', convertTemperature(32, "C"));
console.log('Exercise 8 Result:', convertTemperature(32, "F"));
console.log('Exercise 8 Result:', convertTemperature(32, "f"));
console.log('Exercise 8 Result:', convertTemperature(45, "c"));
console.log('Exercise 8 Result:', convertTemperature(45, "EB"));

function basicCalculator(num1, num2, operation){
    if (operation === "add"){
        return num1 + num2
    } else if (operation === "subtract") {
        return num1 - num2
    } else if (operation === "multiply"){
        return num1 * num2
    } else if (operation === "divide") {
        return num1/num2
    } else {
        console.log('Please enter a valid operatoin')
    }
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));
console.log('Exercise 9 Result:', basicCalculator(100, 2, "add"));
console.log('Exercise 9 Result:', basicCalculator(30, 3, "multiply"));
console.log('Exercise 9 Result:', basicCalculator(200, 4, "divide"));

// Hi Budoor and Zainab, I will try to solve the extras below: :)
// I have a question for you: two persons where walking in the middle of their house why? I don't know :)

function calculateGrade(score){
    if (score >=90)
    {
        return "A"
    } else if (score >= 80 && score <=89) {
        return "B"
    } else if (score >=70 && score <=79){
        return "C"
    } else if (score >=60 && score <=69){
        return "D"
    } else if (score <60) {
        return "F"
    }
    else {
        return "Your grade must be in the exact range, no decimals are allowed!"
    }
}
console.log('Exercise 10 Result:', calculateGrade(85));
console.log('Exercise 10 Result:', calculateGrade(79));
console.log('Exercise 10 Result:', calculateGrade(60));
console.log('Exercise 10 Result:', calculateGrade(100));
console.log('Exercise 10 Result:', calculateGrade(90));
console.log('Exercise 10 Result:', calculateGrade(59));
// This logic (required in the question) have a problem, for example 79.5 is not included, but I guess it is ok it the grades doesn't have points
console.log('Exercise 10 Result:', calculateGrade(79.5));


// this exercise took more than 60 - 80 minutes to be solved
//   يعني التمرين طلع روحي بس استوى.. الحمدلله
// I know there are many easier methods, but I wanted to solve it with what I know
// BTW: I know arrays because I was an IT student + there were a lot of exercises in the GA acception test :_: 

function createUsername(fName, lName){
let fNameArray = []
let lNameArray = []
 for (let i =0; i<3; i++ ) {
fNameArray.push(fName[i])
lNameArray.push(lName[i])
   
} 
return console.log(
    fNameArray[0] + 
    fNameArray[1] + 
    fNameArray[2] + 
    lNameArray[0] +
    lNameArray[1] +
    lNameArray[2] +
    (fName.length + lName.length))
}

createUsername('Ali', 'Jaafar')
createUsername('Abdulla', 'Abeed')
createUsername('Jassim', 'Jalal')


function numArgs(){
    let countArray = []
    for (let i=0; i<arguments.length; i++) {
       countArray.push(arguments[i])
    }
    //console.log(countArray) // I tried to make to print it by this but it printed the whole area
    console.log(countArray.length)
}

numArgs(1, 2,3)
numArgs(1,2,3,4,5,6,7,8,9,10,11)