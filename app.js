const menus = [
  {
    name: "김치찌개",
    type: "든든한 한식",
    icon: "🍜",
    mood: "comfort",
    budget: "low",
    time: "normal",
    reason: "뜨끈하고 익숙해서 점심 고민을 빠르게 끝낼 수 있습니다.",
  },
  {
    name: "제육볶음",
    type: "매콤한 한식",
    icon: "🥘",
    mood: "spicy",
    budget: "low",
    time: "normal",
    reason: "밥이 술술 들어가는 확실한 에너지 충전 메뉴입니다.",
  },
  {
    name: "초밥 세트",
    type: "깔끔한 일식",
    icon: "🍣",
    mood: "light",
    budget: "mid",
    time: "normal",
    reason: "속은 편하게, 기분은 조금 특별하게 만들기 좋습니다.",
  },
  {
    name: "쌀국수",
    type: "가벼운 아시안",
    icon: "🍲",
    mood: "light",
    budget: "low",
    time: "quick",
    reason: "국물은 산뜻하고 먹는 속도도 빨라 바쁜 날에 잘 맞습니다.",
  },
  {
    name: "마라탕",
    type: "매콤한 중식",
    icon: "🌶️",
    mood: "spicy",
    budget: "mid",
    time: "normal",
    reason: "입맛이 없을 때 강한 한 방으로 분위기를 바꿔줍니다.",
  },
  {
    name: "돈가스",
    type: "든든한 일식",
    icon: "🍛",
    mood: "comfort",
    budget: "low",
    time: "quick",
    reason: "바삭한 식감과 안정적인 포만감이 필요한 날에 좋습니다.",
  },
  {
    name: "샐러드볼",
    type: "가벼운 브런치",
    icon: "🥗",
    mood: "light",
    budget: "mid",
    time: "quick",
    reason: "오후까지 몸이 무겁지 않은 선택입니다.",
  },
  {
    name: "부대찌개",
    type: "든든한 한식",
    icon: "🍲",
    mood: "comfort",
    budget: "mid",
    time: "normal",
    reason: "여럿이 먹기 편하고 반찬 걱정이 없습니다.",
  },
  {
    name: "냉면",
    type: "시원한 한식",
    icon: "🥢",
    mood: "light",
    budget: "low",
    time: "quick",
    reason: "더운 날 빠르고 산뜻하게 먹기 좋은 메뉴입니다.",
  },
  {
    name: "파스타",
    type: "기분 전환 양식",
    icon: "🍝",
    mood: "comfort",
    budget: "high",
    time: "normal",
    reason: "평범한 점심을 조금 여유롭게 바꾸고 싶을 때 맞습니다.",
  },
  {
    name: "햄버거",
    type: "빠른 양식",
    icon: "🍔",
    mood: "comfort",
    budget: "low",
    time: "quick",
    reason: "이동이 많거나 회의 사이에 먹기 좋은 실용적인 선택입니다.",
  },
  {
    name: "비빔밥",
    type: "균형 잡힌 한식",
    icon: "🥙",
    mood: "light",
    budget: "low",
    time: "quick",
    reason: "채소와 밥을 한 번에 챙기는 깔끔한 한 끼입니다.",
  },
];

const state = {
  mood: "all",
  budget: "all",
  time: "all",
  current: menus[0],
  favorites: JSON.parse(localStorage.getItem("lunchFavorites") || "[]"),
};

const resultVisual = document.querySelector("#resultVisual");
const resultType = document.querySelector("#resultType");
const resultName = document.querySelector("#resultName");
const resultReason = document.querySelector("#resultReason");
const moodFilters = document.querySelector("#moodFilters");
const budgetSelect = document.querySelector("#budgetSelect");
const timeSelect = document.querySelector("#timeSelect");
const pickButton = document.querySelector("#pickButton");
const surpriseButton = document.querySelector("#surpriseButton");
const favoriteButton = document.querySelector("#favoriteButton");
const clearFavorites = document.querySelector("#clearFavorites");
const favoriteList = document.querySelector("#favoriteList");
const menuGrid = document.querySelector("#menuGrid");
const countLabel = document.querySelector("#countLabel");

function getFilteredMenus() {
  return menus.filter((menu) => {
    const moodMatch = state.mood === "all" || menu.mood === state.mood;
    const budgetMatch = state.budget === "all" || menu.budget === state.budget;
    const timeMatch = state.time === "all" || menu.time === state.time;
    return moodMatch && budgetMatch && timeMatch;
  });
}

function pickMenu(candidates = getFilteredMenus()) {
  const pool = candidates.length ? candidates : menus;
  const next = pool[Math.floor(Math.random() * pool.length)];
  state.current = next;
  renderResult();
}

function renderResult() {
  resultVisual.textContent = state.current.icon;
  resultType.textContent = state.current.type;
  resultName.textContent = state.current.name;
  resultReason.textContent = state.current.reason;
}

function renderMenuGrid() {
  const filtered = getFilteredMenus();
  countLabel.textContent = `${filtered.length}개`;
  menuGrid.innerHTML = "";

  filtered.forEach((menu) => {
    const button = document.createElement("button");
    button.className = "menu-card";
    button.type = "button";
    button.innerHTML = `
      <span class="menu-card__icon" aria-hidden="true">${menu.icon}</span>
      <span>
        <strong>${menu.name}</strong>
        <span>${menu.type}</span>
      </span>
    `;
    button.addEventListener("click", () => {
      state.current = menu;
      renderResult();
    });
    menuGrid.appendChild(button);
  });

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "조건에 맞는 메뉴가 없어요";
    menuGrid.appendChild(empty);
  }
}

function renderFavorites() {
  favoriteList.innerHTML = "";

  if (!state.favorites.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "저장한 후보가 없습니다";
    favoriteList.appendChild(empty);
    return;
  }

  state.favorites.forEach((name) => {
    const menu = menus.find((item) => item.name === name);
    const item = document.createElement("li");
    item.innerHTML = `
      <span>${menu?.icon || "🍽️"} ${name}</span>
      <button type="button" aria-label="${name} 삭제">×</button>
    `;
    item.querySelector("button").addEventListener("click", () => {
      state.favorites = state.favorites.filter((favorite) => favorite !== name);
      saveFavorites();
      renderFavorites();
    });
    favoriteList.appendChild(item);
  });
}

function saveFavorites() {
  localStorage.setItem("lunchFavorites", JSON.stringify(state.favorites));
}

function syncFilters() {
  document.querySelectorAll("[data-filter='mood']").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.value === state.mood);
  });
  renderMenuGrid();
}

moodFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  state.mood = button.dataset.value;
  syncFilters();
});

budgetSelect.addEventListener("change", (event) => {
  state.budget = event.target.value;
  renderMenuGrid();
});

timeSelect.addEventListener("change", (event) => {
  state.time = event.target.value;
  renderMenuGrid();
});

pickButton.addEventListener("click", () => pickMenu());

surpriseButton.addEventListener("click", () => {
  state.mood = "all";
  state.budget = "all";
  state.time = "all";
  budgetSelect.value = "all";
  timeSelect.value = "all";
  syncFilters();
  pickMenu(menus);
});

favoriteButton.addEventListener("click", () => {
  if (!state.favorites.includes(state.current.name)) {
    state.favorites.unshift(state.current.name);
    saveFavorites();
    renderFavorites();
  }
});

clearFavorites.addEventListener("click", () => {
  state.favorites = [];
  saveFavorites();
  renderFavorites();
});

renderResult();
renderMenuGrid();
renderFavorites();
