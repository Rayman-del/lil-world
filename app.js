
/* ==================================
   НАШ МАЛЕНЬКИЙ МИР 🌿
   Интерактивность сайта
================================== */

// Элементы сайта
const deer = document.getElementById('deer');
const deerName = document.getElementById('deerName');
const petGreeting = document.getElementById('petGreeting');
const petMessage = document.getElementById('petMessage');
const nameInput = document.getElementById('nameInput');

// Ключ для сохранения имени
const STORAGE_KEY = 'littleWorldDeerName';

// Сообщения оленёнка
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

// Получение случайного сообщения
function randomMessage(messages) {
    const index = Math.floor(Math.random() * messages.length);
    return messages[index];
}

// ==================================
// ИМЯ ОЛЕНЁНКА
// ==================================

function renameDeer() {
    const newName = nameInput.value.trim();

    if (!newName) {
        petMessage.textContent = 'Придумайте мне имя ❤️';
        return;
    }

    if (newName.length > 20) {
        petMessage.textContent = 'Имя должно быть не длиннее 20 символов.';
        return;
    }

    deerName.textContent = newName;
    nameInput.value = '';

    try {
        localStorage.setItem(STORAGE_KEY, newName);
    } catch (error) {
        console.warn('Не удалось сохранить имя:', error);
    }

    petGreeting.textContent = `Привет! Я ${newName}!`;
    petMessage.textContent = 'Мне очень нравится моё новое имя! ❤️';
}

// ==================================
// ПОГЛАЖИВАНИЕ
// ==================================

function petDeer() {
    petGreeting.textContent = 'Как приятно! ❤️';
    petMessage.textContent = randomMessage(petMessages);

    animateDeer();
}

// ==================================
// КОРМЛЕНИЕ
// ==================================

function feedDeer() {
    petGreeting.textContent = 'Ммм, вкусно! 🌿';
    petMessage.textContent = randomMessage(feedMessages);

    animateDeer();
}

// ==================================
// АНИМАЦИЯ ОЛЕНЁНКА
// ==================================

function animateDeer() {
    const emoji = deer.querySelector('.deer-emoji');

    if (!emoji) return;

    emoji.classList.remove('happy-hop');

    // Перезапуск анимации
    void emoji.offsetWidth;

    emoji.classList.add('happy-hop');
}

// ==================================
// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
// ==================================

function showPage(pageId, button) {
    const pages = document.querySelectorAll('.page');
    const navItems = document.querySelectorAll('.nav-item');

    const targetPage = document.getElementById(pageId);

    if (!targetPage) return;

    // Скрываем все страницы
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Показываем выбранную
    targetPage.classList.add('active');

    // Сбрасываем активное меню
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // Подсвечиваем выбранную кнопку
    if (button) {
        button.classList.add('active');
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ==================================
// СОХРАНЕНИЕ И ВОССТАНОВЛЕНИЕ
// ==================================

function loadDeerName() {
    try {
        const savedName = localStorage.getItem(STORAGE_KEY);

        if (savedName) {
            deerName.textContent = savedName;
            petGreeting.textContent = `Привет! Я ${savedName}!`;
        }
    } catch (error) {
        console.warn('Не удалось загрузить имя:', error);
    }
}

// ==================================
// ЗАПУСК САЙТА
// ==================================

document.addEventListener('DOMContentLoaded', () => {

    // Загружаем сохранённое имя
    loadDeerName();

    // Возможность погладить оленёнка нажатием на него
    deer.addEventListener('click', petDeer);

    // Переименование нажатием Enter
    nameInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            renameDeer();
        }
    });

    console.log('Наш маленький мир загружен! 🌿');

});
