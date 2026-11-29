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

// Находим элементы страницы
function getDeerElements() {
    return {
        deer: document.querySelector('#deer'),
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
// УПРАВЛЕНИЕ ЭМОЦИЯМИ ОЛЕНЁНКА ❤️
// ==================================

let emotionTimer = null;

// Сбрасываем все эмоции и возвращаем спокойное состояние
function resetDeerEmotion() {
    const deer = document.getElementById('deer');
    if (!deer) return;

    deer.classList.remove('deer--happy', 'deer--sad', 'deer--eating');
}

// Устанавливаем эмоцию на время (в миллисекундах)
function setDeerEmotion(emotion, duration = 3500) {
    const deer = document.getElementById('deer');
    if (!deer) return;

    resetDeerEmotion();
    deer.classList.add('deer--' + emotion);

    clearTimeout(emotionTimer);
    emotionTimer = setTimeout(() => {
        resetDeerEmotion();
    }, duration);
}

// ==================================
// АНИМАЦИЯ ПРЫЖКА
// ==================================

function animateDeer() {
    const deer = document.getElementById('deer');

    if (!deer) {
        console.warn('Не найден элемент #deer');
        return;
    }

    deer.classList.remove('deer--hop');
    void deer.offsetWidth;
    deer.classList.add('deer--hop');

    deer.addEventListener('animationend', () => {
        deer.classList.remove('deer--hop');
    }, { once: true });
}

// ==================================
// ПОГЛАЖИВАНИЕ
// ==================================

function petDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) {
        petGreeting.textContent = 'Как приятно! ❤️';
    }

    if (petMessage) {
        petMessage.textContent = randomMessage(petMessages);
    }

    // Показываем эмоцию счастья
    setDeerEmotion('happy', 3500);

    // Прыжок
    animateDeer();

    // Облачко с репликой
    showDeerBubble(randomMessage([
        'Ой, щекотно! ❤️',
        'Мне так нравится, когда ты рядом!',
        'Погладь меня ещё немножко!',
        'Ты мой любимый человек!',
        'Хи-хи! Я очень рад!'
    ]));
}

// ==================================
// КОРМЛЕНИЕ
// ==================================

function feedDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) {
        petGreeting.textContent = 'Ммм, вкусно! 🌿';
    }

    if (petMessage) {
        petMessage.textContent = randomMessage(feedMessages);
    }

    // Показываем эмоцию кормления (с ягодкой)
    setDeerEmotion('eating', 4000);

    // Прыжок
    animateDeer();

    // Облачко с репликой
    showDeerBubble(randomMessage([
        'Ммм! Как вкусно! 🍓',
        'Спасибо за ягодки!',
        'Можно мне ещё орешек?',
        'Я так люблю твои угощения!',
        'Теперь у меня много сил!'
    ]));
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
        return;
    }

    if (newName.length > 20) {
        if (petMessage) petMessage.textContent = 'Имя должно быть не длиннее 20 символов.';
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

    // Показываем радость от нового имени
    setDeerEmotion('happy', 3500);
    animateDeer();

    showDeerBubble(`Теперь меня зовут ${newName}! ❤️`);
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
// ПРИВЕТСТВИЕ ПРИ ЗАГРУЗКЕ
// ==================================

function showWelcomeBubble() {
    setTimeout(() => {
        showDeerBubble(randomMessage([
            'Привет! Я так рад тебя видеть! ❤️',
            'Ура, ты пришёл! 🌿',
            'Я ждал тебя! 🦌',
            'Здравствуй, мой друг! ✨'
        ]));
    }, 800);
}

// ==================================
// ЗАПУСК
// ==================================

document.addEventListener('DOMContentLoaded', () => {
    loadDeerName();

    const { deer, nameInput } = getDeerElements();

    // Нажатие на оленёнка = погладить
    if (deer) {
        deer.addEventListener('click', petDeer);
    }

    // Enter в поле имени
    if (nameInput) {
        nameInput.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                renameDeer();
            }
        });
    }

    // Приветственное облачко при загрузке
    showWelcomeBubble();

    console.log('Наш маленький мир загружен! 🌿');
});

// Делаем функции доступными для onclick в HTML
window.petDeer = petDeer;
window.feedDeer = feedDeer;
window.renameDeer = renameDeer;
window.showPage = showPage;
