function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
// 1. Знаходимо необхідні елементи в DOM
const changeColorBtn = document.querySelector('.change-color');
const colorSpan = document.querySelector('.color');
const body = document.body; // До body можна звертатися напряму через document.body

// 2. Додаємо слухач події 'click' на кнопку
changeColorBtn.addEventListener('click', () => {
  // Генеруємо новий випадковий колір
  const newColor = getRandomHexColor();

  // 3. Змінюємо інлайн-стиль фону для body
  body.style.backgroundColor = newColor;

  // 4. Записуємо цей же колір у текстовий вміст span
  colorSpan.textContent = newColor;
});