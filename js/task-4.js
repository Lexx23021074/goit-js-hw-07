// 1. Знаходимо форму в DOM за її класом
const loginForm = document.querySelector('.login-form');

// 2. Додаємо слухач події 'submit'
loginForm.addEventListener('submit', onFormSubmit);

function onFormSubmit(event) {
  // Скасовуємо стандартну поведінку браузера (перезавантаження сторінки)
  event.preventDefault();

  // Отримуємо елементи форми через властивість elements
  const { email, password } = event.currentTarget.elements;

  // Зчитуємо значення полів та очищаємо їх від пробілів по краях за допомогою trim()
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // 3. Валідація: перевіряємо, чи є порожні поля
  if (emailValue === '' || passwordValue === '') {
    alert('All form fields must be filled in');
    return; // Перериваємо виконання функції, щоб код далі не йшов
  }

  // 4. Створюємо об'єкт із даними, де ключі — це імена інпутів
  const formData = {
    email: emailValue,
    password: passwordValue,
  };

  // Виводимо об'єкт із результатами в консоль
  console.log(formData);

  // 5. Очищаємо поля форми після успішного надсилання
  event.currentTarget.reset();
}
