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

//получил контейнер в который буду вставлять картинки
let gridContainer = document.querySelector(".grid__container");

async function apiRequest(tab) {
  try {
    gridContainer.textContent = "";

    const url = "../products.json";
    //присваиваем имя нашему запросу fetch()
    let response = fetch(url);
    //получаем результат нашего запроса с сервера API
    let result = await response;
    console.log(result);
    if (!result.ok) {
      throw Error(result.status + " - too many request");
    }
    console.log(result.statusText);
    //обрабатываем полученные данные в читаемый формат json()
    let data = await result.json();
    if (data.total === 0) {
      alert("По вашему запросу ничего не найдено.");
    }
    console.log(data);

    //выводим полученные картинки на экран с помощью функции loadImages()
    let output = data.slice(0, 8);
    const spinner = document.querySelector(".offer__spinner");

    if (document.documentElement.clientWidth <= 768) {
      loadInit(data.slice(0, 4), 1);
      spinner.style.display = "flex";
      spinner.onclick = function () {
        output = data.slice(0, 8);
        loadInit(output, 1);
        spinner.style.display = "none";
      };
    } else {
      loadInit(data.slice(0, 8), 1);
    }
     // функция меняет количество слайдов на экране в зависимости от расширения экрана

     window.addEventListener("resize", function () {
      func();
      function func() {
        const tabActive = document.querySelector(".tab_active");
        const tabTarget = parseInt(tabActive.dataset.tab);
        switch (tabTarget) {
          case 1:
            if (document.documentElement.clientWidth <= 768) {
              output = data.slice(0, 4);
              loadInit(output, 1);
              spinner.style.display = "flex";
              spinner.onclick = function () {
                output = data.slice(0, 8);
                loadInit(output, 1);
                spinner.style.display = "none";
              };
            } else {
              output = data.slice(0, 8);
              loadInit(output, 1);
              spinner.style.display = "none";
            }
            break;
          case 2:
            if (document.documentElement.clientWidth <= 768) {
              output = data.slice(8, 12);
              loadInit(output, 9);
              spinner.style.display = "none";
            } else {
              output = data.slice(8, 12);
              loadInit(output, 9);
              spinner.style.display = "none";
            }
            break;
          case 3:
            if (document.documentElement.clientWidth <= 768) {
              output = data.slice(12, 16);
              loadInit(output, 13);
              spinner.style.display = "flex";
              spinner.onclick = function () {
                output = data.slice(12, 20);
                loadInit(output, 13);
                spinner.style.display = "none";
              };
            } else {
              output = data.slice(12, 20);
              loadInit(output, 13);
              spinner.style.display = "none";
            }
            break;
          default:
            break;
        }
      }
    });
    //получил массив табов tabs
    const tabsContainer = document.querySelector(".offer__tabs");
    console.log(tabsContainer);
    const tabsContainerChild = tabsContainer.children;
    const tabs = [...tabsContainerChild];
    console.log(tabs);
    // на каждый таб навешивается обработчик событий
    tabs.forEach(
      (tab) =>
        (tab.onclick = function (event) {
          const tabTarget = parseInt(this.getAttribute("data-tab"));
          console.log("tabTarget", tabTarget);
          document
            .querySelector(".tab__icon")
            .classList.remove("tab__icon_active");
          tabs.forEach((tab) => tab.classList.remove("tab_active"));
          this.classList.add("tab_active");
          console.log(tabTarget);

          switch (tabTarget) {
            case 1:
              if (document.documentElement.clientWidth <= 768) {
                output = data.slice(0, 4);
                loadInit(output, 1);
                spinner.style.display = "flex";
                spinner.onclick = function () {
                  output = data.slice(0, 8);
                  loadInit(output, 1);
                  spinner.style.display = "none";
                };
              } else {
                output = data.slice(0, 8);
                loadInit(output, 1);
                spinner.style.display = "none";
              }
              break;
            case 2:
              if (document.documentElement.clientWidth <= 768) {
                output = data.slice(8, 12);
                loadInit(output, 9);
                spinner.style.display = "none";
              } else {
                output = data.slice(8, 12);
                loadInit(output, 9);
                spinner.style.display = "none";
              }
              break;
            case 3:
              if (document.documentElement.clientWidth <= 768) {
                output = data.slice(12, 16);
                loadInit(output, 13);
                spinner.style.display = "flex";
                spinner.onclick = function () {
                  output = data.slice(12, 20);
                  loadInit(output, 13);
                  spinner.style.display = "none";
                };
              } else {
                output = data.slice(12, 20);
                loadInit(output, 13);
                spinner.style.display = "none";
              }
              break;
            default:
              break;
          }
        })
    );
  } catch (error) {
    console.log(error);
    alert(error);
  }
}

// данная функция рендерит слайды на экран
const loadInit = (data, item) => {
  let product = "";
  console.log(data);
  data.forEach(({ name, description, price }) => {
    product += `<div class="grid__item item active">
      <div class="item__image image">
          <div class="image__container">
              <img src="../assets/images/coffee-${item++}.png" alt="coffee1">
          </div>
      </div>
      <div class="item__description">
          <div class="item__content">
              <h3 class="item__title">
                  ${name}
              </h3>
              <h4 class="item__text">
              ${description}
              </h4>
          </div>
          <h4 class="item__price">
              ${price}
          </h4>
      </div>
  </div>`;
  });
  gridContainer.innerHTML = product;
};

apiRequest();
