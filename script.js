const translations = {
    ar: {
        title: "مدير المهام", placeholder: "ما هي مهمتك القادمة؟", add: "إضافة المهمة",
        start: "البداية:", end: "النهاية:", low: "منخفضة", medium: "متوسطة",
        high: "عالية", edit: "edit", del: "delete", copyright: "جميع الحقوق محفوظة",
        editPrompt: "تعديل المهمة:"
    },
    en: {
        title: "Task Manager", placeholder: "What is your next task?", add: "Add Task",
        start: "Start:", end: "End:", low: "Low", medium: "Medium",
        high: "High", edit: "edit", del: "delete", copyright: "All Rights Reserved",
        editPrompt: "Edit task:"
    }
};

let tasks = JSON.parse(localStorage.getItem('tasks_google_style')) || [];
let currentLang = 'ar';

const taskList = document.getElementById('task-list');
const addBtn = document.getElementById('add-btn');
const langBtn = document.getElementById('lang-toggle');
const themeBtn = document.getElementById('theme-toggle');

function saveAndRender() {
    localStorage.setItem('tasks_google_style', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const pKey = task.priority || 'medium';
        const pText = translations[currentLang][pKey];

        const li = document.createElement('li');
        li.className = pKey;
        li.innerHTML = `
            <div class="task-header">
                <span class="task-title">${task.text}</span>
                <div class="actions">
                    <button onclick="editTask(${index})" title="Edit"><span class="material-icons-round edit-icon">edit</span></button>
                    <button onclick="deleteTask(${index})" title="Delete"><span class="material-icons-round delete-icon">delete_outline</span></button>
                </div>
            </div>
            <div class="task-meta">
                <span style="display:flex; align-items:center; gap:4px">
                    <span class="material-icons-round" style="font-size:16px">event</span>
                    ${task.start} ⮕ ${task.end}
                </span>
                <span><strong>${pText}</strong></span>
            </div>
        `;
        taskList.appendChild(li);
    });
    updateFooter();
}

addBtn.onclick = () => {
    const input = document.getElementById('task-input');
    if (!input.value.trim()) return;

    tasks.push({
        text: input.value,
        priority: document.getElementById('priority-input').value,
        start: document.getElementById('start-date').value,
        end: document.getElementById('end-date').value
    });

    saveAndRender();
    input.value = '';
    input.focus();
};

window.deleteTask = (i) => { tasks.splice(i, 1); saveAndRender(); };
window.editTask = (i) => {
    const newVal = prompt(translations[currentLang].editPrompt, tasks[i].text);
    if (newVal) { tasks[i].text = newVal; saveAndRender(); }
};

langBtn.onclick = () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    const t = translations[currentLang];
    document.getElementById('app-title').textContent = t.title;
    document.getElementById('task-input').placeholder = t.placeholder;
    document.getElementById('add-text').textContent = t.add;
    document.getElementById('lbl-start').textContent = t.start;
    document.getElementById('lbl-end').textContent = t.end;
    document.getElementById('opt-low').textContent = t.low;
    document.getElementById('opt-med').textContent = t.medium;
    document.getElementById('opt-high').textContent = t.high;
    langBtn.textContent = currentLang === 'ar' ? 'English' : 'العربية';
    
    renderTasks();
};

themeBtn.onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.querySelector('.material-icons-round').textContent = isDark ? 'dark_mode' : 'light_mode';
};

function updateFooter() {
    const year = new Date().getFullYear();
    const copyright = document.getElementById('copyright');
    if (currentLang === 'ar') {
        copyright.style.flexDirection = 'row-reverse';
        copyright.innerHTML = `<span>©</span> <span>${year}</span> <span>${translations.ar.copyright}</span>`;
    } else {
        copyright.style.flexDirection = 'row';
        copyright.innerHTML = `<span>©</span> <span>${year}</span> <span>${translations.en.copyright}</span>`;
    }
}

function setDefaultInputs() {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0];
    document.getElementById('start-date').value = today;
    document.getElementById('end-date').value = tomorrow;
    document.getElementById('task-input').focus();
}

window.onload = () => {
    renderTasks();
    setDefaultInputs();
};
