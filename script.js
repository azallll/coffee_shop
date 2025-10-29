const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('header__burger_active');
    nav.classList.toggle('navigation__active');
});

const submitBtn = document.getElementById('submit');
const successBlock = document.getElementById('success');
const errorBlock = document.getElementById('error');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    if (!nameInput.value || !emailInput.value || !messageInput.value) {
        errorBlock.classList.add('form__fields-error_active');
        return;
    }

    errorBlock.classList.remove('form__fields-error_active');
    successBlock.classList.add('wrapper-success_active');

    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    setTimeout(() => {
        successBlock.classList.remove('wrapper-success_active');
    }, 3000);
});