// 1. Знаходимо всі елементи категорій (li.item) всередині списку ul#categories
const categoriesItems = document.querySelectorAll('#categories .item');

// Виводимо загальну кількість категорій
console.log(`Number of categories: ${categoriesItems.length}`);

// 2. Перебираємо кожну категорію за допомогою методу forEach
categoriesItems.forEach(category => {
  // Знаходимо текст заголовка <h2> всередині поточної категорії
  const categoryTitle = category.querySelector('h2').textContent;
  
  // Знаходимо всі вкладені елементи <li> всередині поточної категорії
  const elementsCount = category.querySelectorAll('ul li').length;
  
  // Виводимо результат у консоль
  console.log(`Category: ${categoryTitle}`);
  console.log(`Elements: ${elementsCount}`);
});