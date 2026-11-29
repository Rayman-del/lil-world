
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
        emoji: document.querySelector('.deer-emoji'),
        deerName: document.querySelector('#deerName'),
        petGreeting: document.querySelector('#petGreeting'),
        petMessage: document.querySelector('#petMessage'),
        nameInput: document.querySelector('#nameInput')
    };
}

// ==================================
// АНИМАЦИЯ ОЛЕНЁНКА
// ==================================

function animateDeer() {
    const emoji = document.querySelector('.deer-emoji');

    if (!emoji) {
        console.warn('Не найден элемент .deer-emoji');
        return;
    }

    // Удаляем класс, чтобы повторное нажатие
    // тоже запускало анимацию с самого начала
    emoji.classList.remove('happy-hop');

    void emoji.offsetWidth;

    emoji.classList.add('happy-hop');

    emoji.addEventListener('animationend', () => {
        emoji.classList.remove('happy-hop');
    }, { once: true });
}

// ==================================
// ПОГЛАЖИВАНИЕ
// ==================================

function petDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) petGreeting.textContent = 'Как приятно! ❤️';
    if (petMessage) petMessage.textContent = randomMessage(petMessages);

    animateDeer();
}

// ==================================
// КОРМЛЕНИЕ
// ==================================

function feedDeer() {
    const { petGreeting, petMessage } = getDeerElements();

    if (petGreeting) petGreeting.textContent = 'Ммм, вкусно! 🌿';
    if (petMessage) petMessage.textContent = randomMessage(feedMessages);

    animateDeer();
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

    animateDeer();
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
// ЗАПУСК
// ==================================

document.addEventListener('DOMContentLoaded', () => {
    loadDeerName();

    const { deer, emoji, nameInput } = getDeerElements();

    // Нажатие на оленёнка
    const clickTarget = deer || emoji;

    if (clickTarget) {
        clickTarget.addEventListener('click', petDeer);
    }

    // Enter в поле имени
    if (nameInput) {
        nameInput.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                renameDeer();
            }
        });
    }

    console.log('Наш маленький мир загружен! 🌿');
});

// Делаем функции доступными для onclick в HTML
window.petDeer = petDeer;
window.feedDeer = feedDeer;
window.renameDeer = renameDeer;
window.showPage = showPage;
