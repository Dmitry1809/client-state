const editor = document.getElementById('editor');
        const clearBtn = document.getElementById('clearBtn');

        // Загрузка сохраненного текста
        editor.value = localStorage.getItem('savedText') || '';

        // Сохранение при вводе
        editor.addEventListener('input', () => {
            localStorage.setItem('savedText', editor.value);
        });

        // Очистка по нажатию кнопки
        clearBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите удалить весь текст?')) {
                editor.value = ''; // Очищаем поле
                localStorage.removeItem('savedText'); // Удаляем данные из хранилища
            }
        });

        