document.addEventListener('DOMContentLoaded', function() {
    // Находим все навигации вкладок на странице
    const tabNavigations = document.querySelectorAll('.tab__navigation');

    // Обрабатываем каждую навигацию
    tabNavigations.forEach(tabNavigation => {
        const tabs = tabNavigation.querySelectorAll('.tab');
        const tabContents = tabNavigation.nextElementSibling.querySelectorAll('.tab__content');

        // Добавляем обработчики событий для каждой вкладки
        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                // Убираем активный класс у всех вкладок и содержимого
                tabs.forEach(t => t.classList.remove('tab_active'));
                tabContents.forEach(c => c.classList.remove('tab__content_active'));

                // Добавляем активный класс к выбранной вкладке и соответствующему содержимому
                tab.classList.add('tab_active');
                tabContents[index].classList.add('tab__content_active');
            });
        });
    });
});
