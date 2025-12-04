// Student Report System
let students = ["Mike", "Ife", "Ope", "Tope", "Tolu"];
let grades = [80, 90, 75, 88, 92];
// calculate average grade for the class
let total = 0;
for (let grade of grades) {
  total += grade;
}   
let average = total / grades.length;
console.log(`Class Average: ${average}`);
// Identify student with highest and lowest grade
let highestGrade = Math.max(...grades);
let lowestGrade = Math.min(...grades);
let highestIndex = grades.indexOf(highestGrade);
let lowestIndex = grades.indexOf(lowestGrade);
console.log(`Highest Grade: ${students[highestIndex]} with ${highestGrade}`);
console.log(`Lowest Grade: ${students[lowestIndex]} with ${lowestGrade}`);

// Assign letter grades based on score
function gradeCategorizer(score) {
  if (score >= 90) return 'A';
  else if (score >= 80) return 'B';
  else if (score >= 70) return 'C';
  else if (score >= 60) return 'D';
  else return 'F';
}
// Print a formatted class report showing each student's name, grade, and letter grade. Class average, Top Student and Lowest Student.
console.log("\nClass Report:");
console.log("Name\tGrade\tLetter Grade");
for (let i = 0; i < students.length; i++) {
  console.log(`${students[i]}\t${grades[i]}\t${gradeCategorizer(grades[i])}`);
}
console.log(`\nClass Average: ${average}`);
console.log(`Top Student: ${students[highestIndex]} with ${highestGrade}`);
console.log(`Lowest Student: ${students[lowestIndex]} with ${lowestGrade}`);

