/* ==================================
   НАШ МАЛЕНЬКИЙ МИР 🌿
   Интерактивность сайта
================================== */

const STORAGE_KEY = 'littleWorldDeerName';

const petMessages = [
    'Как приятно! ❤️',
    'Я так рад, что вы здесь!',
    'Мне очень нравится ваше внимание!',
    'Побудьте со мной ещё немного 🌿',
    'Вы сделали мой день счастливее!'
];

const feedMessages = [
    'Ммм, как вкусно! 🌿',
    'Спасибо за угощение!',
    'Я очень люблю свежую зелень!',
    'Теперь у меня много сил!',
    'Какой заботливый у меня дом!'
];

function randomMessage(messages) {
    return messages[Math.floor(Math.random() * messages.length)];
}

function getDeerElements() {
    return {
        deer: document.querySelector('#deer'),
        babyDeer: document.querySelector('#babyDeer'),
        deerName: document.querySelector('#deerName'),
        petGreeting: document.querySelector('#petGreeting'),
        petMessage: document.querySelector('#petMessage'),
        nameInput: document.querySelector('#nameInput')
    };
}

// ==================================
// ОБЛАЧКО ДИАЛОГА 💬
// ==================================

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
// УПРАВЛЕНИЕ НАСТРОЕНИЯМИ (НОВОЕ)
// ==================================

const deer = document.getElementById("babyDeer");
const moods = ["happy", "sad", "curious", "sleepy", "surprised", "playful"];
let currentMood = "idle";

function setMood(mood) {
    // Удаляем все классы настроений
    deer.classList.remove(...moods);

    if (mood !== "idle") {
        deer.classList.add(mood);
    }

    currentMood = mood;
}

// Реакция на нажатие (клик по оленю)
if (deer) {
    deer.addEventListener("click", () => {
        const randomMood = moods[Math.floor(Math.random() * moods.length)];
        setMood(randomMood);

        // Показываем соответствующее сообщение
        let msg = "";
        if (randomMood === 'happy') msg = "Ура! ❤️";
        else if (randomMood === 'sad') msg = "Не грусти... 🥺";
        else if (randomMood === 'curious') msg = "Что это? 👀";
        else if (randomMood === 'sleepy') msg = "Хочу спать... 😴";
        else if (randomMood === 'surprised') msg = "Ого! 😲";
        else if (randomMood === 'playful') msg = "Давай играть! 🌟";
        
        showDeerBubble(msg || "Привет! 🦌");

        setTimeout(() => {
            setMood("idle");
        }, 2500);
    });
}

// Автоматические движения
function randomBehavior() {
    if (currentMood !== "idle") return;

    const random = Math.random();

    if (random < 0.25) {
        setMood("curious");
        showDeerBubble("Интересно... 👀");
    } else if (random < 0.45) {
        setMood("playful");
        showDeerBubble("Прыг-скок! 🌟");
    } else if (random < 0.60) {
        setMood("happy");
        showDeerBubble("Мне хорошо! ❤️");
    } else if (random < 0.75) {
        setMood("sleepy");
        showDeerBubble("Zzz... 😴");
    }

    setTimeout(() => {
        if (currentMood !== "idle") {
            setMood("idle");
        }
    }, 2500);
}

// Запускаем периодическое изменение поведения
setInterval(randomBehavior, 7000);

// ==================================
// КНОПКИ (Погладить / Покормить)
// ==================================

function petDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) petGreeting.textContent = 'Как приятно! ❤️';
    if (petMessage) petMessage.textContent = randomMessage(petMessages);

    setMood("happy");
    showDeerBubble("Мурр... то есть, блеять! ❤️");

    setTimeout(() => {
        setMood("idle");
    }, 2500);
}

function feedDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) petGreeting.textContent = 'Ммм, вкусно! 🌿';
    if (petMessage) petMessage.textContent = randomMessage(feedMessages);

    setMood("happy");
    showDeerBubble("Вкусняшка! 🍓");

    setTimeout(() => {
        setMood("idle");
    }, 2500);
}

// ==================================
// ИМЯ ОЛЕНЁНКА
// ==================================

function renameDeer() {
    const { nameInput, deerName, petGreeting, petMessage } = getDeerElements();

    if (!nameInput || !deerName) return;

    const newName = nameInput.value.trim();

    if (!newName) {
        if (petMessage) petMessage.textContent = 'Придумайте мне имя ❤️';
        setMood("sad");
        showDeerBubble("Я хочу имя... 🥺");
        setTimeout(() => setMood("idle"), 2500);
        return;
    }

    if (newName.length > 20) {
        if (petMessage) petMessage.textContent = 'Имя должно быть не длиннее 20 символов.';
        setMood("surprised");
        showDeerBubble("Так долго? 😲");
        setTimeout(() => setMood("idle"), 2500);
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

    setMood("happy");
    showDeerBubble(`Теперь меня зовут ${newName}! ❤️`);

    setTimeout(() => {
        setMood("idle");
    }, 2500);
}

// ==================================
// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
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

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ==================================
// ЗАГРУЗКА СОХРАНЁННОГО ИМЕНИ
// ==================================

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

// ==================================
// ПРИВЕТСТВИЕ
// ==================================

function showWelcomeBubble() {
    setTimeout(() => {
        showDeerBubble(randomMessage([
            'Привет! Я так рад тебя видеть! ❤️',
            'Ура, ты пришёл! 🌿',
            'Я ждал тебя! 🦌',
            'Здравствуй, мой друг! ✨'
        ]));
        setMood("happy");
        setTimeout(() => setMood("idle"), 2500);
    }, 800);
}

// ==================================
// ЗАПУСК
// ==================================

document.addEventListener('DOMContentLoaded', () => {
    loadDeerName();
    
    const { nameInput } = getDeerElements();

    if (nameInput) {
        nameInput.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                renameDeer();
            }
        });
    }

    showWelcomeBubble();

    console.log('Наш маленький мир загружен! 🌿');
});

window.petDeer = petDeer;
window.feedDeer = feedDeer;
window.renameDeer = renameDeer;
window.showPage = showPage;
