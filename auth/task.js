const signinBlock = document.getElementById('signin');
const welcomeBlock = document.getElementById('welcome');
const userIdSpan = document.getElementById('user_id');
const signinForm = document.getElementById('signin__form');

// Функция переключения интерфейса
const showWelcome = (id) => {
    signinBlock.classList.remove('signin_active');
    welcomeBlock.classList.add('welcome_active');
    userIdSpan.textContent = id;

    // Ищем кнопку выхода именно в момент показа приветствия
    const logoutBtn = document.getElementById('logout__btn');
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            localStorage.removeItem('user_id'); // Удаляем данные
            location.reload(); // Перезагружаем страницу для возврата к форме
        };
    }
};

// 1. Проверка при загрузке
const savedId = localStorage.getItem('user_id');
if (savedId) {
    showWelcome(savedId);
} else {
    signinBlock.classList.add('signin_active');
}

// 2. Обработчик отправки формы
signinForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(signinForm);

    fetch(signinForm.action, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem('user_id', data.user_id);
            showWelcome(data.user_id);
        } else {
            alert('Неверный логин/пароль');
            signinForm.reset();
        }
    })
    .catch(error => console.error('Ошибка:', error));
});