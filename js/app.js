const themeButton = document.querySelector('.header__menu-theme');

themeButton.addEventListener('click', function () {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = newTheme;
});

const backToTop = document.querySelector(".back-to-top")

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible')
    } else {
        backToTop.classList.remove('visible')
    }
})

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})