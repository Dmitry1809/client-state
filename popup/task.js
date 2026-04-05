const modal = document.getElementById('subscribe-modal');
const closeBtn = document.querySelector('.modal__close_times');

// Функция получения куки
function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}

// 1. Проверка: если куки НЕТ, добавляем класс активности
if (!getCookie('modal_closed')) {
    modal.classList.add('modal_active');
}

// 2. Логика закрытия
closeBtn.addEventListener('click', () => {
    // Убираем класс (окно исчезает)
    modal.classList.remove('modal_active');

    // 3. Устанавливаем куку, чтобы больше не показывать
    document.cookie = "modal_closed=true; path=/; max-age=31536000";
});

