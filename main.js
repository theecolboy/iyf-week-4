"use strict";

// Task 7.1: Variables and data types
const learnerName = "Stephen Ndungu";
const learnerAge = 25;
const isStudent = true;
const favoriteColors = ["green", "gold", "white"];
const today = new Date();

console.log(`Name: ${learnerName}`);
console.log(`Age: ${learnerAge}`);
console.log(`Student: ${isStudent}`);
console.log(`Favorite colors: ${favoriteColors.join(", ")}`);
console.log(`Today: ${today.toDateString()}`);
console.log(typeof learnerName, typeof learnerAge, typeof isStudent);

// Task 7.2: Operators
const ageInDays = learnerAge * 365;
const ageInHours = ageInDays * 24;
const yearTurning100 = today.getFullYear() + (100 - learnerAge);

console.log(`Approximate age in days: ${ageInDays}`);
console.log(`Approximate age in hours: ${ageInHours}`);
console.log(`Stephen will turn 100 in: ${yearTurning100}`);

// Task 7.3: Functions
function calculateArea(width, height) {
    return width * height;
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

function isEven(number) {
    return number % 2 === 0;
}

function getInitials(fullName) {
    return fullName
        .trim()
        .split(/\s+/)
        .map((namePart) => namePart.charAt(0).toUpperCase())
        .join("");
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

function calculateTip(bill, tipPercent = 15) {
    return bill * (tipPercent / 100);
}

// Task 7.4: Control flow
function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid day";
    }
}

function fizzBuzz(limit = 100) {
    const output = [];
    for (let number = 1; number <= limit; number++) {
        if (number % 15 === 0) {
            output.push("FizzBuzz");
        } else if (number % 3 === 0) {
            output.push("Fizz");
        } else if (number % 5 === 0) {
            output.push("Buzz");
        } else {
            output.push(String(number));
        }
    }
    return output;
}

function evenNumbersUpTo(limit = 50) {
    const evens = [];
    for (let number = 1; number <= limit; number++) {
        if (number % 2 === 0) evens.push(number);
    }
    return evens;
}

function starTriangle(rows = 5) {
    const lines = [];
    for (let row = 1; row <= rows; row++) {
        lines.push("*".repeat(row));
    }
    return lines.join("\n");
}

// Calculator mini-project
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "Error: Cannot divide by zero";
    return a / b;
}

function modulus(a, b) {
    if (b === 0) return "Error: Cannot calculate modulus by zero";
    return a % b;
}

function power(a, b) {
    return a ** b;
}

function calculate(num1, operator, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        case "%":
            return modulus(num1, num2);
        case "**":
            return power(num1, num2);
        default:
            return "Invalid operator";
    }
}

console.log(calculate(10, "+", 5));
console.log(calculate(10, "-", 5));
console.log(calculate(10, "*", 5));
console.log(calculate(10, "/", 5));
console.log(calculate(10, "/", 0));

// Lesson 8: Arrays, objects, and data manipulation
const sampleNumbers = [4, -2, 8, 12, -7, 3];
const doubledNumbers = sampleNumbers.map((number) => number * 2);
const positiveNumbers = sampleNumbers.filter((number) => number >= 0);
const firstGreaterThan10 = sampleNumbers.find((number) => number > 10);
const productOfNumbers = sampleNumbers.reduce((product, number) => product * number, 1);

const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

const studentNames = students.map((student) => student.name);
const highAchievers = students.filter((student) => student.grade > 80);
const charlie = students.find((student) => student.name === "Charlie");
const averageGrade = students.reduce((total, student) => total + student.grade, 0) / students.length;
const csMajors = students.filter((student) => student.major === "CS");
const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
const hasTopStudent = students.some((student) => student.grade > 90);
const allPassing = students.every((student) => student.grade >= 60);

console.log({ doubledNumbers, positiveNumbers, firstGreaterThan10, productOfNumbers });
console.log({ studentNames, highAchievers, charlie, averageGrade, csMajors, sortedByGrade, hasTopStudent, allPassing });

// Student Grade Tracker mini-project
const gradeTracker = {
    students: [],

    addStudent(name, grades) {
        const cleanName = name.trim();
        const existingStudent = this.getStudent(cleanName);
        const student = { name: cleanName, grades };

        if (existingStudent) {
            existingStudent.grades = grades;
            return existingStudent;
        }

        this.students.push(student);
        return student;
    },

    getStudent(name) {
        return this.students.find((student) => student.name.toLowerCase() === name.toLowerCase()) || null;
    },

    getStudentAverage(name) {
        const student = this.getStudent(name);
        if (!student) return null;

        const grades = Object.values(student.grades);
        return grades.reduce((total, grade) => total + grade, 0) / grades.length;
    },

    getSubjectAverage(subject) {
        const matchingGrades = this.students
            .map((student) => student.grades[subject])
            .filter((grade) => typeof grade === "number");

        if (matchingGrades.length === 0) return null;
        return matchingGrades.reduce((total, grade) => total + grade, 0) / matchingGrades.length;
    },

    getTopStudent() {
        if (this.students.length === 0) return null;

        return [...this.students].sort((a, b) => {
            return this.getStudentAverage(b.name) - this.getStudentAverage(a.name);
        })[0];
    },

    getStrugglingStudents() {
        return this.students.filter((student) => this.getStudentAverage(student.name) < 70);
    },

    getLetterGrade(score) {
        return getGrade(score);
    },

    generateReportCard(name) {
        const student = this.getStudent(name);
        if (!student) return `No report card found for ${name}.`;

        const average = this.getStudentAverage(student.name);
        const gradeRows = Object.entries(student.grades)
            .map(([subject, score]) => `${subject}: ${score} (${this.getLetterGrade(score)})`)
            .join("\n");

        return [
            `Report Card: ${student.name}`,
            "----------------------",
            gradeRows,
            `Average: ${average.toFixed(2)} (${this.getLetterGrade(average)})`
        ].join("\n");
    }
};

gradeTracker.addStudent("Alice", { math: 95, english: 88, science: 92 });
gradeTracker.addStudent("Bob", { math: 72, english: 85, science: 78 });
gradeTracker.addStudent("Charlie", { math: 60, english: 65, science: 58 });

console.log(gradeTracker.getStudentAverage("Alice").toFixed(2));
console.log(gradeTracker.getSubjectAverage("math").toFixed(2));
console.log(gradeTracker.getTopStudent().name);
console.log(gradeTracker.getStrugglingStudents().map((student) => student.name));
console.log(gradeTracker.generateReportCard("Alice"));

// Daily challenges
function findLargestWithLoop(numbers) {
    let largest = numbers[0];
    for (const number of numbers) {
        if (number > largest) largest = number;
    }
    return largest;
}

function findLargestWithReduce(numbers) {
    return numbers.reduce((largest, number) => number > largest ? number : largest, numbers[0]);
}

function removeDuplicatesWithSet(items) {
    return [...new Set(items)];
}

function removeDuplicatesWithFilter(items) {
    return items.filter((item, index) => items.indexOf(item) === index);
}

function isPalindrome(value) {
    const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, "");
    return normalized === reverseString(normalized);
}

console.log("Day 1 FizzBuzz:", fizzBuzz(100));
console.log("Day 2 Reverse String:", reverseString("hello"));
console.log("Day 3 Largest Number:", findLargestWithLoop([12, 45, 7, 99, 23]));
console.log("Day 3 Largest Number with reduce:", findLargestWithReduce([12, 45, 7, 99, 23]));
console.log("Day 4 Remove Duplicates with Set:", removeDuplicatesWithSet([1, 2, 2, 3, 4, 4, 5]));
console.log("Day 4 Remove Duplicates with filter:", removeDuplicatesWithFilter([1, 2, 2, 3, 4, 4, 5]));
console.log("Day 5 Palindrome racecar:", isPalindrome("racecar"));
console.log("Day 5 Palindrome phrase:", isPalindrome("A man a plan a canal Panama"));

function renderCalculator() {
    const form = document.querySelector("#calculator-form");
    const result = document.querySelector("#calculator-result");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const num1 = Number(document.querySelector("#num1").value);
        const num2 = Number(document.querySelector("#num2").value);
        const operator = document.querySelector("#operator").value;
        const answer = calculate(num1, operator, num2);
        result.value = `${num1} ${operator} ${num2} = ${answer}`;
        result.textContent = result.value;
    });
}

function renderGradeTracker(selectedName = "Alice") {
    const list = document.querySelector("#student-list");
    const summary = document.querySelector("#class-summary");
    const reportCard = document.querySelector("#report-card");
    const topStudent = gradeTracker.getTopStudent();
    const strugglingStudents = gradeTracker.getStrugglingStudents();

    list.innerHTML = gradeTracker.students.map((student) => {
        const average = gradeTracker.getStudentAverage(student.name);
        return `
            <button class="student-item" type="button" data-student="${student.name}">
                <span>
                    <strong>${student.name}</strong>
                    <span>Average ${average.toFixed(2)}</span>
                </span>
                <span class="letter">${gradeTracker.getLetterGrade(average)}</span>
            </button>
        `;
    }).join("");

    summary.innerHTML = `
        <div class="summary-item"><strong>Math average</strong><br><span>${gradeTracker.getSubjectAverage("math").toFixed(2)}</span></div>
        <div class="summary-item"><strong>English average</strong><br><span>${gradeTracker.getSubjectAverage("english").toFixed(2)}</span></div>
        <div class="summary-item"><strong>Science average</strong><br><span>${gradeTracker.getSubjectAverage("science").toFixed(2)}</span></div>
        <div class="summary-item"><strong>Top student</strong><br><span>${topStudent ? topStudent.name : "None yet"}</span></div>
        <div class="summary-item"><strong>Needs help</strong><br><span>${strugglingStudents.map((student) => student.name).join(", ") || "No students"}</span></div>
    `;

    reportCard.textContent = gradeTracker.generateReportCard(selectedName);

    list.querySelectorAll("[data-student]").forEach((button) => {
        button.addEventListener("click", () => {
            reportCard.textContent = gradeTracker.generateReportCard(button.dataset.student);
        });
    });
}

function renderStudentForm() {
    const form = document.querySelector("#student-form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.querySelector("#student-name").value;
        const grades = {
            math: Number(document.querySelector("#math-grade").value),
            english: Number(document.querySelector("#english-grade").value),
            science: Number(document.querySelector("#science-grade").value)
        };

        gradeTracker.addStudent(name, grades);
        renderGradeTracker(name);
        form.reset();
        document.querySelector("#student-name").value = "Diana";
        document.querySelector("#math-grade").value = 84;
        document.querySelector("#english-grade").value = 91;
        document.querySelector("#science-grade").value = 76;
    });
}

function renderChallenges() {
    const output = document.querySelector("#challenge-output");
    const challengeCards = [
        ["Day 1: FizzBuzz", fizzBuzz(30).join(", ")],
        ["Day 2: Reverse a String", `hello -> ${reverseString("hello")}`],
        ["Day 3: Find Largest Number", `[12, 45, 7, 99, 23] -> ${findLargestWithLoop([12, 45, 7, 99, 23])}`],
        ["Day 3: Largest with Reduce", `[12, 45, 7, 99, 23] -> ${findLargestWithReduce([12, 45, 7, 99, 23])}`],
        ["Day 4: Remove Duplicates with Set", `[1, 2, 2, 3, 4, 4, 5] -> ${removeDuplicatesWithSet([1, 2, 2, 3, 4, 4, 5]).join(", ")}`],
        ["Day 4: Remove Duplicates with Filter", `[1, 2, 2, 3, 4, 4, 5] -> ${removeDuplicatesWithFilter([1, 2, 2, 3, 4, 4, 5]).join(", ")}`],
        ["Day 5: Palindrome Checker", `racecar -> ${isPalindrome("racecar")}; A man a plan a canal Panama -> ${isPalindrome("A man a plan a canal Panama")}`],
        ["Bonus: Star Triangle", starTriangle(4)]
    ];

    output.innerHTML = challengeCards.map(([title, value]) => `
        <article class="challenge-card">
            <h3>${title}</h3>
            <code>${value}</code>
        </article>
    `).join("");
}

renderCalculator();
renderStudentForm();
renderGradeTracker();
renderChallenges();
