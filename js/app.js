const themeButton = document.querySelector('.header__menu-theme');

themeButton.addEventListener('click', function () {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = newTheme;
});

const createButton = document.querySelector('#add_element');
const extraFields = document.querySelector('#extra-fields');

let fieldCount = 0;

createButton.addEventListener('click', function () {
    fieldCount++;

    const fieldGroup = document.createElement('div');
    fieldGroup.classList.add('contact-form__field-group');

    const label = document.createElement('label');
    label.textContent = `Additional field ${fieldCount}`;
    label.classList.add('contact-form__label');

    const input = document.createElement('input');
    input.type = 'text';
    input.name = `additional_field_${fieldCount}`;
    input.id = `additional-field-${fieldCount}`;
    input.placeholder = 'Enter a value';
    input.classList.add('contact-form__input');

    label.htmlFor = input.id;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'X';
    deleteButton.classList.add('contact-form__delete');

    deleteButton.addEventListener('click', function () {
        fieldGroup.remove();
    });

    fieldGroup.append(label, input, deleteButton);

    extraFields.append(fieldGroup);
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