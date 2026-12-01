// сообщение в консоль
console.log("OSTRO лендинг загружен. HTML + CSS + JS работают корректно.");

// находим кнопку
const actionButton = document.querySelector(".action-btn");
if (actionButton) {
  // при клике пишем в консоль
  actionButton.addEventListener("click", function (event) {
    console.log('Кнопка "See products" нажата');
  });
}