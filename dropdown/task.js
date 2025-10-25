document.addEventListener('DOMContentLoaded', function() {
    // Находим все элементы с классом dropdown
    const dropdowns = document.querySelectorAll('.dropdown');

    // Обрабатываем каждый dropdown
    dropdowns.forEach(dropdown => {
        const dropdownValue = dropdown.querySelector('.dropdown__value');
        const dropdownList = dropdown.querySelector('.dropdown__list');
        const dropdownItems = dropdown.querySelectorAll('.dropdown__item');

        // Обработчик клика по кнопке dropdown
        dropdownValue.addEventListener('click', function(event) {
            event.preventDefault();
            dropdownList.classList.toggle('dropdown__list_active');
        });

        // Обработчики кликов по элементам списка
        dropdownItems.forEach(item => {
            const link = item.querySelector('.dropdown__link');

            link.addEventListener('click', function(event) {
                event.preventDefault();
                dropdownValue.textContent = link.textContent;
                dropdownList.classList.remove('dropdown__list_active');
            });
        });
    });
});
