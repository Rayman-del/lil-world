function showPage(pageId, button) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    button.classList.add('active');
}


function petDeer() {

    document.getElementById('petGreeting').textContent =
        'Как приятно! ♡';

    document.getElementById('petMessage').textContent =
        'Оленёнок довольно машет хвостиком.';

    const deer = document.querySelector('.deer-emoji');

    deer.style.transform = 'scale(1.15) rotate(-5deg)';

    setTimeout(() => {
        deer.style.transform = '';
    }, 500);
}


function feedDeer() {

    document.getElementById('petGreeting').textContent =
        'Как вкусно! 🌿';

    document.getElementById('petMessage').textContent =
        'Оленёнок с удовольствием поел.';

}


function renameDeer() {

    const input = document.getElementById('nameInput');

    const name = input.value.trim();

    if (name.length === 0) {
        alert('Сначала придумайте имя!');
        return;
    }

    document.getElementById('deerName').textContent = name;

    document.getElementById('petGreeting').textContent =
        'Теперь я ' + name + '! ♡';

    input.value = '';

}
