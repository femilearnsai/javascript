// Student grades analyzer
// store grades in an array
let grades = [85, 92, 78, 90, 88, 76, 95, 89];
// use loops where necessary to process the array
// function to calculate average grade
function getAverage(grades) {
    let total = grades.reduce((sum, grade) => sum + grade, 0);
    return total / grades.length;
}
// function to find highest grade
function getHighest(grades) {
    let highest = grades[0];
    for (let i = 1; i < grades.length; i++) {
        if (grades[i] > highest) {
            highest = grades[i];
        }
    }
    return highest;
}   
// function to find lowest grade
function getLowest(grades) {
    let lowest = grades[0];
    for (let i = 1; i < grades.length; i++) {
        if (grades[i] < lowest) {
            lowest = grades[i];
        }   
    }
    return lowest;
}

let averageGrade = getAverage(grades);
let highestGrade = getHighest(grades);
let lowestGrade = getLowest(grades);
// output the results
console.log(`Average Grade: ${averageGrade}`);
console.log(`Highest Grade: ${highestGrade}`);
console.log(`Lowest Grade: ${lowestGrade}`);

// create a function getPassRate(grades) that counts how many students passed (grade >= 50), divides that number by the total number of students and returns the pass rate as a percentage.
function getPassRate(grades) {
    let passCount = 0;
    for (let i = 0; i < grades.length; i++) {
        if (grades[i] >= 50) {
            passCount++;
        }
    }
    return (passCount / grades.length) * 100;
}
let passRate = getPassRate(grades);
console.log(`Pass Rate: ${passRate}%`);
