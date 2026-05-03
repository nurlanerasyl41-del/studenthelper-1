// GPA Есептеу
function calculateGPA() {
    let grade = document.getElementById('grade').value;
    let credits = document.getElementById('credits').value;
    let result = document.getElementById('gpaResult');

    if(grade && credits) {
        let gpa = (grade / 25).toFixed(2); // Қарапайым 4.0 жүйесіне айналдыру
        result.innerText = "GPA (шамамен): " + gpa;
    } else {
        alert("Деректерді толық енгізіңіз!");
    }
}

// Мотивациялық цитаталар
const quotes = [
    "Ең қиын нәрсе - істі бастау.",
    "Білім - күш.",
    "Бүгін жасаған ісің - ертеңгі нәтижең.",
    "Талаптыға нұр жауар.",
    "Шаршасаң - демал, бірақ берілме."
];

function newQuote() {
    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quoteText').innerText = `"${randomQuote}"`;
}
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskList = document.getElementById("taskList");

    if (taskInput.value === "") {
        alert("Тапсырманы жазыңыз!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${taskInput.value} (${taskDate.value})</span>
        <button onclick="this.parentElement.remove()" style="margin-left:10px; background:red; padding:2px 5px;">X</button>
    `;
    li.style.color = "white";
    li.style.marginTop = "10px";
    li.style.listStyle = "none";
    
    taskList.appendChild(li);
    taskInput.value = ""; // Мәтінді тазалау
}