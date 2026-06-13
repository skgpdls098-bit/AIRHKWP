const app = document.querySelector("#app");
const helpButton = document.querySelector("#helpButton");
const guideMessage = document.querySelector("#guideMessage");
const guideDim = document.querySelector("#guideDim");

const menus = [
  {
    id: "bulgogi",
    name: "불고기 버거",
    detail: "달콤한 불고기 소스가 들어간 부드러운 햄버거",
    price: 5200,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Homemade_burger.jpg",
  },
  {
    id: "shrimp",
    name: "새우 버거",
    detail: "새우 패티와 고소한 소스가 들어간 햄버거",
    price: 5600,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/KFC_Shrimp_Burger_2007.jpg",
  },
  {
    id: "cheese",
    name: "치즈 버거",
    detail: "치즈와 쇠고기 패티가 들어간 기본 햄버거",
    price: 4800,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cheeseburger_(2).jpg",
  },
  {
    id: "chicken",
    name: "치킨 버거",
    detail: "바삭한 닭고기 패티가 들어간 든든한 햄버거",
    price: 5400,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mos_Burger_teriyaki_chicken_burger.jpg",
  },
];

const drinks = [
  { name: "콜라", price: 0 },
  { name: "사이다", price: 0 },
  { name: "따뜻한 커피", price: 500 },
];

const sides = [
  { name: "감자튀김", price: 1300 },
  { name: "치즈스틱", price: 1800 },
  { name: "추가하지 않기", price: 0 },
];

const state = {
  screen: "home",
  guide: false,
  franchise: "",
  mealPlace: "",
  selectedMenu: null,
  drink: drinks[0],
  side: sides[0],
  orderNumber: 104,
  resetTimer: null,
};

const guideCopy = {
  home: "먼저 우리 지역 매장 찾기 버튼을 눌러주세요.",
  franchise: "이제 맥도날드 버튼을 눌러주세요.",
  start: "먼저 어디에서 드실지 골라주세요. 밝게 깜빡이는 큰 버튼을 눌러주세요.",
  menu: "이제 드시고 싶은 햄버거 그림을 눌러주세요.",
  options: "음료와 함께 먹을 거리를 고른 뒤, 아래 큰 버튼을 눌러주세요.",
  cart: "고르신 음식이 맞으면 이대로 주문할래요 버튼을 눌러주세요.",
  checkout: "금액을 확인하신 뒤 결제하기 버튼을 눌러주세요.",
  payment: "카드로 하시려면 신용카드를 꽂아주세요 버튼을 눌러주세요.",
  complete: "주문이 끝났습니다. 가운데 주문 번호를 확인해주세요.",
};

function money(value) {
  return `${value.toLocaleString("ko-KR")}원`;
}

function totalPrice() {
  return state.selectedMenu.price + state.drink.price + state.side.price;
}

function setScreen(screen) {
  clearCompletionTimer();
  state.screen = screen;
  render();
}

function clearCompletionTimer() {
  if (state.resetTimer) {
    window.clearTimeout(state.resetTimer);
    state.resetTimer = null;
  }
}

function startGuide() {
  state.guide = true;
  helpButton.textContent = "안내 끄기";
  updateGuide();
}

function stopGuide() {
  state.guide = false;
  helpButton.textContent = "안내 켜기";
  guideMessage.hidden = true;
  guideDim.hidden = true;
  document.querySelectorAll(".guide-target").forEach((el) => {
    el.classList.remove("guide-target");
  });
}

function updateGuide() {
  document.querySelectorAll(".guide-target").forEach((el) => {
    el.classList.remove("guide-target");
  });

  if (!state.guide) {
    guideMessage.hidden = true;
    guideDim.hidden = true;
    return;
  }

  guideMessage.textContent = guideCopy[state.screen];
  guideMessage.hidden = false;
  guideDim.hidden = false;

  const target = document.querySelector("[data-guide-target]");
  if (target) {
    target.classList.add("guide-target");
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

function render() {
  const screens = {
    home: renderHome,
    franchise: renderFranchise,
    start: renderStart,
    menu: renderMenu,
    options: renderOptions,
    cart: renderCart,
    checkout: renderCheckout,
    payment: renderPayment,
    complete: renderComplete,
  };

  app.innerHTML = screens[state.screen]();
  bindActions();
  updateGuide();
}

function renderHome() {
  return `
    <section class="screen home-screen">
      <div class="app-hero">
        <p class="screen-copy">쉬운 말과 큰 버튼으로 주문을 도와드립니다.</p>
        <h2 class="screen-title">시니어 키오스크</h2>
      </div>
      <button class="big-button primary find-store-button" data-action="find-store" data-guide-target>
        우리 지역 매장 찾기
      </button>
      <div class="guide-start">
        <p>처음이신가요?</p>
        <button class="big-button help-start-button" data-action="start-guide">
          안내 시작하기
        </button>
      </div>
    </section>
  `;
}

function renderFranchise() {
  const franchises = ["맥도날드", "롯데리아", "버거킹", "맘스터치", "서브웨이", "KFC"];

  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">주문할 매장을 골라주세요.</h2>
        <p class="screen-copy">오늘 이용하실 가게 이름을 눌러주세요.</p>
      </div>
      <div class="franchise-grid">
        ${franchises
          .map(
            (name, index) => `
              <button class="franchise-button ${name === "맥도날드" ? "primary" : "secondary"}" data-action="franchise" data-name="${name}" ${index === 0 ? "data-guide-target" : ""}>
                ${name}
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderStart() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">어서 오세요. 주문을 시작합니다.</h2>
        <p class="screen-copy">천천히 눌러주세요. 오래 걸려도 화면은 꺼지지 않습니다.</p>
      </div>
      <div class="start-grid">
        <button class="big-button primary" data-action="place" data-place="매장에서 먹고 가기" data-guide-target>
          매장에서 먹고 가기
        </button>
        <button class="big-button secondary" data-action="place" data-place="포장해서 가져가기">
          포장해서 가져가기
        </button>
      </div>
      <div class="guide-start">
        <p>처음이신가요?</p>
        <button class="big-button danger-light" data-action="start-guide">
          안내 시작하기
        </button>
      </div>
    </section>
  `;
}

function renderMenu() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">드시고 싶은 햄버거를 골라주세요.</h2>
        <p class="screen-copy">${state.mealPlace}로 주문합니다.</p>
      </div>
      <div class="menu-grid">
        ${menus
          .map(
            (menu, index) => `
              <button class="menu-card" data-action="menu" data-menu="${menu.id}" ${index === 0 ? "data-guide-target" : ""}>
                <img src="${menu.image}" alt="${menu.name} 사진" />
                <div class="menu-card-body">
                  <h3>${menu.name}</h3>
                  <p>${menu.detail}</p>
                  <strong class="price">${money(menu.price)}</strong>
                </div>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderOptions() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">${state.selectedMenu.name} 선택 사항</h2>
        <p class="screen-copy">체크 표시 대신 큰 버튼으로 고를 수 있습니다.</p>
      </div>
      <div class="question-block">
        <h3>음료는 무엇으로 하시겠어요?</h3>
        <div class="choice-grid">
          ${drinks
            .map(
              (drink) => `
                <button class="choice-button ${state.drink.name === drink.name ? "selected" : ""}" data-action="drink" data-name="${drink.name}">
                  ${drink.name}<br />${drink.price ? `+${money(drink.price)}` : "추가 금액 없음"}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="question-block">
        <h3>함께 먹을 거리를 추가하시겠어요?</h3>
        <div class="choice-grid">
          ${sides
            .map(
              (side) => `
                <button class="choice-button ${state.side.name === side.name ? "selected" : ""}" data-action="side" data-name="${side.name}">
                  ${side.name}<br />${side.price ? `+${money(side.price)}` : "추가 금액 없음"}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <button class="action-button primary" data-action="cart" data-guide-target>
        다 골랐어요. 장바구니에 담기
      </button>
    </section>
  `;
}

function renderCart() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">고르신 음식이 맞나요?</h2>
        <p class="screen-copy">천천히 확인하신 뒤 아래 버튼을 눌러주세요.</p>
      </div>
      <div class="summary-panel">
        ${summaryRows()}
        <div class="summary-row">
          <span>총 금액</span>
          <strong>${money(totalPrice())}</strong>
        </div>
      </div>
      <div class="action-grid">
        <button class="action-button success" data-action="checkout" data-guide-target>
          이대로 주문할래요<br />결제 단계로
        </button>
        <button class="action-button secondary" data-action="more">
          더 고를래요<br />메뉴로 돌아가기
        </button>
      </div>
    </section>
  `;
}

function renderCheckout() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">결제할 금액입니다.</h2>
        <p class="screen-copy">금액을 확인하고 결제하기를 눌러주세요.</p>
      </div>
      <div class="summary-panel">
        <strong class="total-amount">${money(totalPrice())}</strong>
        <button class="action-button primary" data-action="payment" data-guide-target>
          결제하기
        </button>
      </div>
    </section>
  `;
}

function renderPayment() {
  return `
    <section class="screen">
      <div>
        <h2 class="screen-title">어떻게 결제하시겠어요?</h2>
        <p class="screen-copy">카드는 그림처럼 기기에 꽂아주세요.</p>
      </div>
      <div class="payment-grid">
        <div class="payment-panel">
          <div class="card-machine" aria-label="카드가 기기에 들어가는 그림">
            <div class="machine">
              <span class="card"></span>
              <span class="machine-body"></span>
            </div>
          </div>
        </div>
        <div class="screen">
          <button class="action-button primary" data-action="complete" data-guide-target>
            신용카드를 꽂아주세요
          </button>
          <button class="action-button secondary" data-action="complete">
            직원에게 현금으로 낼래요
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderComplete() {
  state.resetTimer = window.setTimeout(() => {
    resetOrder();
    setScreen("home");
  }, 10000);

  return `
    <section class="screen">
      <div class="complete-panel">
        <h2 class="screen-title">주문이 끝났습니다!</h2>
        <p class="screen-copy">영수증에 적힌 번호를 확인해주세요.</p>
        <strong class="order-number" data-guide-target>${state.orderNumber}번</strong>
        <p class="screen-copy">잠시 뒤 처음 화면으로 돌아갑니다.</p>
      </div>
    </section>
  `;
}

function summaryRows() {
  return `
    <div class="summary-row">
      <span>햄버거</span>
      <strong>${state.selectedMenu.name}</strong>
    </div>
    <div class="summary-row">
      <span>음료</span>
      <strong>${state.drink.name}</strong>
    </div>
    <div class="summary-row">
      <span>함께 먹을 거리</span>
      <strong>${state.side.name}</strong>
    </div>
  `;
}

function resetOrder() {
  state.franchise = "";
  state.mealPlace = "";
  state.selectedMenu = null;
  state.drink = drinks[0];
  state.side = sides[0];
  state.orderNumber += 1;
}

function bindActions() {
  app.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      if (action === "start-guide") {
        startGuide();
        return;
      }

      if (action === "find-store") {
        setScreen("franchise");
        return;
      }

      if (action === "franchise") {
        state.franchise = button.dataset.name;
        if (state.franchise === "맥도날드") {
          setScreen("start");
        }
        return;
      }

      if (action === "place") {
        state.mealPlace = button.dataset.place;
        setScreen("menu");
        return;
      }

      if (action === "menu") {
        state.selectedMenu = menus.find((menu) => menu.id === button.dataset.menu);
        state.drink = drinks[0];
        state.side = sides[0];
        setScreen("options");
        return;
      }

      if (action === "drink") {
        state.drink = drinks.find((drink) => drink.name === button.dataset.name);
        render();
        return;
      }

      if (action === "side") {
        state.side = sides.find((side) => side.name === button.dataset.name);
        render();
        return;
      }

      if (action === "cart") {
        setScreen("cart");
        return;
      }

      if (action === "checkout") {
        setScreen("checkout");
        return;
      }

      if (action === "more") {
        setScreen("menu");
        return;
      }

      if (action === "payment") {
        setScreen("payment");
        return;
      }

      if (action === "complete") {
        setScreen("complete");
      }
    });
  });
}

helpButton.addEventListener("click", () => {
  if (state.guide) {
    stopGuide();
  } else {
    startGuide();
  }
});

render();
