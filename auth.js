// Геймификация айнымалылары
let studentXp = parseInt(localStorage.getItem("studentXp")) || 0;
let studentLevel = parseInt(localStorage.getItem("studentLevel")) || 1;
let studyCoins = parseInt(localStorage.getItem("studyCoins")) || 0;

function updateLevelUI() {
    let targetXp = studentLevel * 100;
    
    // Деңгей көтеру
    if (studentXp >= targetXp) {
        studentXp -= targetXp;
        studentLevel++;
        localStorage.setItem("studentLevel", studentLevel);
        showToast(`🎉 Құттықтаймыз! Сіз ${studentLevel}-деңгейге көтерілдіңіз!`, 'success');
        targetXp = studentLevel * 100;
    }
    
    localStorage.setItem("studentXp", studentXp);
    
    // UI жаңарту
    const xpBar = document.getElementById("xpBar");
    const cXp = document.getElementById("currentXp");
    const tXp = document.getElementById("targetXp");
    const rank = document.getElementById("userRank");
    const uname = document.getElementById("sidebarUsername");
    
    if (xpBar) xpBar.style.width = (studentXp / targetXp * 100) + "%";
    if (cXp) cXp.innerText = studentXp;
    if (tXp) tXp.innerText = targetXp;
    
    let rankName = "🌱 Талапкер";
    if (studentLevel >= 3) rankName = "📘 Бакалавр";
    if (studentLevel >= 6) rankName = "🎓 Магистр";
    if (studentLevel >= 10) rankName = "🧙‍♂️ Профессор";
    if (studentLevel >= 15) rankName = "👑 Академик";
    
    if (rank) rank.innerText = `${rankName} (Lvl ${studentLevel})`;
    
    let cu = localStorage.getItem("currentUser");
    if (uname) uname.innerText = cu ? cu.split("@")[0] : "Студент";

    // Деңгей жетістігін тексеру
    if (studentLevel >= 5) unlockBadge('level_5');
    
    // Петті жаңарту
    updatePet();

    // Coins жаңарту
    const coinsEl = document.getElementById("studyCoins");
    if (coinsEl) coinsEl.innerText = studyCoins;
}

function addStudyCoins(amount) {
    studyCoins += amount;
    localStorage.setItem("studyCoins", studyCoins);
    const coinsEl = document.getElementById("studyCoins");
    if (coinsEl) coinsEl.innerText = studyCoins;
}

function addXP(amount) {
    studentXp += amount;
    updateLevelUI();
}

// Toast хабарламалар жүйесі
function showToast(msg, type='success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    let icon = type === 'success' ? "<i class='bx bx-check-circle' style='color:var(--neon-cyan); font-size:1.5rem;'></i>" : "<i class='bx bx-error-circle' style='color:var(--neon-pink); font-size:1.5rem;'></i>";
    toast.innerHTML = `${icon} <span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Тіркелу функциясы
function register() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    // Өрістердің бос еместігін тексеру
    if (u === "" || p === "") {
        showToast("Барлық жолақты толтырыңыз!", "error");
        return;
    }

    // Деректі браузер жадына сақтаймыз
    // Кілт ретінде логинді, мән ретінде құпия сөзді қолданамыз
    localStorage.setItem(u, p);
    
    // Тіркелген қолданушының атын уақытша сақтау (success бетінде көрсету үшін)
    localStorage.setItem("lastRegisteredUser", u);

    // Хабарлама шығару
    showToast("Құттықтаймыз! Тіркелу сәтті өтті.");

    // Сәтті тіркелу бетіне жіберу (кішкене күтіп барып)
    setTimeout(() => {
        window.location.href = "index.html"; 
    }, 1500);
}

// Жүйеге кіру функциясы
function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    // Браузер жадынан осы логинге сәйкес құпия сөзді аламыз
    let savedPassword = localStorage.getItem(u);

    // Тексеру: егер логин бар болса және құпия сөз сәйкес келсе
    if (savedPassword !== null && savedPassword === p) {
        localStorage.setItem("currentUser", u); // Сессия үшін сақтау
        showToast("Қош келдіңіз, " + u + "!");
        setTimeout(() => {
            window.location.href = "index.html"; // Басты бетке өту
        }, 1200);
    } else {
        showToast("Логин немесе құпия сөз қате!", "error");
    }
}
function logout() {
    localStorage.removeItem("currentUser");
    showToast("Жүйеден шықтыңыз!");
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1200);
}
function togglePass() {
    const passInput = document.getElementById("pass");
    const toggleIcon = document.getElementById("togglePassword");

    if (passInput.type === "password") {
        passInput.type = "text"; // Көрінетін қылады
        toggleIcon.innerText = "🔒"; // Немесе жабық көз иконкасы
    } else {
        passInput.type = "password"; // Жасырады
        toggleIcon.innerText = "👁️"; // Ашық көз иконкасы
    }
}
function calculateGPA() {
    const grade = document.getElementById('grade').value;
    const result = document.getElementById('gpaResult');
    if(grade) {
        let gpa = (grade / 25).toFixed(2);
        result.innerText = "GPA: " + gpa;
    }
}

const quotes = ["Білім - күш", "Шаршасаң демал, бірақ берілме", "Бүгінгі еңбек - ертеңгі жеміс"];
function newQuote() {
    document.getElementById('quoteText').innerText = quotes[Math.floor(Math.random() * quotes.length)];
}

// Бет жүктелгенде графикті сызу және амандасу
document.addEventListener("DOMContentLoaded", function() {
    // Сәлемдесу мәтінін жаңарту
    const user = localStorage.getItem("currentUser") || "Студент";
    const greetingEl = document.getElementById("greetingText");
    const dateEl = document.getElementById("dateText");
    
    if (greetingEl) {
        const hour = new Date().getHours();
        let timeGreet = "Қайырлы күн";
        if (hour < 12) timeGreet = "Қайырлы таң";
        else if (hour > 18) timeGreet = "Қайырлы кеш";
        greetingEl.innerHTML = `${timeGreet}, <span>${user}!</span> 🚀`;
    }
    
    if (dateEl) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.innerText = "Бүгін: " + new Date().toLocaleDateString('kk-KZ', options);
    }

    // Тапсырмаларды жүктеу
    loadTasks();
    
    // RPG жүйесін жүктеу
    updateLevelUI();

    // Кестені жүктеу
    loadSchedule();

    // Басты бет карталарын жаңарту
    setTimeout(updateHomeStats, 200);
    
    // Графикті жүктеу
    const chartEl = document.getElementById('myChart');
    if (!chartEl) return;
    const ctx = chartEl.getContext('2d');
    
    new Chart(ctx, {
        type: 'line', // График түрі: сызықтық
        data: {
            labels: ['Дүй', 'Сей', 'Сәр', 'Бей', 'Жұм', 'Сен', 'Жек'],
            datasets: [{
                label: 'Орындалған тапсырмалар',
                data: [3, 5, 2, 8, 6, 4, 7],
                borderColor: '#00f2fe',
                backgroundColor: 'rgba(0, 242, 254, 0.15)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ffffff', font: { weight: 'bold' } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                    grid: { display: false }
                }
            }
        }
    });

    // Whiteboard-ты кейін инициализациялау (canvas ol бетке жүктелгеннен кейін)
    setTimeout(initWhiteboard, 300);
});

// ==========================================
// ТАПСЫРМАЛАР (Tasks)
// ==========================================
function loadTasks() {
    const taskList = document.getElementById("taskList");
    if (!taskList) return;
    const saved = localStorage.getItem("savedTasks");
    if (saved) taskList.innerHTML = saved;
}

function saveTasks() {
    const taskList = document.getElementById("taskList");
    if (taskList) localStorage.setItem("savedTasks", taskList.innerHTML);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const date = document.getElementById("taskDate");
    const taskList = document.getElementById("taskList");

    if (input.value.trim() === "") {
        showToast("Тапсырманы жазыңыз!", "error");
        return;
    }

    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
        <span>${input.value} <small style="color:var(--neon-pink);">- ${date.value || 'Күні жоқ'}</small></span>
        <div style="display:flex; gap:10px;">
            <button onclick="completeTask(this)" style="color:#10b981; border-color:rgba(16,185,129,0.3);"><i class='bx bx-check'></i></button>
            <button onclick="deleteTask(this)"><i class='bx bx-trash'></i></button>
        </div>
    `;
    taskList.appendChild(li);
    saveTasks();
    addXP(5);
    addStudyCoins(2);
    showToast("Тапсырма қосылды! +5 XP, +2 SC");
    input.value = "";
    date.value = "";
}

function completeTask(btn) {
    const li = btn.closest(".task-item");
    if (!li.classList.contains("completed")) {
        li.style.textDecoration = "line-through";
        li.style.opacity = "0.5";
        li.classList.add("completed");
        btn.remove();
        saveTasks();
        addXP(15);
        addStudyCoins(10);
        showToast("Тапсырма орындалды! +15 XP, +10 SC 🚀");
        
        // Квест пен Жетістік
        checkQuests();
        unlockBadge('first_task');
    }
}

function deleteTask(btn) {
    btn.closest(".task-item").remove();
    saveTasks();
}

// ==========================================
// НЕОН СУРЕТ ТАҚТАСЫ (Whiteboard)
// ==========================================
let wbCanvas, wbCtx, wbIsDrawing = false;
let wbBrushColor = "#00f2fe";
let wbBrushSize = 3;

function initWhiteboard() {
    wbCanvas = document.getElementById("drawingBoard");
    if (!wbCanvas) return;
    wbCtx = wbCanvas.getContext("2d");
    resizeWBCanvas();
    
    window.addEventListener("resize", resizeWBCanvas);

    wbCanvas.addEventListener("mousedown", wbStartDraw);
    wbCanvas.addEventListener("mouseup", wbEndDraw);
    wbCanvas.addEventListener("mousemove", wbDraw);
    wbCanvas.addEventListener("mouseout", wbEndDraw);

    wbCanvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        let t = e.touches[0];
        wbCanvas.dispatchEvent(new MouseEvent("mousedown", { clientX: t.clientX, clientY: t.clientY }));
    }, { passive: false });
    wbCanvas.addEventListener("touchend", () => wbCanvas.dispatchEvent(new MouseEvent("mouseup")));
    wbCanvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        let t = e.touches[0];
        wbCanvas.dispatchEvent(new MouseEvent("mousemove", { clientX: t.clientX, clientY: t.clientY }));
    }, { passive: false });
}

function resizeWBCanvas() {
    if (!wbCanvas) return;
    const rect = wbCanvas.getBoundingClientRect();
    const prevImg = wbCanvas.toDataURL();
    wbCanvas.width = rect.width;
    wbCanvas.height = rect.height;
    const img = new Image();
    img.src = prevImg;
    img.onload = () => wbCtx.drawImage(img, 0, 0);

    // Сақталған суретті жүктеу
    const savedBoard = localStorage.getItem("savedBoard");
    if (savedBoard) {
        const img2 = new Image();
        img2.src = savedBoard;
        img2.onload = () => wbCtx.drawImage(img2, 0, 0);
    }
}

function wbStartDraw(e) {
    wbIsDrawing = true;
    wbDraw(e);
}

function wbEndDraw() {
    wbIsDrawing = false;
    wbCtx.beginPath();
    if (wbCanvas) localStorage.setItem("savedBoard", wbCanvas.toDataURL());
}

function wbDraw(e) {
    if (!wbIsDrawing) return;
    const rect = wbCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    wbCtx.lineWidth = wbBrushSize;
    wbCtx.lineCap = "round";
    wbCtx.strokeStyle = wbBrushColor;

    if (wbCtx.globalCompositeOperation !== "destination-out") {
        wbCtx.shadowBlur = 20;
        wbCtx.shadowColor = wbBrushColor;
    } else {
        wbCtx.shadowBlur = 0;
    }

    wbCtx.lineTo(x, y);
    wbCtx.stroke();
    wbCtx.beginPath();
    wbCtx.moveTo(x, y);
}

function setBrushColor(color) {
    if (!wbCtx) return;
    wbCtx.globalCompositeOperation = "source-over";
    wbBrushColor = color;
    wbBrushSize = 3;
}

function setEraser() {
    if (!wbCtx) return;
    wbCtx.globalCompositeOperation = "destination-out";
    wbBrushSize = 30;
}

function clearBoard() {
    if (!wbCanvas || !wbCtx) return;
    wbCtx.clearRect(0, 0, wbCanvas.width, wbCanvas.height);
    wbCtx.globalCompositeOperation = "source-over";
    localStorage.removeItem("savedBoard");
    showToast("Тақта тазартылды!");
}

// Whiteboard бөлімі ашылғанда canvas-ты дұрыс өлшемге келтіру
const origSwitchTab = window.switchTab;

// ==========================================
// Тапсырмаларды сақтау және жүктеу логикасы
// Тапсырмаларды сақтау және жүктеу логикасы жоғарыда анықталған.

let timer;
let defaultTime = 25 * 60;
let timeLeft = defaultTime;

function setPomodoro(minutes) {
    clearInterval(timer);
    timer = null;
    defaultTime = minutes * 60;
    timeLeft = defaultTime;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById("timerDisplay").innerText = 
        `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function stopPomodoro() {
    clearInterval(timer);
    timer = null;
}

function startPomodoro() {
    if (timer) return; 

    timer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;
            // Дыбыс шығару
            let audio = new Audio('https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg');
            audio.play();
            addXP(25);
            addStudyCoins(20);
            showToast("⏰ Уақыт бітті! +25 XP, +20 SC. Демалып алыңыз.");
            timeLeft = defaultTime;
            updateTimerDisplay();
            
            // Квест және Жетістік
            unlockBadge('timer_king');
            document.getElementById("q-pomodoro")?.classList.add("completed");
        } else {
            timeLeft--;
            updateTimerDisplay();
        }
    }, 1000);
}
function askAI() {
    const input = document.getElementById("aiInput").value.toLowerCase();
    const output = document.getElementById("aiOutput");
    
    // Жауаптар базасы
    const responses = {
        "сәлем": "Сәлем! Мен сенің оқудағы көмекшіңмін. Не көмек керек? 😊",
        "сессия": "Сессиядан қорықпа! Күнделікті 25 минут Pomodoro-мен дайындалсаң, бәрі оңай болады. 📚",
        "стипендия": "Стипендия әдетте айдың соңында түседі. Сабыр сақта! 💸",
        "gpa": "GPA-ді төмендегі калькулятормен есептей аласың. Оны жоғары ұстау маңызды! ✨",
        "шаршадым": "Шаршасаң, Pomodoro таймерін қосып, 5 минут үзіліс жаса. Су ішуді ұмытпа! 💧"
    };

    // Іздеу логикасы
    let found = false;
    for (let key in responses) {
        if (input.includes(key)) {
            output.innerText = responses[key];
            found = true;
            break;
        }
    }

    if (!found) {
        answer = "Кешіріңіз, бұл сұрақты әлі білмеймін. Бірақ мен үнемі үйреніп жатырмын! 🤖";
        output.innerText = answer;
    }
    
    // Жауапты көрсету
    output.style.display = "block";
}
// Бөлімді ашу
function showSection(sectionId) {
    document.getElementById("main-menu").style.display = "none";
    
    // Барлық секцияларды жасыру
    const sections = document.getElementsByClassName("section");
    for (let i = 0; i < sections.length; i++) {
        sections[i].style.display = "none";
    }
    
    // Керек секцияны ашу
    document.getElementById(sectionId).style.display = "block";
}

// Артқа қайту
function showMenu() {
    const sections = document.getElementsByClassName("section");
    for (let i = 0; i < sections.length; i++) {
        sections[i].style.display = "none";
    }
    document.getElementById("main-menu").style.display = "grid";
}

// ҚАРЖЫ ТРЕКЕРІ (Finance Tracker)
let balance = 0;

document.addEventListener("DOMContentLoaded", () => {
    // Қаржыны жүктеу
    if (document.getElementById("totalBalance")) {
        balance = parseInt(localStorage.getItem('studentBalance')) || 0;
        document.getElementById("totalBalance").innerText = balance;
        
        const savedFinanceHTML = localStorage.getItem('savedFinance');
        if (savedFinanceHTML) {
            document.getElementById("financeList").innerHTML = savedFinanceHTML;
        }
    }
});

function addFinance(type) {
    const desc = document.getElementById("financeDesc").value;
    const amount = parseInt(document.getElementById("financeAmount").value);
    
    if (!desc || isNaN(amount) || amount <= 0) {
        showToast("Толық мәлімет енгізіңіз!", "error");
        return;
    }
    
    const list = document.getElementById("financeList");
    const li = document.createElement("li");
    li.className = "task-item";
    
    let color = type === 'income' ? '#10b981' : '#ef4444';
    let sign = type === 'income' ? '+' : '-';
    
    li.innerHTML = `
        <span>${desc}</span>
        <span style="color: ${color}; font-weight: bold;">${sign}${amount} ₸</span>
    `;
    
    list.prepend(li); // Ең жоғарыға қосу
    
    // Балансты жаңарту
    if (type === 'income') {
        balance += amount;
    } else {
        balance -= amount;
    }
    
    document.getElementById("totalBalance").innerText = balance;
    
    // Сақтау
    localStorage.setItem('studentBalance', balance);
    localStorage.setItem('savedFinance', list.innerHTML);
    
    // Инпутты тазалау
    document.getElementById("financeDesc").value = "";
    document.getElementById("financeAmount").value = "";

    // Квест және Жетістік
    checkQuests();
    if (balance >= 50000) unlockBadge('finance_master');
}

// ------------------------------------
// 🗂 ФЛЕШКАРТАЛАР
// ------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const savedCards = localStorage.getItem('flashcardsData');
    if (savedCards && document.getElementById("flashcardsContainer")) {
        document.getElementById("flashcardsContainer").innerHTML = savedCards;
    }
});

function addFlashcard() {
    const q = document.getElementById("fcQuestion").value;
    const a = document.getElementById("fcAnswer").value;
    if(!q || !a) {
        showToast("Сұрақ пен жауапты толық толтырыңыз!", "error");
        return;
    }
    
    const container = document.getElementById("flashcardsContainer");
    const div = document.createElement("div");
    div.className = "flashcard-box";
    div.setAttribute("onclick", "this.classList.toggle('flipped')");
    div.innerHTML = `
        <div class="flashcard-inner">
            <div class="flashcard-front">${q}</div>
            <div class="flashcard-back">${a}</div>
        </div>
        <button onclick="event.stopPropagation(); this.parentElement.remove(); saveFlashcards();" style="position:absolute; top:-10px; right:-10px; width:30px; height:30px; padding:0; background:var(--danger); border-radius:50%; font-size:12px; z-index:10;">❌</button>
    `;
    
    container.appendChild(div);
    document.getElementById("fcQuestion").value = "";
    document.getElementById("fcAnswer").value = "";
    saveFlashcards();
}

function saveFlashcards() {
    localStorage.setItem('flashcardsData', document.getElementById("flashcardsContainer").innerHTML);
}

// ------------------------------------
// 🔄 ӘДЕТТЕР ТРЕКЕРІ
// ------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const savedHabits = localStorage.getItem('habitsData');
    if (savedHabits && document.getElementById("habitsList")) {
        document.getElementById("habitsList").innerHTML = savedHabits;
    }
});

function addHabit() {
    const val = document.getElementById("habitInput").value;
    if(!val) return;
    
    const list = document.getElementById("habitsList");
    const div = document.createElement("div");
    div.className = "task-item";
    div.style.flexDirection = "column";
    div.style.alignItems = "flex-start";
    div.style.gap = "10px";
    
    // 7 күн
    let daysHTML = '';
    const days = ['Д', 'С', 'С', 'Б', 'Ж', 'С', 'Ж'];
    days.forEach(d => {
        daysHTML += `<div class="habit-day" onclick="this.classList.toggle('done'); saveHabits();">${d}</div>`;
    });
    
    div.innerHTML = `
        <div style="display:flex; justify-content:space-between; width:100%;">
            <span style="font-weight:bold; color:var(--neon-pink);">${val}</span>
            <button onclick="this.parentElement.parentElement.remove(); saveHabits();" style="padding:2px 8px; width:auto; border:none; color:var(--danger); background:transparent;">❌</button>
        </div>
        <div class="habit-days">${daysHTML}</div>
    `;
    
    list.appendChild(div);
    document.getElementById("habitInput").value = "";
    saveHabits();
}

function saveHabits() {
    localStorage.setItem('habitsData', document.getElementById("habitsList").innerHTML);
}

// ------------------------------------
// ⏳ ЕМТИХАН COUNTDOWN
// ------------------------------------
let countdownInterval;

document.addEventListener("DOMContentLoaded", () => {
    const savedExam = localStorage.getItem('examData');
    if (savedExam) {
        const data = JSON.parse(savedExam);
        startExamTimer(data.name, data.date);
    }
});

function setExam() {
    const name = document.getElementById("examName").value;
    const date = document.getElementById("examDate").value;
    if(!name || !date) {
        showToast("Таймер орнату үшін толық толтырыңыз", "error");
        return;
    }
    
    localStorage.setItem('examData', JSON.stringify({name, date}));
    startExamTimer(name, date);
}

function startExamTimer(name, dateStr) {
    if(countdownInterval) clearInterval(countdownInterval);
    document.getElementById("examDisplayName").innerText = name;
    
    const targetDate = new Date(dateStr).getTime();
    
    countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById("cdDays").innerText = "00";
            document.getElementById("cdHours").innerText = "00";
            document.getElementById("cdMins").innerText = "00";
            document.getElementById("cdSecs").innerText = "00";
            document.getElementById("examDisplayName").innerText = "Емтихан басталды!";
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        if(document.getElementById("cdDays")) {
            document.getElementById("cdDays").innerText = days < 10 ? '0'+days : days;
            document.getElementById("cdHours").innerText = hours < 10 ? '0'+hours : hours;
            document.getElementById("cdMins").innerText = minutes < 10 ? '0'+minutes : minutes;
            document.getElementById("cdSecs").innerText = seconds < 10 ? '0'+seconds : seconds;
        }
    }, 1000);
}

// ------------------------------------
// 📖 КҮНДЕЛІК (Journal)
// ------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const savedJournal = localStorage.getItem('journalData');
    if (savedJournal && document.getElementById("journalList")) {
        document.getElementById("journalList").innerHTML = savedJournal;
    }
});

function addJournal() {
    const text = document.getElementById("journalInput").value;
    if(!text) return;
    
    const list = document.getElementById("journalList");
    const div = document.createElement("div");
    div.className = "journal-entry";
    
    const dateStr = new Date().toLocaleString('kk-KZ');
    
    div.innerHTML = `
        <span class="journal-date">${dateStr}</span>
        <p style="margin:0; color:#fff;">${text.replace(/\n/g, '<br>')}</p>
        <button onclick="this.parentElement.remove(); saveJournal();" style="position:absolute; top:10px; right:10px; padding:0; width:25px; height:25px; background:transparent; color:var(--text-muted); border:none;">🗑</button>
    `;
    
    list.prepend(div);
    document.getElementById("journalInput").value = "";
    saveJournal();
}

function saveJournal() {
    localStorage.setItem('journalData', document.getElementById("journalList").innerHTML);
}

// ==========================================
// САБАҚ КЕСТЕСІ (Weekly Schedule)
// ==========================================
const DAYS = ['Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'];

function loadSchedule() {
    const grid = document.getElementById("weekGrid");
    if (!grid) return;

    const saved = JSON.parse(localStorage.getItem("scheduleData") || "{}");

    grid.innerHTML = "";
    DAYS.forEach(day => {
        const col = document.createElement("div");
        col.className = "week-col";

        col.innerHTML = `<div class="week-col-header"><i class='bx bx-calendar-event'></i><br>${day}</div>`;

        const items = (saved[day] || []).sort((a, b) => a.time.localeCompare(b.time));
        items.forEach((lesson, idx) => {
            const item = document.createElement("div");
            item.className = "sched-item";
            item.innerHTML = `
                <div class="sched-time"><i class='bx bx-time'></i> ${lesson.time}</div>
                <div class="sched-subject">${lesson.subject}</div>
                <div class="sched-room"><i class='bx bx-map'></i> ${lesson.room || 'Аудитория белгісіз'}</div>
                <button class="sched-del" onclick="deleteScheduleItem('${day}', ${idx})"><i class='bx bx-x'></i></button>
            `;
            col.appendChild(item);
        });

        grid.appendChild(col);
    });
}

function addScheduleItem() {
    const day = document.getElementById("schedDay").value;
    const time = document.getElementById("schedTime").value;
    const subject = document.getElementById("schedSubject").value.trim();
    const room = document.getElementById("schedRoom").value.trim();

    if (!time || !subject) {
        showToast("Уақыт пен пән атауын еңгізіңіз!", "error");
        return;
    }

    const saved = JSON.parse(localStorage.getItem("scheduleData") || "{}");
    if (!saved[day]) saved[day] = [];
    saved[day].push({ time, subject, room });
    localStorage.setItem("scheduleData", JSON.stringify(saved));

    document.getElementById("schedTime").value = "";
    document.getElementById("schedSubject").value = "";
    document.getElementById("schedRoom").value = "";

    loadSchedule();
    addXP(3);
    showToast(`${day} күніне "${subject}" сабағы қосылды! +3 XP`);
}

function deleteScheduleItem(day, idx) {
    const saved = JSON.parse(localStorage.getItem("scheduleData") || "{}");
    if (saved[day]) {
        saved[day].splice(idx, 1);
        localStorage.setItem("scheduleData", JSON.stringify(saved));
        loadSchedule();
        showToast("Сабақ жойылды.");
    }
}

// ==========================================
// LIVE STATS (Басты бет жиынтығы)
// ==========================================
function updateHomeStats() {
    // 1. Тапсырма саны
    const taskEl = document.getElementById("stat-tasks");
    if (taskEl) {
        const tasks = document.querySelectorAll(".task-item:not(.completed)").length;
        taskEl.innerText = tasks;
    }

    // 2. Баланс
    const balEl = document.getElementById("stat-balance");
    if (balEl) {
        const bal = parseInt(localStorage.getItem("studentBalance") || "0");
        balEl.innerText = bal.toLocaleString() + " ₸";
        balEl.style.color = bal >= 0 ? "#10b981" : "#ef4444";
    }

    // 3. Емтиханға дейін
    const examEl = document.getElementById("stat-exam");
    if (examEl) {
        const examData = localStorage.getItem("examData");
        if (examData) {
            const { name, date } = JSON.parse(examData);
            const diff = new Date(date) - new Date();
            if (diff > 0) {
                const days = Math.floor(diff / (1000*60*60*24));
                examEl.innerText = days + " күн";
                examEl.title = name;
            } else {
                examEl.innerText = "Өтіп кетті";
            }
        } else {
            examEl.innerText = "—";
        }
    }

    // 4. Флешкарта саны
    const cardEl = document.getElementById("stat-cards");
    if (cardEl) {
        const savedCards = localStorage.getItem("flashcardsData") || "";
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = savedCards;
        const count = tempDiv.querySelectorAll(".flashcard-box").length;
        cardEl.innerText = count;
    }

    // 5. Квесттер мен Жетістіктерді жаңарту
    checkQuests();
    loadAchievements();
    updatePet();
    loadCapsules();
    
    // Сақталған тақырыпты жүктеу
    const savedTheme = localStorage.getItem('appTheme') || 'cyan';
    setTheme(savedTheme);
}

// ------------------------------------
// 🎨 THEME SWITCHER
// ------------------------------------
function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('appTheme', theme);
    showToast(`Тақырып өзгертілді: ${theme}`, 'success');
}

// ------------------------------------
// 🤖 CYBER-PET EVOLUTION
// ------------------------------------
const PET_STAGES = [
    { level: 1, name: 'CyberBot', avatar: '🤖' },
    { level: 5, name: 'Neon Guardian', avatar: '🛡️' },
    { level: 10, name: 'Cyber Knight', avatar: '⚔️' },
    { level: 15, name: 'Alpha Intelligence', avatar: '🧠' },
    { level: 20, name: 'Omega God', avatar: '☄️' }
];

function updatePet() {
    const avatar = document.getElementById("petAvatar");
    const name = document.getElementById("petName");
    if (!avatar || !name) return;

    let stage = PET_STAGES[0];
    PET_STAGES.forEach(s => {
        if (studentLevel >= s.level) stage = s;
    });

    // Арнайы сатып алынған skin-ді тексеру
    const customSkin = localStorage.getItem("customPetSkin");
    avatar.innerText = customSkin || stage.avatar;
    name.innerText = `${stage.name} Lvl ${studentLevel}`;
}

function buySkin(emoji) {
    if (studyCoins >= 50) {
        studyCoins -= 50;
        localStorage.setItem("studyCoins", studyCoins);
        localStorage.setItem("customPetSkin", emoji);
        updatePet();
        updateHomeStats();
        showToast("Құттықтаймыз! Жаңа skin орнатылды. -50 SC", "success");
    } else {
        showToast("SC тиындары жеткіліксіз! (Керек: 50 SC)", "error");
    }
}

// ------------------------------------
// 🧘‍♂️ DEEP FOCUS (ZEN MODE)
// ------------------------------------
let zenInterval;
function toggleZen(enable) {
    const overlay = document.getElementById("zenOverlay");
    if (enable) {
        overlay.style.display = 'flex';
        startZenTimer();
        showToast("Deep Focus режимі қосылды. Барлық артық ақпарат жасырылды.", "success");
    } else {
        overlay.style.display = 'none';
        clearInterval(zenInterval);
    }
}

function startZenTimer() {
    let seconds = 25 * 60;
    const display = document.getElementById("zenTimer");
    const status = document.getElementById("zenStatus");
    
    clearInterval(zenInterval);
    zenInterval = setInterval(() => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        display.innerText = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        
        // Тыныс алу анимациясы мәтіні
        if (seconds % 10 > 5) status.innerText = "Дем алыңыз... (Inhale)";
        else status.innerText = "Дем шығарыңыз... (Exhale)";

        if (seconds <= 0) {
            clearInterval(zenInterval);
            toggleZen(false);
            addXP(100);
            showToast("Керемет! 25 минуттық Deep Focus аяқталды. +100 XP", "success");
        }
        seconds--;
    }, 1000);
}

// ------------------------------------
// ⏳ TIME CAPSULE
// ------------------------------------
function saveCapsule() {
    const text = document.getElementById("capsuleText").value;
    const date = document.getElementById("capsuleUnlockDate").value;
    
    if (!text || !date) {
        showToast("Мәтінді және ашылатын күнді таңдаңыз!", "error");
        return;
    }

    const capsules = JSON.parse(localStorage.getItem('timeCapsules') || "[]");
    capsules.push({ text, date, id: Date.now() });
    localStorage.setItem('timeCapsules', JSON.stringify(capsules));
    
    document.getElementById("capsuleText").value = "";
    showToast("Капсула құлыпталды! Ол тек таңдалған күні ашылады.", "success");
    loadCapsules();
}

function loadCapsules() {
    const list = document.getElementById("capsuleList");
    if (!list) return;

    list.innerHTML = "";
    const capsules = JSON.parse(localStorage.getItem('timeCapsules') || "[]");
    const now = new Date();

    capsules.forEach(cap => {
        const unlockDate = new Date(cap.date);
        const isLocked = unlockDate > now;
        
        const div = document.createElement("div");
        div.className = `capsule-card ${isLocked ? 'locked' : ''}`;
        
        if (isLocked) {
            div.innerHTML = `
                <div class="capsule-lock"><i class='bx bxs-lock-alt'></i></div>
                <p style="margin-top: 2rem;">Ашылу күні: <b>${cap.date}</b></p>
                <div style="font-size: 0.8rem; color: var(--neon-secondary);">Болашаққа хат...</div>
            `;
        } else {
            div.innerHTML = `
                <div style="color: var(--neon-primary); font-weight: bold; margin-bottom: 10px;">🔓 Капсула ашылды!</div>
                <p>${cap.text}</p>
                <button onclick="deleteCapsule(${cap.id})" style="background:transparent; color:var(--danger); font-size:0.8rem;">Жою</button>
            `;
        }
        list.appendChild(div);
    });
}

function deleteCapsule(id) {
    let capsules = JSON.parse(localStorage.getItem('timeCapsules') || "[]");
    capsules = capsules.filter(c => c.id !== id);
    localStorage.setItem('timeCapsules', JSON.stringify(capsules));
    loadCapsules();
}

// ------------------------------------
// 🔊 FOCUS ДЫБЫСТАР (Ambient Mixer)
// ------------------------------------
const ambientSounds = {
    rain: new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3'), // Placeholder, нақты дыбыстар керек
    cafe: new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'),
    fire: new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'),
    forest: new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3')
};

// Барлық дыбыстарды циклге (loop) қою
Object.values(ambientSounds).forEach(audio => {
    audio.loop = true;
});

function setAmbient(type, volume) {
    const audio = ambientSounds[type];
    if (!audio) return;
    
    if (volume > 0) {
        if (audio.paused) audio.play();
        audio.volume = volume;
    } else {
        audio.pause();
    }
}

// ------------------------------------
// 🏆 ЖЕТІСТІКТЕР ЖҮЙЕСІ (Achievements)
// ------------------------------------
const BADGES = [
    { id: 'first_task', title: 'Алғашқы қадам', desc: '1 тапсырма орындалды', icon: 'bx-medal', condition: () => true },
    { id: 'level_5', title: 'Тәжірибелі студент', desc: '5-деңгейге жеттіңіз', icon: 'bx-crown', condition: () => false },
    { id: 'finance_master', title: 'Экономист', desc: 'Баланс 50,000 ₸ асты', icon: 'bx-money-withdraw', condition: () => false },
];

function loadAchievements() {
    const list = document.getElementById("achievementsList");
    if (!list) return;
    list.innerHTML = "";
    const unlocked = JSON.parse(localStorage.getItem('unlockedBadges') || "[]");
    BADGES.forEach(badge => {
        const isUnlocked = unlocked.includes(badge.id);
        const div = document.createElement("div");
        div.className = `badge-box ${isUnlocked ? 'unlocked' : ''}`;
        div.innerHTML = `<i class='bx ${badge.icon}'></i><div class="badge-title">${badge.title}</div><div class="badge-desc">${isUnlocked ? badge.desc : 'Құлыпталған'}</div>`;
        list.appendChild(div);
    });
}

function unlockBadge(id) {
    const unlocked = JSON.parse(localStorage.getItem('unlockedBadges') || "[]");
    if (!unlocked.includes(id)) {
        unlocked.push(id);
        localStorage.setItem('unlockedBadges', JSON.stringify(unlocked));
        const badge = BADGES.find(b => b.id === id);
        if (badge) showToast(`🏆 Жетістік ашылды: ${badge.title}`, 'success');
        loadAchievements();
        addXP(50);
    }
}

// 🎯 КӨНДЕЛІКТІ КВЕСТТЕР
function checkQuests() {
    const qTask = document.getElementById("q-task");
    const qFinance = document.getElementById("q-finance");
    if (!qTask) return;
    const completedTasks = document.querySelectorAll(".task-item.completed").length;
    if (completedTasks >= 3) qTask.classList.add("completed");
    const financeCount = document.getElementById("financeList")?.children.length || 0;
    if (financeCount > 0) qFinance.classList.add("completed");
}

async function processAIStudy(mode) {
    const input = document.getElementById("aiStudyInput").value.trim();
    if (!input) return showToast("Алдымен мәтінді қойыңыз!", "error");
    const output = document.getElementById("aiStudyOutput");
    const content = document.getElementById("aiStudyContent");
    output.style.display = "block";
    content.innerHTML = '<div class="loading-dots">AI ойланып жатыр...<span>.</span><span>.</span><span>.</span></div>';
    setTimeout(() => {
        content.innerHTML = `<h3>Талдау нәтижесі:</h3><p>Мәтін сәтті өңделді. Режим: ${mode}.</p>`;
    }, 1500);
}

// ==========================================
// MOOD TRACKER
// ==========================================
function setMood(mood) {
    const moods = {
        'happy': 'Керемет! Осылай жалғастырыңыз! 😊',
        'neutral': 'Жақсы, сабаққа кірісейік. 😐',
        'sad': 'Көңіл-күйіңіз түспесін, бәрі жақсы болады! 😔',
        'productive': 'Күшті! Бүгін көп нәрсе тындырасыз! 🔥',
        'tired': 'Кішкене демалып алғаныңыз жөн болар. 😫'
    };
    
    const status = document.getElementById('moodStatus');
    if (status) status.innerText = moods[mood];
    localStorage.setItem('userMood', mood);
    
    // Барлық батырмалардан active класын алып тастау
    document.querySelectorAll('.mood-options button').forEach(btn => btn.classList.remove('active'));
    // Таңдалған батырмаға қосу (егер ол event арқылы шақырылса)
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    
    showToast("Көңіл-күй сақталды!");
}

// ==========================================
// BACKGROUND PARTICLES
// ==========================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        
        const size = Math.random() * 5 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 10 + 10) + 's';
        p.style.animationDelay = (Math.random() * 20) + 's';
        
        container.appendChild(p);
    }
}

// Басты бет виджеттерін жаңарту (SC мен Mood-ты қосамыз)
const oldUpdateHomeStats = window.updateHomeStats;
window.updateHomeStats = function() {
    if (typeof oldUpdateHomeStats === 'function') oldUpdateHomeStats();
    
    const coinsEl = document.getElementById("studyCoins");
    if (coinsEl) coinsEl.innerText = studyCoins;

    const savedMood = localStorage.getItem('userMood');
    if (savedMood && document.getElementById('moodStatus')) {
        const moods = {
            'happy': 'Керемет! Осылай жалғастырыңыз! 😊',
            'neutral': 'Жақсы, сабаққа кірісейік. 😐',
            'sad': 'Көңіл-күйіңіз түспесін, бәрі жақсы болады! 😔',
            'productive': 'Күшті! Бүгін көп нәрсе тындырасыз! 🔥',
            'tired': 'Кішкене демалып алғаныңыз жөн болар. 😫'
        };
        document.getElementById('moodStatus').innerText = "Бүгін: " + moods[savedMood];
    }
};

// ==========================================
// AI STUDY HUB LOGIC
// ==========================================
function processAIStudy(type) {
    const input = document.getElementById("aiStudyInput").value.trim();
    const output = document.getElementById("aiStudyOutput");
    const content = document.getElementById("aiStudyContent");
    
    if (!input) {
        showToast("Алдымен мәтінді енгізіңіз!", "error");
        return;
    }

    output.style.display = "block";
    content.innerHTML = `<div style="text-align:center;"><i class='bx bx-loader-alt bx-spin' style="font-size:2rem; color:var(--neon-cyan);"></i><br>AI талдап жатыр...</div>`;

    setTimeout(() => {
        let resultHTML = "";
        
        if (type === 'summary') {
            // Қысқаша мазмұн (алғашқы бірнеше сөйлем және негізгі түйін)
            const sentences = input.split(/[.!?]+/);
            const summary = sentences.slice(0, Math.min(sentences.length, 3)).join(". ") + "...";
            resultHTML = `
                <h4 style="color:var(--neon-cyan); margin-bottom:1rem;"><i class='bx bx-check-double'></i> Түйіндеме:</h4>
                <p>${summary}</p>
                <div style="margin-top:1rem; padding:1rem; background:rgba(0,242,254,0.05); border-left:3px solid var(--neon-cyan);">
                    <b>AI Кеңесі:</b> Бұл мәтіндегі басты ақпаратты есте сақтау үшін оны 3 рет қайталап оқып, Pomodoro таймерін қолданыңыз.
                </div>
            `;
        } else if (type === 'quiz') {
            // Тест жасау (сөйлемдерді сұраққа айналдыру)
            const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 15);
            resultHTML = `<h4 style="color:var(--neon-pink); margin-bottom:1rem;"><i class='bx bx-help-circle'></i> Генерацияланған тест:</h4>`;
            
            sentences.slice(0, 3).forEach((s, i) => {
                const words = s.trim().split(" ");
                const hiddenWord = words[Math.floor(words.length / 2)];
                const question = s.replace(hiddenWord, "_______");
                
                resultHTML += `
                    <div class="ai-quiz-q">
                        <b>Сұрақ ${i+1}:</b> ${question}?<br>
                        <small style="color:var(--text-muted); margin-top:5px; display:block;">Жауабы: ${hiddenWord}</small>
                    </div>
                `;
            });
        } else if (type === 'cards') {
            // Флешкарталар (үтір немесе нүкте бойынша бөлу)
            const parts = input.split(/[.,]+/).filter(p => p.trim().length > 5);
            resultHTML = `<h4 style="color:#f59e0b; margin-bottom:1rem;"><i class='bx bx-collection'></i> Жаңа флешкарталар:</h4>`;
            
            parts.slice(0, 5).forEach((p, i) => {
                resultHTML += `
                    <div class="ai-card-item">
                        <i class='bx bx-chevron-right' style="color:#f59e0b;"></i> ${p.trim()}
                    </div>
                `;
            });
            resultHTML += `<button onclick="showToast('Флешкарталар бөліміне қосылды! (Simulated)')" style="margin-top:10px; padding:0.5rem; font-size:0.9rem;">Барлығын сақтау</button>`;
        }
        
        content.innerHTML = resultHTML;
        addXP(20);
        showToast("AI Талдау аяқталды! +20 XP", "success");
    }, 1500);
}

// ==========================================
// 🗺️ AI ROADMAP DESIGNER LOGIC
// ==========================================
function generateRoadmap() {
    const input = document.getElementById("roadmapInput").value.trim();
    if (!input) {
        showToast("Тақырыпты енгізіңіз!", "error");
        return;
    }

    const canvas = document.getElementById("roadmapCanvas");
    const ctx = canvas.getContext("2d");
    const container = document.getElementById("roadmapContainer");
    
    // Canvas өлшемін реттеу
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    showToast("Roadmap құрылуда...", "success");
    
    setTimeout(() => {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const nodes = [input, "Негіздер", "Тәжірибе", "Орта деңгей", "Жоба жасау", "Профи"];
        
        ctx.strokeStyle = "#00f2fe";
        ctx.lineWidth = 2;
        ctx.font = "bold 14px Rubik";
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";

        nodes.forEach((node, i) => {
            const angle = (i / (nodes.length - 1)) * Math.PI - Math.PI/2;
            const dist = i === 0 ? 0 : 120;
            const x = centerX + Math.cos(angle) * dist;
            const y = centerY + Math.sin(angle) * dist;

            // Сызықтар
            if (i > 0) {
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(x, y);
                ctx.stroke();
            }

            // Түйіндер
            ctx.beginPath();
            ctx.arc(x, y, 40, 0, Math.PI * 2);
            ctx.fillStyle = i === 0 ? "rgba(0, 242, 254, 0.3)" : "rgba(232, 28, 255, 0.2)";
            ctx.fill();
            ctx.strokeStyle = i === 0 ? "#00f2fe" : "#e81cff";
            ctx.stroke();
            
            ctx.fillStyle = "#fff";
            ctx.fillText(node, x, y + 5);
        });
        
        addXP(30);
    }, 1000);
}

// ==========================================
// 🕹️ CYBER-JUMP ARCADE LOGIC
// ==========================================
let gameActive = false;
let gameScore = 0;
let jumping = false;
let gameLoopInterval;

function startGame() {
    if (gameActive) return;
    gameActive = true;
    gameScore = 0;
    document.getElementById("gameScore").innerText = "0";
    document.getElementById("gameMsg").style.display = "none";
    document.getElementById("gameStartBtn").disabled = true;
    
    const obstacle = document.getElementById("gameObstacle");
    let obstaclePos = -50;
    
    gameLoopInterval = setInterval(() => {
        obstaclePos += 5 + (gameScore / 5); // Жылдамдық біртіндеп артады
        if (obstaclePos > 650) {
            obstaclePos = -50;
            gameScore++;
            document.getElementById("gameScore").innerText = gameScore;
        }
        obstacle.style.right = obstaclePos + "px";

        // Collision Detection
        const pet = document.getElementById("gamePet");
        const petBottom = parseInt(window.getComputedStyle(pet).getPropertyValue("bottom"));
        
        if (obstaclePos > 500 && obstaclePos < 550 && petBottom < 60) {
            gameOver();
        }
    }, 20);
}

function gameJump() {
    if (!gameActive || jumping) return;
    jumping = true;
    const pet = document.getElementById("gamePet");
    pet.style.bottom = "120px";
    setTimeout(() => {
        pet.style.bottom = "20px";
        setTimeout(() => { jumping = false; }, 300);
    }, 300);
}

function gameOver() {
    gameActive = false;
    clearInterval(gameLoopInterval);
    document.getElementById("gameMsg").style.display = "block";
    document.getElementById("gameMsg").innerText = `GAME OVER! Ұпай: ${gameScore}`;
    document.getElementById("gameStartBtn").disabled = false;
    
    // Сыйлықақы
    const reward = Math.floor(gameScore / 10);
    if (reward > 0) {
        addSC(reward);
        showToast(`Ойын аяқталды! +${reward} SC жинадыңыз!`, "success");
    }
}

// ==========================================
// 🕹️ CYBER ARCADE HUB LOGIC
// ==========================================
function showGame(gameId) {
    document.querySelectorAll('.game-container-box').forEach(box => box.style.display = 'none');
    document.getElementById('game-' + gameId).style.display = 'block';
    document.querySelectorAll('.game-nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Stop other games if running
    gameActive = false;
    clearInterval(gameLoopInterval);
    clearInterval(snakeInterval);
}

// --- CYBER SNAKE ---
let snake = [{x: 10, y: 10}];
let food = {x: 5, y: 5};
let dx = 1, dy = 0;
let snakeInterval;

function startSnakeGame() {
    const canvas = document.getElementById("snakeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    snake = [{x: 10, y: 10}];
    dx = 1; dy = 0;
    spawnFood();
    clearInterval(snakeInterval);
    
    snakeInterval = setInterval(() => {
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        
        // Wall collision
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 15) {
            endSnakeGame(); return;
        }
        
        // Self collision
        if (snake.some(p => p.x === head.x && p.y === head.y)) {
            endSnakeGame(); return;
        }
        
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            addSC(2);
            spawnFood();
        } else {
            snake.pop();
        }
        
        // Draw
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, 400, 300);
        
        ctx.fillStyle = "#00f2fe";
        snake.forEach(p => ctx.fillRect(p.x * 20, p.y * 20, 18, 18));
        
        ctx.fillStyle = "#e81cff";
        ctx.fillRect(food.x * 20, food.y * 20, 18, 18);
    }, 150);
}

function spawnFood() {
    food = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 15) };
}

function changeSnakeDir(dir) {
    if (dir === 'up' && dy === 0) { dx = 0; dy = -1; }
    if (dir === 'down' && dy === 0) { dx = 0; dy = 1; }
    if (dir === 'left' && dx === 0) { dx = -1; dy = 0; }
    if (dir === 'right' && dx === 0) { dx = 1; dy = 0; }
}

function endSnakeGame() {
    clearInterval(snakeInterval);
    showToast("Ойын аяқталды!", "error");
}

// --- MEMORY MATCH ---
const memoryEmojis = ["💻", "🧠", "📚", "🚀", "🎓", "🧪", "🎨", "🌍"];
let memoryCards = [];
let flippedCards = [];
let matchedCount = 0;

function startMemoryGame() {
    const board = document.getElementById("memoryBoard");
    board.innerHTML = "";
    matchedCount = 0;
    flippedCards = [];
    
    memoryCards = [...memoryEmojis, ...memoryEmojis]
        .sort(() => Math.random() - 0.5);
        
    memoryCards.forEach((emoji, index) => {
        const card = document.createElement("div");
        card.className = "memory-card";
        card.dataset.index = index;
        card.onclick = () => flipCard(card, emoji);
        board.appendChild(card);
    });
}

function flipCard(card, emoji) {
    if (flippedCards.length === 2 || card.classList.contains('flipped')) return;
    
    card.innerText = emoji;
    card.classList.add('flipped');
    flippedCards.push({card, emoji});
    
    if (flippedCards.length === 2) {
        if (flippedCards[0].emoji === flippedCards[1].emoji) {
            matchedCount += 2;
            flippedCards = [];
            if (matchedCount === memoryCards.length) {
                addSC(20);
                showToast("Жеңіс! +20 SC жинадыңыз!", "success");
            }
        } else {
            setTimeout(() => {
                flippedCards.forEach(c => {
                    c.card.innerText = "";
                    c.card.classList.remove('flipped');
                });
                flippedCards = [];
            }, 1000);
        }
    }
}

function addSC(amount) {
    studyCoins += amount;
    localStorage.setItem("studyCoins", studyCoins);
    updateHomeStats();
    document.getElementById("currentSC").innerText = studyCoins;
}

// ==========================================
// ⌨️ CYBER TERMINAL LOGIC
// ==========================================
function initTerminal() {
    const termInput = document.getElementById("terminalInput");
    if (!termInput) return;

    termInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const input = termInput.value.trim().toLowerCase();
            if (input) {
                handleTerminalCommand(input);
                termInput.value = "";
            }
        }
    });
}

function toggleTerminal() {
    const term = document.getElementById("cyberTerminal");
    if (!term) return;
    const isHidden = term.style.display === "none";
    term.style.display = isHidden ? "flex" : "none";
    if (isHidden) {
        setTimeout(() => document.getElementById("terminalInput")?.focus(), 50);
    }
}

function handleTerminalCommand(cmd) {
    const output = document.getElementById("terminalOutput");
    const line = document.createElement("div");
    line.innerHTML = `<span style="color:var(--neon-cyan)">> ${cmd}</span>`;
    output.appendChild(line);

    if (cmd === "help") {
        printTerm("Қолжетімді командалар: help, todo, timer, clear, exit, stats, coins");
    } else if (cmd === "clear") {
        output.innerHTML = "<div>[SYSTEM] Терминал тазаланды.</div>";
    } else if (cmd.startsWith("todo ")) {
        const task = cmd.replace("todo ", "");
        printTerm(`Тапсырма қосылды: ${task}`);
        // Мұнда addTask логикасын шақыруға болады
    } else if (cmd === "coins") {
        printTerm(`Сіздің теңгеріміңіз: ${studyCoins} SC`);
    } else if (cmd === "stats") {
        switchTab("stats");
        printTerm("Статистика бөлімі ашылды.");
    } else if (cmd === "exit") {
        toggleTerminal();
    } else {
        printTerm(`Қате команда: '${cmd}'. Көмек үшін 'help' жазыңыз.`, "#ff4b2b");
    }
    output.scrollTop = output.scrollHeight;
}

function printTerm(msg, color = "#fff") {
    const output = document.getElementById("terminalOutput");
    const line = document.createElement("div");
    line.style.color = color;
    line.innerText = `[SYS] ${msg}`;
    output.appendChild(line);
}

// ==========================================
// 🎭 AI PERSONA LOGIC
// ==========================================
let currentPersona = "Стандартты AI";

function setAIPersona(name) {
    currentPersona = name;
    document.getElementById("activePersona").innerText = `Ағымдағы тұлға: ${name}`;
    document.querySelectorAll(".persona-btn").forEach(btn => {
        btn.classList.toggle("active", btn.innerText.includes(name.split(" ")[0]));
    });
    showToast(`${name} режимі қосылды!`, "success");
}

// AI сұрауын жаңартқанда осыны қолдану керек
// Мысалы, processAIStudy ішінде prompt-қа Persona-ны қосамыз

// ==========================================
// 📊 MATRIX HEATMAP LOGIC
// ==========================================
function initMatrixHeatmap() {
    const container = document.getElementById("matrixHeatmap");
    if (!container) return;
    container.innerHTML = "";

    // 30 күнге арналған рандомды деректер (симуляция)
    for (let i = 0; i < 30; i++) {
        const node = document.createElement("div");
        node.className = "heatmap-node";
        if (Math.random() > 0.6) {
            node.classList.add("active");
            node.style.animationDelay = `${Math.random() * 2}s`;
        }
        container.appendChild(node);
    }
}

// Бөлшектерді инициализациялау
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initMatrixHeatmap();
    initTerminal();
    // Алғашқы рет жаңарту
    setTimeout(updateHomeStats, 300);
});