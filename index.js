/**функция закрывает и открывает бургер меню и делает экран застывшим,подключая к body свойство: overflow: hidden */
(function () {
  const burger = document.querySelector(".burger");
  const navigation = document.querySelector(".header__navigation");
  burger.addEventListener("click", () => {
    burger.classList.toggle("burger_active");
    navigation.classList.toggle("active");
    document.body.classList.toggle("active");
  });
  /**при нажатии на линки в бургер меню-меню уезжает,а линк перемещает тебя по якорю */
  const burgerLinks = document.querySelectorAll(".navigation__item a");
  for (let link of burgerLinks) {
    link.addEventListener("click", () => {
      burger.classList.toggle("burger_active");
      navigation.classList.toggle("active");
      document.body.classList.remove("active");
    });
  }
})();
/**Слайдер */

slideContainer = document.querySelector(".slider__container");
let width = slideContainer.offsetWidth;
const slider = document.querySelector(".slider__line");
const slides = slideContainer.children;
const slidesArray = [...slides];

const next = document.querySelector(".slider__button_next");
const prev = document.querySelector(".slider__button_prev");

slideContainer.innerHTML = "";

let step = 0;
let offset = 0;

function drawInit() {
  let slide = slidesArray[step];
  slide.style.left = offset * width - width + "px";
  slideContainer.appendChild(slide);
  step + 1 === slidesArray.length ? (step = 0) : step++;
  offset = 1;
  slide = slidesArray[step];
  slide.style.left = offset * width - width + "px";
  slideContainer.appendChild(slide);
  step + 1 === slidesArray.length ? (step = 0) : step++;
  offset = 2;
  slide = slidesArray[step];
  slide.style.left = offset * width - width + "px";
  slideContainer.appendChild(slide);
  step + 1 === slidesArray.length ? (step = 0) : step++;
}
drawInit();
