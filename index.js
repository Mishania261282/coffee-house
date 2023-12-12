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

const slider = document.querySelector(".slider");
const slideContainer = document.querySelector(".slider__container");
const slide = document.querySelector(".slide");
let width = slideContainer.offsetWidth;

let start;
let change;

slideContainer.addEventListener("touchstart", touchStart);
slideContainer.addEventListener("touchmove", touchChange);
slideContainer.addEventListener("touchend", slideMove);
// slideContainer.ontouchstart = touchStart;
// slideContainer.ontouchmove = touchChange;
// slideContainer.ontouchend = slideMove;

function touchStart(event) {
  start = event.touches[0].clientX;
}
function touchChange(event) {
  let touch = event.touches[0].clientX;
  change = start - touch;
}
// ввел ключ специально чтобы в nextButton и prevButton блокировать автоплэй
let isTouch = false;
function slideMove() {
  isTouch = true;
  clearInterval(stop);
  slideContainer.removeEventListener("touchend", slideMove);
  // slideContainer.ontouchend = null;
  if (change > 0) {
    nextButtonPress();
  } else {
    prevButtonPress();
  }

  setTimeout(() => {
    slideContainer.addEventListener("touchend", slideMove);
    // slideContainer.ontouchend = slideMove;
  }, 1000);
  stop = setInterval(autoplay, 5000);
}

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

//анимация для пагинации
const dotsContainer = document.querySelector(".slider__dots");
const dots = dotsContainer.children;
const dotsArray = [...dots];
console.log(dotsArray);
let images = document.querySelectorAll(".slide__img");

images.forEach((image) => {
  image.onmouseenter = handlerOver;
  image.onmouseleave = handlerMove;
});
// next.onmouseenter = handlerOver;
// next.onmouseleave = handlerMove;
// prev.onmouseenter = handlerOver;
// prev.onmouseleave = handlerMove;

function handlerOver(event) {
  console.log(stop);
  clearInterval(stop);
}
function handlerMove(event) {
  console.log(stop);
  stop = setInterval(autoplay, 5000);
}

function nextButtonPress() {
  if (document.querySelector(".slider__dot_active")) {
    let dot = document.querySelector(".slider__dot_active");
    dot.classList.remove("slider__dot_active");
  }
  // остановил автоплэй и заблокировал кнопку
  clearInterval(stop);
  next.onclick = null;
  // *****

  let slides2 = slideContainer.children;
  slides2[0].remove();
  slides2 = slideContainer.children;
  let offset2 = 0;
  for (let index = 0; index < slides2.length; index++) {
    slides2[index].style.left = offset2 * width - width + "px";
    offset2++;
  }
  setTimeout(() => {
    slides2[0].remove();
    let type = parseInt(
      slides2[0].dataset.key //считываю значение дата-атрибута data-key = "значение"
    ); /**у меня не получалось потому что тип данных дата-атрибута был Строка-я его сделал number */

    for (const dot of dotsArray) {
      let value = parseInt(dot.dataset.dot);
      if (value === type) {
        dot.classList.add("slider__dot_active");
      }
    }
    drawNext(type);
    // разблокировал кнопку и запустил автоплэй
    next.onclick = nextButtonPress;
  }, 1000);
  if (isTouch === true) {isTouch=false;
  } else {
    stop = setInterval(autoplay, 5000);
  }
}

function drawNext(step) {
  if (step + 1 >= slidesArray.length) {
    step = 0;
  } else {
    step++;
  }
  offset = 1;

  let slide = slidesArray[step];

  slide.style.left = offset * width + "px";
  slideContainer.append(slide);
  step + 1 >= slidesArray.length ? (step = 0) : step++;

  offset = -1;

  slide = slidesArray[step];
  slide.style.left = offset * width + "px";
  slideContainer.prepend(slide);
}
next.onclick = nextButtonPress;

function prevButtonPress() {
  if (document.querySelector(".slider__dot_active")) {
    let dot = document.querySelector(".slider__dot_active");
    dot.classList.remove("slider__dot_active");
  }

  // остановил автоплэй и заблокировал кнопку
  clearInterval(stop);
  prev.onclick = null;
  // *****

  let slides2 = slideContainer.children;
  slides2[slides2.length - 1].remove();
  slides2 = slideContainer.children;
  let offset2 = 0;
  for (let index = 0; index < slides2.length; index++) {
    slides2[index].style.left = offset2 * width + "px";
    offset2++;
  }
  setTimeout(() => {
    slides2[slides2.length - 1].remove();
    let type = parseInt(
      slides2[0].dataset.key
    ); /**у меня не получалось потому что тип данных дата-атрибута был Строка-я его сделал number */
    for (const dot of dotsArray) {
      let value = parseInt(dot.dataset.dot);
      if (value === type) {
        dot.classList.add("slider__dot_active");
      }
    }
    drawPrev(type);
    // разблокировал кнопку и запустил автоплэй
    prev.onclick = prevButtonPress;
  }, 1000);
  if (isTouch === true) {isTouch=false;
  } else {
    stop = setInterval(autoplay, 5000);
  }
}

function drawPrev(step) {
  if (step + 1 >= slidesArray.length) {
    step = 0;
  } else {
    step++;
  }
  offset = 1;

  let slide = slidesArray[step];
  let width = slideContainer.offsetWidth;
  slide.style.left = offset * width + "px";
  slideContainer.append(slide);
  step + 1 >= slidesArray.length ? (step = 0) : step++;

  offset = -1;
  slide = slidesArray[step];
  slide.style.left = offset * width + "px";
  slideContainer.prepend(slide);
}

prev.onclick = prevButtonPress;

// функция автопроигрывания
function autoplay() {
  clearInterval(stop);
  next.onclick = null;
  prev.onclick = null;
  // slideContainer.ontouchend = null;
  slideContainer.removeEventListener("touchend", slideMove);
  if (document.querySelector(".slider__dot_active")) {
    let dot = document.querySelector(".slider__dot_active");
    dot.classList.remove("slider__dot_active");
  }

  let slides = slideContainer.children;
  slides[0].remove();
  slides = slideContainer.children;
  let offset = 0;
  for (let index = 0; index < slides.length; index++) {
    slides[index].style.left = offset * width - width + "px";
    offset++;
  }
  setTimeout(() => {
    slides[0].remove();
    let type = parseInt(
      slides[0].dataset.key
    ); /**у меня не получалось потому что тип данных дата-атрибута был Строка-я его сделал number */

    for (const dot of dotsArray) {
      let value = parseInt(dot.dataset.dot);

      if (value === type) {
        dot.classList.add("slider__dot_active");
      }
    }
    drawNext(type);
    next.onclick = nextButtonPress;
    prev.onclick = prevButtonPress;
    // slideContainer.ontouchend = slideMove;
    slideContainer.addEventListener("touchend", slideMove);
  }, 1000);
  stop = setInterval(autoplay, 5000);
}

let stop = setInterval(autoplay, 5000);
