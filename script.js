// 1. Create an array of 5 students’ names and print it
let students = ["Ali", "Ahmed", "Akber", "Usman", "Bilal"];
console.log(students);
// 2. Print the 3rd student from the array
console.log(students[2]);
// 3. Add a new student at the end of the array and print it
students.push("Muneeb");
console.log(students);
// 4. Remove the last student from the array and print it
students.pop();
console.log(students);
// 5. Add a new student at the beginning of the array and print it
students.unshift("Hassan");
console.log(students);
// 6. Remove the first student from the array and print it
students.shift();
console.log(students);
// 7. Print the total number of students in the array
console.log(students.length);
// 8. Find the index of a student named “Ahmed” in the array
console.log(students.indexOf("Ahmed"));
// 9. Check if the student “Sara” exists in the array
console.log(students.includes("Sara"));
// 10. Copy the first 2 students using slice and print the new array
let firstTwoStudents = students.slice(0, 2);
console.log(firstTwoStudents);
// 11. Remove the 2nd student using splice and print the array
students.splice(1, 1);
console.log(students);
