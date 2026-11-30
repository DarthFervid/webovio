const themeButton = document.querySelector('.header__menu-theme');

themeButton.addEventListener('click', function () {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = newTheme;
});