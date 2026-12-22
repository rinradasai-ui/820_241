let number1 = 10;
let number2 = 20;

// true && true = true
// true && false = false
//false || true = true
//false || false = false
//let result = number1 > 5 && number2 < 30;
//console.log(result);
//let result2 = number1 > 5 || number2 < 30;
//console.log(result2);
//let result3 = !(number1 > 5 || number2 < 10);
//console.log(result3);

//loop while for
let counter = 0;
while (counter <= 9) {
  console.log("HI");
  counter++;
}
for (let i = 0; i <= 4; i++) {
  console.log("HI");
}

//Array

let age = [10, 20, 30, 40, 50];
console.log(age[0]);
console.log(age[2]);

//เเทนที่
age[0] = 15;
console.log(age[0]);

//ต่อ array
age.push(60);
console.log(age);
//pop ลบตัวท้ายออก
age.pop();
console.log(age);

let age2 = [30, 10, 20, 50, 40];
age2.sort();
console.log(age2);

let name_list = ["Rinrada"];
console.log(name_list);

console.log(name_list.length);
console.log(name_list[0]);

//object

let student = [
  {
    age: 20,
    name: "Rinrada",
    grade: "A",
  },
  {
    age: 21,
    name: "Apirak",
    grade: "B",
  },
];
for (let i = 0; i < student.length; i++) {
  console.log(student[i].age);
  console.log(student[i].name);
  console.log(student[i].grade);
}
student.push({
  age: 22,
  name: "Ton",
  grade: "C",
});
console.log(student[2].name);

//array + object
let score = 50;
let grade = "";

function calculateGrade(score) {
  if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }
  return grade;
}
let grade3 = calculateGrade(score);
console.log(`Score: ${score}, Grade: ${grade3}`);

let score2 = [10, 20, 30, 40];

for (let i = 0; i < score2.length; i++) {
  console.log("Score", score[i]);
}
score2.forEach((s) => {
  console.log("Score", s);
});

score2 = score2.map((s) => {
  return s * 2;
});
console.log("Double scores:", score2);
