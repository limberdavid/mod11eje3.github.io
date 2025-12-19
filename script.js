const dropzones = document.querySelectorAll('.dropzone');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const resetBtn = document.getElementById('resetBtn');

let draggedItem = null;
let nextId = 1;

/* ================= DRAG ================= */

function initDrag() {
    document.querySelectorAll('.item').forEach(item => {
        item.addEventListener('dragstart', () => {
            draggedItem = item;
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            saveState();
        });
    });
}

dropzones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', () => {
        zone.classList.remove('drag-over');
        if (draggedItem) zone.appendChild(draggedItem);
    });
});

/* ================= CREAR TAREA ================= */

function createTask(text, id) {
    const item = document.createElement('div');
    item.className = 'item';
    item.draggable = true;
    item.dataset.id = id;

    item.innerHTML = `
        <span class="drag">☰</span>
        <span>${text}</span>
    `;
    return item;
}

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;

    const task = createTask(text, nextId++);
    document.getElementById('todo').appendChild(task);
    taskInput.value = '';
    initDrag();
    saveState();
});

/* ================= STORAGE ================= */

function saveState() {
    const state = {};
    dropzones.forEach(zone => {
        state[zone.id] = [...zone.children].map(item => ({
            id: item.dataset.id,
            text: item.innerText
        }));
    });
    localStorage.setItem('limberState', JSON.stringify(state));
}

function loadState() {
    const data = JSON.parse(localStorage.getItem('limberState'));
    if (!data) return;

    dropzones.forEach(zone => zone.innerHTML = '');

    Object.keys(data).forEach(zoneId => {
        const zone = document.getElementById(zoneId);
        data[zoneId].forEach(task => {
            zone.appendChild(createTask(task.text, task.id));
        });
    });
    initDrag();
}

/* ================= RESET ================= */

resetBtn.addEventListener('click', () => {
    localStorage.removeItem('limberState');
    location.reload();
});

/* ================= INIT ================= */

loadState();
initDrag();
console.log('✨ LIMBER listo');
