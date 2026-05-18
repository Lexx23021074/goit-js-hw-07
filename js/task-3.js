// 1. Знаходимо необхідні DOM-елементи
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

// 2. Додаємо слухач події 'input' на поле вводу
nameInput.addEventListener('input', (event) => {
  // Очищаємо введене значення від пробілів по краях
  const trimmedValue = event.target.value.trim();

  // 3. Перевіряємо, чи рядок не порожній
  if (trimmedValue === '') {
    nameOutput.textContent = 'Anonymous';
  } else {
    nameOutput.textContent = trimmedValue;
  }
});