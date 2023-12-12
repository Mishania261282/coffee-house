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

  const burgerCups = document.querySelectorAll(".coffee-menu__title");
  for (let cup of burgerCups) {
    cup.addEventListener("click", () => {
      burger.classList.toggle("burger_active");
      navigation.classList.toggle("active");
      document.body.classList.remove("active");
    });
  }
  window.addEventListener("resize", function () {
    burger.classList.remove("burger_active");
      navigation.classList.remove("active");
      document.body.classList.remove("active");
  })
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
    if (!result.ok) {
      throw Error(result.status + " - too many request");
    }
    console.log(result.statusText);
    //обрабатываем полученные данные в читаемый формат json()
    let data = await result.json();
    if (data.total === 0) {
      alert("По вашему запросу ничего не найдено.");
    }    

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
    const tabsContainerChild = tabsContainer.children;
    const tabs = [...tabsContainerChild];
    
    // на каждый таб навешивается обработчик событий
    tabs.forEach(
      (tab) =>
        (tab.onclick = function (event) {
          const tabTarget = parseInt(this.getAttribute("data-tab"));          
          document
            .querySelector(".tab__icon")
            .classList.remove("tab__icon_active");
          tabs.forEach((tab) => tab.classList.remove("tab_active"));
          this.classList.add("tab_active");          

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
    alert(error);
  }
}

// данная функция рендерит слайды на экран
const loadInit = (data, item) => {
  let product = "";  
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
  // создаём модальные окна
  let gridContainerChild = gridContainer.children;
  let products = [...gridContainerChild];

  products.forEach((product, item) => {
    let img = product.children[0].children[0].innerHTML;
    let modal = "";

    if (data[item].category === "coffee") {
      product.addEventListener("click", function () {
        modalLaunch("200 ml", "300 ml", "400 ml", "Sugar", "Cinnamon", "Syrup");
      });
    } else if (data[item].category === "tea") {
      product.addEventListener("click", function () {
        product.onclick = modalLaunch(
          "200 ml",
          "300 ml",
          "400 ml",
          "Sugar",
          "Lemon",
          "Syrup"
        );
      });
    } else {
      product.addEventListener("click", function () {
        product.onclick = modalLaunch(
          "50 g",
          "100 g",
          "200 g",
          "Berries",
          "Nuts",
          "Jam"
        );
      });
    }
    function modalLaunch(size1, size2, size3, add1, add2, add3) {
      modal = `<div class="modal-desktop">        
                <div class="modal-desktop__left">
                <div class="modal-desktop__img">
                  ${img}
                </div>    
                </div>
                <div class="modal-desktop__right">
                    <h2 class="modal-desktop__title">${data[item].name}</h2>
                    <p class="modal-desktop__description">${data[item].description}</p>
                    <p class="modal-desktop__size">Size</p>                
                    <ul class="desktop__tabs size">
                        <li data-tab="1" class="tab tab_active">
                            <div class="tab__icon">
                             S                               
                            </div>
                            <h4 class="tab__text">
                            ${size1}
                            </h4>
                        </li>
                        <li data-tab="2" class="tab">
                            <div class="tab__icon">                            
                            M 
                            </div>
                            <h4 class="tab__text">
                            ${size2}
                            </h4>
                        </li>
                        <li data-tab="3" class="tab">
                            <div class="tab__icon">                               
                             L   
                            </div>
                            <h4 class="tab__text">
                            ${size3}
                            </h4>
                        </li>
                    </ul>
                    <p class="modal-desktop__add">Additives</p> 
                    <ul class="desktop__tabs additives">
                        <li data-tab="1" class="tab">
                            <div class="tab__icon">
                               1                             
                            </div>
                            <h4 class="tab__text">
                            ${add1}
                            </h4>
                        </li>
                        <li data-tab="2" class="tab">
                            <div class="tab__icon">                            
                             2 
                            </div>
                            <h4 class="tab__text">
                            ${add2}
                            </h4>
                        </li>
                        <li data-tab="3" class="tab">
                            <div class="tab__icon">                               
                             3 
                            </div>
                            <h4 class="tab__text">
                            ${add3}
                            </h4>
                        </li>
                    </ul>
                    <p class="modal-desktop__total">
                        <span class="total">Total:</span>
                        <span class="price">${data[item].price}</span>
                    </p>
                    <p class="modal-desktop__prompt">
                        <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_268_9737)">
                        <path d="M8 7.66663V11" stroke="#403F3D" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8 5.00667L8.00667 4.99926" stroke="#403F3D" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.00016 14.6667C11.6821 14.6667 14.6668 11.6819 14.6668 8.00004C14.6668 4.31814 11.6821 1.33337 8.00016 1.33337C4.31826 1.33337 1.3335 4.31814 1.3335 8.00004C1.3335 11.6819 4.31826 14.6667 8.00016 14.6667Z" stroke="#403F3D" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_268_9737">
                        <rect width="16" height="16" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>
                        </span>
                        <span>                        
                        The cost is not final. Download our mobile app to see the final price and place your order. Earn loyalty points and enjoy your favorite coffee with up to 20% discount.
                        </span>
                    </p>
                    <button class="button-desktop">
                      Close
                    </button>
                </div>        
        </div>`;
      // для того чтобы окно застыло добавляю body свойство overflow:hidden
      document.body.classList.add("active");
      const modalWrapper = document.querySelector(".modal-desktop__wrapper");
      modalWrapper.innerHTML = modal;
      modalWrapper.classList.add("active");
      // получаю кнопку для закрытия модального окна
      const modalClose = document.querySelector(".button-desktop");
      modalClose.addEventListener("click", function () {
        modalWrapper.classList.remove("active");
        document.body.classList.remove("active");
      });
      // закрытие модального окна при клике вне его
      modalWrapper.addEventListener("click", function (event) {
        if (event.target === modalWrapper) {
          // modalWrapper.style.visibility = "hidden";
          // modalWrapper.style.opacity = 0;
          modalWrapper.classList.remove("active");
          document.body.classList.remove("active");
        }
      });
      //получил массив табов tabs для size
      const tabsSizeContainer = document.querySelector(".desktop__tabs.size");      
      const tabsSizeChild = tabsSizeContainer.children;
      const tabsSize = [...tabsSizeChild];      
      // получаю значение total-(сумма заказа) из модульного окна и делаю его постоянным,чтобы оно не менялось
      const priceChild = document.querySelector(".modal-desktop__total .price");
      let price = priceChild.innerText;
      let priceN = Number(price).toFixed(2);
      const priceM = (Number(priceN) + 0.5).toFixed(2);
      const priceL = (Number(priceM) + 0.5).toFixed(2);
      // на каждый таб навешивается обработчик событий
      tabsSize.forEach(
        (tab) =>
          (tab.onclick = function (event) {
            const tabTarget = parseInt(this.getAttribute("data-tab"));            
            document
              .querySelector(".tab__icon")
              .classList.remove("tab__icon_active");
            tabsSize.forEach((tab) => tab.classList.remove("tab_active"));
            this.classList.add("tab_active");

            switch (tabTarget) {
              case 1:
                if (true) {
                  let add = 0;
                  tabsAdd.forEach((tab) =>
                    tab.classList.contains("tab_active") ? (add += 1) : add);
                  priceChild.innerText = `${(Number(price) + add * 0.5).toFixed(2)}`;
                } else {
                }
                break;
              case 2:
                if (true) {
                  let add = 0;
                  tabsAdd.forEach((tab) =>
                    tab.classList.contains("tab_active") ? (add += 1) : add);
                  priceChild.innerText = `${(Number(priceM) + add * 0.5).toFixed(2)}`;          
                } else {
                }
                break;
              case 3:
                if (true) {
                  let add = 0;
                  tabsAdd.forEach((tab) =>
                    tab.classList.contains("tab_active") ? (add += 1) : add);
                  priceChild.innerText = `${(Number(priceL) + add * 0.5).toFixed(2)}`;                  
                } else {
                }
                break;
              default:
                break;
            }
          })
      );
      //получил массив табов tabs для additive
      const tabsAddContainer = document.querySelector(
        ".desktop__tabs.additives"
      );
      const tabsAddChild = tabsAddContainer.children;
      const tabsAdd = [...tabsAddChild];
      // на каждый таб навешивается обработчик событий
      tabsAdd.forEach(
        (tab) =>
          (tab.onclick = function (event) {
            const tabTarget = parseInt(this.getAttribute("data-tab"));            
            this.classList.toggle("tab_active");

            // получаю значение total-(сумма заказа) из модульного окна на данный момент
            const priceAmount = document.querySelector(
              ".modal-desktop__total .price"
            );
            let price = priceAmount.innerText;            
            let addN = Number(price).toFixed(2);
            let priceAdd = (Number(addN) + 0.5).toFixed(2);
            let priceReduce = (Number(addN) - 0.5).toFixed(2);
            switch (tabTarget) {
              case 1:
                if (true) {
                  if (this.classList.contains("tab_active")) {
                    priceAmount.innerText = `${priceAdd}`;
                  } else {
                    priceAmount.innerText = `${priceReduce}`;
                  }
                } else {
                }
                break;
              case 2:
                if (true) {
                  if (this.classList.contains("tab_active")) {
                    priceAmount.innerText = `${priceAdd}`;
                  } else {
                    priceAmount.innerText = `${priceReduce}`;
                  }
                } else {
                }
                break;
              case 3:
                if (true) {
                  if (this.classList.contains("tab_active")) {
                    priceAmount.innerText = `${priceAdd}`;
                  } else {
                    priceAmount.innerText = `${priceReduce}`;
                  }
                } else {
                }
                break;
              default:
                break;
            }
          })
      );
    }
  });
};

apiRequest();
