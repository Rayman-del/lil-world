/* ==================================
   НАШ МАЛЕНЬКИЙ МИР 🌿
   Интерактивность и Анимации
================================== */

// ==================================
// 1. КОНФИГУРАЦИЯ И СОСТОЯНИЯ
// ==================================
const STORAGE_KEY = 'littleWorldDeerName';

const fawn = document.getElementById("fawn");
// Fallback на .deer-container, если id="fawnStage" ещё не добавлен в HTML
const stage = document.getElementById("fawnStage") || document.querySelector(".deer-container"); 

let state = "idle";
let busy = false;
let sleepTimer = null;
let idleTimer = null;
let blinkTimer = null;

const allStates = [
    "curious", "sad", "sleeping", "waking", "surprised", 
    "happy", "jump", "landing", "stretch", "playful", 
    "sitting", "lying", "washing", "petted", "wiggle", "blink"
];

// ==================================
// 2. ДВИЖОК АНИМАЦИЙ (Новый)
// ==================================
function clearStates() {
    if (!fawn) return;
    fawn.classList.remove(...allStates);
}

function transition(nextState) {
    clearStates();
    state = nextState;
    if (fawn) fawn.classList.add(nextState);
}

function reset() {
    clearStates();
    state = "idle";
    busy = false;
}

function sequence(actions) {
    if (busy || !fawn) return;
    busy = true;
    let index = 0;

    function next() {
        if (index >= actions.length) {
            reset();
            return;
        }
        const action = actions[index++];
        transition(action.state);
        setTimeout(next, action.duration);
    }
    next();
}

// Сценарии
function jump() { 
    sequence([ 
        { state: "stretch", duration: 450 }, 
        { state: "jump", duration: 1200 }, 
        { state: "landing", duration: 450 } 
    ]); 
}

function happy() { 
    sequence([ 
        { state: "surprised", duration: 350 }, 
        { state: "happy", duration: 1800 } 
    ]); 
}

function washing() { 
    sequence([ 
        { state: "sitting", duration: 500 }, 
        { state: "washing", duration: 2500 }, 
        { state: "sitting", duration: 500 } 
    ]); 
}

function sit() { 
    sequence([ { state: "sitting", duration: 3500 } ]); 
}

function lieDown() { 
    sequence([ 
        { state: "sitting", duration: 700 }, 
        { state: "lying", duration: 4500 } 
    ]); 
}

function stretch() { 
    sequence([ { state: "stretch", duration: 1800 } ]); 
}

function curious() { 
    sequence([ { state: "curious", duration: 2500 } ]); 
}

function wiggle() {
    sequence([ { state: "wiggle", duration: 800 } ]);
}

// Случайные действия в простое
function randomIdle() { 
    if (busy) return;
    const actions = [
        curious, jump, happy, washing, sit, lieDown, stretch, wiggle,
        () => sequence([{ state: "sleeping", duration: 4000 }]),
        () => sequence([{ state: "playful", duration: 1800 }])
    ];
    const chosen = actions[Math.floor(Math.random() * actions.length)];
    chosen();
}

// Моргание
function blink() { 
    if (busy || !fawn) return;
    fawn.classList.add("blink");
    setTimeout(() => {
        fawn.classList.remove("blink");
    }, 140);
}

function scheduleBlink() { 
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(() => {
        blink();
        scheduleBlink();
    }, 2500 + Math.random() * 4000);
}

// Самостоятельная жизнь (таймер бездействия)
function scheduleIdle() { 
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        if (!busy) randomIdle();
        scheduleIdle();
    }, 6500 + Math.random() * 6000);
}

// ==================================
// 3. UI И СООБЩЕНИЯ (Старый, адаптированный)
// ==================================
const petMessages = [
    'Как приятно! ❤️', 'Я так рад, что вы здесь!', 'Мне очень нравится ваше внимание!',
    'Побудьте со мной ещё немного 🌿', 'Вы сделали мой день счастливее!'
];

const feedMessages = [
    'Ммм, как вкусно! 🌿', 'Спасибо за угощение!', 'Я очень люблю свежую зелень!',
    'Теперь у меня много сил!', 'Какой заботливый у меня дом!'
];

function randomMessage(messages) {
    return messages[Math.floor(Math.random() * messages.length)];
}

function getDeerElements() {
    return {
        deerName: document.querySelector('#deerName'),
        petGreeting: document.querySelector('#petGreeting'),
        petMessage: document.querySelector('#petMessage'),
        nameInput: document.querySelector('#nameInput')
    };
}

let bubbleTimer = null;
function showDeerBubble(message) {
    const bubble = document.getElementById('deerBubble');
    if (!bubble) return;
    bubble.textContent = message;
    bubble.classList.add('visible');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
        bubble.classList.remove('visible');
    }, 4500);
}

// ==================================
// 4. ОБРАБОТЧИКИ СОБЫТИЙ (Касания и Мышь)
// ==================================

// Реакция на касание (разные части тела)
if (stage) {
    stage.addEventListener("pointerdown", (event) => { 
        if (busy) return;
        clearTimeout(idleTimer);

        const rect = stage.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const nx = x / rect.width;
        const ny = y / rect.height;

        // Если спит — просыпается
        if (state === "sleeping") {
            showDeerBubble("Ммм? Я проснулся... 👀");
            sequence([
                { state: "waking", duration: 1100 },
                { state: "curious", duration: 1800 }
            ]);
            return;
        }

        // Голова (поглаживание)
        if (ny < 0.52 && nx > 0.25 && nx < 0.75) {
            showDeerBubble("Мурр... то есть, блеять! ❤️");
            sequence([
                { state: "petted", duration: 1200 },
                { state: "happy", duration: 1800 }
            ]);
            return;
        }

        // Туловище (щекотно/игриво)
        if (ny >= 0.45 && ny < 0.8) {
            showDeerBubble("Щекотно! Давай играть! 🌟");
            sequence([
                { state: "surprised", duration: 500 },
                { state: "playful", duration: 1500 }
            ]);
            return;
        }

        // Ножки
        showDeerBubble("Осторожно с ножками! 🦌");
        sequence([
            { state: "curious", duration: 1000 },
            { state: "stretch", duration: 1500 }
        ]);
    });

    // Двойное касание (радость)
    let lastTap = 0;
    stage.addEventListener("pointerup", () => { 
        const now = Date.now();
        if (now - lastTap < 350 && !busy) {
            showDeerBubble("Ура! ❤️");
            happy();
        }
        lastTap = now;
    });

    // Следование взглядом (исправлен синтаксис шаблонных строк)
    stage.addEventListener("pointermove", (event) => { 
        const rect = stage.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const nx = x / rect.width;
        const ny = y / rect.height;

        if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

        const dx = (nx - 0.5) * 4;
        const dy = (ny - 0.35) * 3;

        const eyeL = document.getElementById("eyeL");
        const eyeR = document.getElementById("eyeR");

        if (eyeL && eyeR) {
            eyeL.style.transform = `translate(${dx}px, ${dy}px)`;
            eyeR.style.transform = `translate(${dx}px, ${dy}px)`;
        }
    });

    stage.addEventListener("pointerleave", () => { 
        const eyeL = document.getElementById("eyeL");
        const eyeR = document.getElementById("eyeR");
        if (eyeL) eyeL.style.transform = "";
        if (eyeR) eyeR.style.transform = "";
    });
}

// Реакция на завершение анимации прыжка (приземление)
if (fawn) {
    fawn.addEventListener("animationend", (event) => { 
        if (event.animationName === "fullJump") { 
            fawn.classList.add("landing");
            setTimeout(() => {
                fawn.classList.remove("landing");
            }, 400);
        }
    });
}

// ==================================
// 5. КНОПКИ ИНТЕРФЕЙСА
// ==================================

function petDeer() {
    if (busy) return;
    const { petGreeting, petMessage } = getDeerElements();
    if (petGreeting) petGreeting.textContent = 'Как приятно! ❤️';
    if (petMessage) petMessage.textContent = randomMessage(petMessages);
    
    showDeerBubble("Мне так приятно! ❤️");
    sequence([ 
        { state: "petted", duration: 1200 }, 
        { state: "happy", duration: 1800 } 
    ]);
}

function feedDeer() {
    if (busy) return;
    const { petGreeting, petMessage } = getDeerElements();
    if (petGreeting) petGreeting.textContent = 'Ммм, вкусно! 🌿';
    if (petMessage) petMessage.textContent = randomMessage(feedMessages);
    
    showDeerBubble("Вкусняшка! 🍓");
    sequence([ 
        { state: "surprised", duration: 500 },
        { state: "happy", duration: 1800 } 
    ]);
}

function renameDeer() {
    const { nameInput, deerName, petGreeting, petMessage } = getDeerElements();
    if (!nameInput || !deerName) return;

    const newName = nameInput.value.trim();

    if (!newName) {
        if (petMessage) petMessage.textContent = 'Придумайте мне имя ❤️';
        showDeerBubble("Я хочу имя... 🥺");
        sequence([{ state: "sad", duration: 2500 }]);
        return;
    }

    if (newName.length > 20) {
        if (petMessage) petMessage.textContent = 'Имя должно быть не длиннее 20 символов.';
        showDeerBubble("Так долго? 😲");
        sequence([{ state: "surprised", duration: 2500 }]);
        return;
    }

    deerName.textContent = newName;
    nameInput.value = '';

    try {
        localStorage.setItem(STORAGE_KEY, newName);
    } catch (error) {
        console.warn('Не удалось сохранить имя:', error);
    }

    if (petGreeting) petGreeting.textContent = `Привет! Я ${newName}!`;
    if (petMessage) petMessage.textContent = 'Мне очень нравится моё новое имя! ❤️';

    showDeerBubble(`Теперь меня зовут ${newName}! ❤️`);
    sequence([{ state: "happy", duration: 2000 }]);
}

// ==================================
// 6. НАВИГАЦИЯ И ИНИЦИАЛИЗАЦИЯ
// ==================================

function showPage(pageId, button) {
    const pages = document.querySelectorAll('.page');
    const navItems = document.querySelectorAll('.nav-item');
    const targetPage = document.getElementById(pageId);

    if (!targetPage) return;

    pages.forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');

    navItems.forEach(item => item.classList.remove('active'));
    if (button) button.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadDeerName() {
    const { deerName, petGreeting } = getDeerElements();
    if (!deerName) return;

    try {
        const savedName = localStorage.getItem(STORAGE_KEY);
        if (savedName) {
            deerName.textContent = savedName;
            if (petGreeting) petGreeting.textContent = `Привет! Я ${savedName}!`;
        }
    } catch (error) {
        console.warn('Не удалось загрузить имя:', error);
    }
}

function showWelcomeBubble() {
    setTimeout(() => {
        showDeerBubble(randomMessage([
            'Привет! Я так рад тебя видеть! ❤️',
            'Ура, ты пришёл! 🌿',
            'Я ждал тебя! 🦌',
            'Здравствуй, мой друг! ✨'
        ]));
        if (!busy) {
            sequence([{ state: "happy", duration: 2000 }]);
        }
    }, 800);
}

// ==================================
// 7. ЗАПУСК (DOMContentLoaded)
// ==================================
document.addEventListener('DOMContentLoaded', () => {
    loadDeerName();
    
    const { nameInput } = getDeerElements();
    if (nameInput) {
        nameInput.addEventListener('keydown', event => {
            if (event.key === 'Enter') renameDeer();
        });
    }

    // Запуск автономных систем оленёнка
    scheduleBlink();
    scheduleIdle();
    showWelcomeBubble();

    console.log('Наш маленький мир загружен! 🌿');
});

// Делаем функции доступными для inline-обработчиков в HTML (onclick="...")
window.petDeer = petDeer;
window.feedDeer = feedDeer;
window.renameDeer = renameDeer;
window.showPage = showPage;
