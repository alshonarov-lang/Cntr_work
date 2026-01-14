const students = [
    {
        id: 1,
        name: "Tom",
        age: 18,
        city: "Bishkek",
        grades: [5, 4, 3, 5],
        hobbies: ["football", "gaming"],
        isGraduated: false,
    },
    {
        id: 2,
        name: "Anna",
        age: 20,
        city: "Osh",
        grades: [3, 2, 4, 3],
        hobbies: ["reading", "painting", "yoga"],
        isGraduated: true,
    },
    {
        id: 3,
        name: "Bob",
        age: 19,
        city: "Karakol",
        grades: [5, 5, 5, 4],
        hobbies: [],
        isGraduated: false,
    },
    {
        id: 4,
        name: "Lisa",
        age: 22,
        city: "Bishkek",
        grades: [4, 5, 5, 5],
        hobbies: ["volleyball", "travel"],
        isGraduated: true,
    },
    {
        id: 5,
        name: "John",
        age: 21,
        city: "Talas",
        grades: [2, 3, 2, 4],
        hobbies: ["movies", "football"],
        isGraduated: false,
    },
    {
        id: 6,
        name: "Mila",
        age: 23,
        city: "Osh",
        grades: [5, 4, 4, 5],
        hobbies: ["reading", "cooking"],
        isGraduated: true,
    },
    {
        id: 7,
        name: "Alex",
        age: 19,
        city: "Naryn",
        grades: [3, 3, 4, 3],
        hobbies: ["music", "football"],
        isGraduated: false,
    },
    {
        id: 8,
        name: "Kate",
        age: 20,
        city: "Bishkek",
        grades: [4, 4, 5, 5],
        hobbies: ["dance", "photography"],
        isGraduated: true,
    },
    {
        id: 9,
        name: "Nick",
        age: 18,
        city: "Talas",
        grades: [5, 5, 4, 5],
        hobbies: ["gaming", "reading"],
        isGraduated: false,
    },
    {
        id: 10,
        name: "Sara",
        age: 21,
        city: "Osh",
        grades: [4, 5, 3, 4],
        hobbies: ["travel", "yoga"],
        isGraduated: true,
    },
];

const block = document.getElementById("block");
block.innerHTML = students
    .map((item) => {
        return `<div class="item">
            <div class="circle ${item.isGraduated ? "green" : "red"}"></div>
            <p>Имя: ${item.name}</p>
            <p>Возраст: ${item.age}</p>
            <p>Город: ${item.city}</p>
            <p>Оценки: ${item.grades
                .map((grade) => {
                    return `<span class="grade grade-${grade}">${grade}</span>`;
                })
                .join("")}</p>
           <p>Хобби: ${item.hobbies
               .map((hobby) => {
                   return `<span class="hobby">${hobby}</span>`;
               })
               .join("")}</p>
          </div>`;
    })
    .join("");


const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    const q = searchInput.value.trim().toLowerCase(); 

    const index = students.findIndex(
        (student) => student.name.toLowerCase() === q
    );

    if (index !== -1) {
        alert(index);
    } else {
        alert("Пользователь не найден");
    }
});


const names = students.map((s) => s.name);
console.log("3) Имена:", names);


const underOrEq19 = students.filter((s) => s.age <= 19);
console.log("4) Возраст <= 19:", underOrEq19);


const withAvgGrade = students.map((s) => {
    const avg =
        s.grades.length === 0 ? 0 : s.grades.reduce((sum, g) => sum + g, 0) / s.grades.length;

    return {
        id: s.id,
        name: s.name,
        grade: Number(avg.toFixed(2)), 
    };
});
console.log("5) id, name, avg grade:", withAvgGrade);


const youngest = students.reduce((min, s) => (s.age < min.age ? s : min), students[0]);
const oldest = students.reduce((max, s) => (s.age > max.age ? s : max), students[0]);
console.log(
    `6) Младший: ${youngest.name} (${youngest.age}), Старший: ${oldest.name} (${oldest.age}), Разница: ${oldest.age - youngest.age}`
);


const graduatedCount = students.filter((s) => s.isGraduated === true).length;
console.log("7) Кол-во выпускников:", graduatedCount);


const reversedStudents = [...students].reverse();
console.log("8) Перевернутый массив:", reversedStudents);
