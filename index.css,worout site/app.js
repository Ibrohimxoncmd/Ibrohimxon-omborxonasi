const weeklyPlan = [
  {
    waterTarget: 2500,
    waterText: "Bugun 2,5 litr suv iching.",
    waterDetails: [
      "Ertalab uyg'ongach 2 stakan (500 ml) suv",
      "Tushlikdan 20 daqiqa oldin 2 stakan suv",
      "Kechqurun 19:00 gacha qolgan me'yorni to'ldiring"
    ],
    workoutText: "30 ta turnik va otjimaniya bajaring.",
    workoutDetails: [
      "Ertalabki badantarbiya (10 daqiqa)",
      "Turnikda tortilish — 3x10",
      "Otjimaniya — 3x20"
    ],
    foodText: "Sabzavot va oqsil ko'p, fastfood yo'q.",
    foodDetails: [
      "Nonushta: 3 ta qaynatilgan tuxum, 1 bo'lak qora non, ko'k choy",
      "Tushlik: Tovuq go'shti va grechka, yangi sabzavotli salat",
      "Tamaddi: 1 ta olma va 1 hovuch yong'oq",
      "Kechki ovqat: 150g tvorog va qatiq"
    ]
  },
  {
    waterTarget: 2500,
    waterText: "Bugun 2,5 litr suv iching.",
    waterDetails: [
      "Har soatda 1 stakan (250 ml) atrofida suv iching",
      "Mashq vaqtida kichik qultumlarda iching"
    ],
    workoutText: "Tez yurish va brusya mashqlarini bajaring.",
    workoutDetails: [
      "Tez yurish yoki yugurish (20 daqiqa)",
      "Brusya — 3x12",
      "Press mashqlari — 3x25"
    ],
    foodText: "Yog'siz oqsil va foydali uglevodlar.",
    foodDetails: [
      "Nonushta: Suli bo'tqasi (ovsyanka) va banan",
      "Tushlik: Mol go'shtidan qaynatma sho'rva (yog'siz)",
      "Tamaddi: 1 stakan qatiq va 2 ta xurmo",
      "Kechki ovqat: Dimlangan sabzavotlar va tovuq filesi"
    ]
  },
  {
    waterTarget: 2750,
    waterText: "Bugun 2,75 litr suv iching.",
    waterDetails: [
      "Ertalab 500 ml suv bilan boshlang",
      "Kunduzgi faollikda 2,25 litr suv iching"
    ],
    workoutText: "Turnik, o'tirib-turish va planka bajaring.",
    workoutDetails: [
      "Turnikda tortilish — 4x8",
      "O'tirib-turish (Prisedaniya) — 3x25",
      "Planka — 3x1 daqiqa"
    ],
    foodText: "Tabiiy mahsulotlar, shakar va gazli ichimlik yo'q.",
    foodDetails: [
      "Nonushta: Omlet (3 ta tuxum) va pomidor-bodring",
      "Tushlik: Guruch va bug'da pishgan kotlet",
      "Tamaddi: Tvorog yoki qatiq",
      "Kechki ovqat: Yengil sabzavotli salat va ko'k choy"
    ]
  },
  {
    waterTarget: 2500,
    waterText: "Bugun 2,5 litr suv iching.",
    waterDetails: [
      "Kun davomida 10 stakan (250 ml) suvga yeting",
      "Uxlashdan 1,5 soat oldin ko'p suv ichmang"
    ],
    workoutText: "Yugurish, otjimaniya va turnik mashqlari.",
    workoutDetails: [
      "Ertalabki yugurish (15 daqiqa)",
      "Otjimaniya (keng va tor ushlash) — 4x15",
      "Turnikda oyoq ko'tarish — 3x12"
    ],
    foodText: "Tvorog, tuxum, dukkakli va sabzavotlar.",
    foodDetails: [
      "Nonushta: Tvorog asal bilan va 2 ta qaynatilgan tuxum",
      "Tushlik: Moshxo'rda yoki no'xatli taom",
      "Tamaddi: Mavsumiy meva",
      "Kechki ovqat: Qaynatilgan tovuq ko'kragi va bodring"
    ]
  },
  {
    waterTarget: 2500,
    waterText: "Bugun 2,5 litr suv iching.",
    waterDetails: [
      "Ertalabki va tushlik oralig'ida 1 litr suv",
      "Tushlikdan kechgacha 1,5 litr suv"
    ],
    workoutText: "Brusya, turnik va press mashqlarini bajaring.",
    workoutDetails: [
      "Brusya — 4x10",
      "Turnik — 3x10",
      "Press — 3x30"
    ],
    foodText: "Oqsil va yong'oqlar, qovurilgan ovqat yo'q.",
    foodDetails: [
      "Nonushta: Qora non, pishloq va 2 ta tuxum",
      "Tushlik: Baliq yoki tovuq go'shti grechka bilan",
      "Tamaddi: 1 hovuch bodom yoki yong'oq",
      "Kechki ovqat: 1 kosa qatiq va ko'katlar"
    ]
  },
  {
    waterTarget: 3000,
    waterText: "Bugun 3 litr suv iching.",
    waterDetails: [
      "Faol harakat kunida suv me'yorini 3 litrga yetkazing",
      "Har 2 soatda kamida 2 stakan suv iching"
    ],
    workoutText: "40 daqiqa faol yurish va cho'zilish mashqlari.",
    workoutDetails: [
      "Ochiq havoda faol yurish (40 daqiqa)",
      "Yengil cho'zilish (Stretching) mashqlari"
    ],
    foodText: "Yengil, toza va me'yoriy ovqatlaning.",
    foodDetails: [
      "Nonushta: Suli bo'tqasi va yong'oq",
      "Tushlik: Uyda tayyorlangan kam yog'li taom + ko'p salat",
      "Tamaddi: Olma yoki nok",
      "Kechki ovqat: Tvorog va ko'k choy"
    ]
  },
  {
    waterTarget: 2500,
    waterText: "Bugun 2,5 litr suv iching.",
    waterDetails: [
      "Kun davomida 2,5 litr suv bilan organizmni tetik tuting",
      "Shirinlik va ortiqcha tuzdan tiyiling"
    ],
    workoutText: "5000 qadam piyoda yurish va tiklanish.",
    workoutDetails: [
      "Dam olish kuni — 5000 qadam piyoda yurish"
    ],
    foodText: "Yengil ovqatlaning, 19:00 dan keyin og'ir yemang.",
    foodDetails: [
      "Nonushta: 3 ta tuxum, ko'katlar va ko'k choy",
      "Tushlik: Tovuq sho'rva va sabzavotlar",
      "Tamaddi: Qatiq va 2 ta xurmo",
      "Kechki ovqat: Yengil salat (19:00 dan oldin)"
    ]
  }
];

const todayKey = new Date().toISOString().split("T")[0];
const dayIndex = new Date().getDay();
const todayPlan = weeklyPlan[dayIndex];

const defaultState = {
  date: todayKey,
  waterDrunk: 0,
  workoutDone: false,
  foodDone: false,
  streak: 6,
  status: null,
  morningNotified: false,
  eveningNotified: false
};

let state = JSON.parse(localStorage.getItem("intizom_state_v1")) || { ...defaultState };

if (state.date !== todayKey) {
  if (state.status === null) {
    state.streak = 0;
  }
  state.date = todayKey;
  state.waterDrunk = 0;
  state.workoutDone = false;
  state.foodDone = false;
  state.status = null;
  state.morningNotified = false;
  state.eveningNotified = false;
  saveState();
}

function saveState() {
  localStorage.setItem("intizom_state_v1", JSON.stringify(state));
}

function injectModalStyles() {
  if (document.getElementById("intizom-modal-style")) return;
  const style = document.createElement("style");
  style.id = "intizom-modal-style";
  style.textContent = `
    .card.is-done {
      border-color: rgba(61, 220, 132, 0.5);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 0 36px rgba(61, 220, 132, 0.16), 0 24px 60px rgba(0, 0, 0, 0.45);
    }
    .card.is-done .num {
      color: var(--green);
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(6, 6, 8, 0.72);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
    .modal-backdrop.is-open {
      display: flex;
    }
    .modal-box {
      width: 100%;
      max-width: 420px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      animation: modalPop 0.2s ease;
    }
    @keyframes modalPop {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .modal-title {
      font-size: 24px;
      font-weight: 700;
    }
    .modal-close {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: rgba(255, 255, 255, 0.08);
      color: var(--text);
      font-size: 18px;
      cursor: pointer;
    }
    .modal-meta {
      font-size: 14px;
      color: var(--yellow);
      font-weight: 600;
    }
    .modal-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .modal-list li {
      padding: 12px 14px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 14px;
      line-height: 1.45;
      color: var(--text);
    }
    .modal-actions {
      display: flex;
      gap: 10px;
      margin-top: 4px;
    }
  `;
  document.head.appendChild(style);
}

function createModal() {
  if (document.getElementById("task-modal")) return;
  const backdrop = document.createElement("div");
  backdrop.id = "task-modal";
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal-box glass" role="dialog" aria-modal="true">
      <div class="modal-head">
        <h3 class="modal-title" id="modal-title"></h3>
        <button class="modal-close" id="modal-close" type="button" aria-label="Yopish">&times;</button>
      </div>
      <p class="modal-meta" id="modal-meta"></p>
      <ul class="modal-list" id="modal-list"></ul>
      <div class="modal-actions" id="modal-actions"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function openModal(type) {
  const backdrop = document.getElementById("task-modal");
  const titleEl = document.getElementById("modal-title");
  const metaEl = document.getElementById("modal-meta");
  const listEl = document.getElementById("modal-list");
  const actionsEl = document.getElementById("modal-actions");

  if (type === "water") {
    titleEl.textContent = "SUV";
    metaEl.textContent = `Ichilgan: ${state.waterDrunk} / ${todayPlan.waterTarget} ml`;
    listEl.innerHTML = todayPlan.waterDetails.map(item => `<li>${item}</li>`).join("");
    actionsEl.innerHTML = `
      <button class="btn btn-yes" id="add-water-btn" type="button">+250 ml qo'shish</button>
      <button class="btn btn-no" id="reset-water-btn" type="button">0 ml</button>
    `;
    document.getElementById("add-water-btn").addEventListener("click", () => {
      state.waterDrunk += 250;
      saveState();
      render();
      openModal("water");
    });
    document.getElementById("reset-water-btn").addEventListener("click", () => {
      state.waterDrunk = 0;
      saveState();
      render();
      openModal("water");
    });
  }

  if (type === "workout") {
    titleEl.textContent = "MASHQ";
    metaEl.textContent = state.workoutDone ? "Holat: Bajarildi" : "Holat: Bajarilmagan";
    listEl.innerHTML = todayPlan.workoutDetails.map(item => `<li>${item}</li>`).join("");
    actionsEl.innerHTML = `
      <button class="btn btn-yes" id="toggle-workout-btn" type="button">
        ${state.workoutDone ? "Bajarilmagan deb belgilash" : "Mashqni bajardim"}
      </button>
    `;
    document.getElementById("toggle-workout-btn").addEventListener("click", () => {
      state.workoutDone = !state.workoutDone;
      saveState();
      render();
      closeModal();
    });
  }

  if (type === "food") {
    titleEl.textContent = "OVQAT";
    metaEl.textContent = state.foodDone ? "Holat: Rejaga amal qilindi" : "Holat: Reja kutilmoqda";
    listEl.innerHTML = todayPlan.foodDetails.map(item => `<li>${item}</li>`).join("");
    actionsEl.innerHTML = `
      <button class="btn btn-yes" id="toggle-food-btn" type="button">
        ${state.foodDone ? "Bekor qilish" : "Ovqat rejasini bajardim"}
      </button>
    `;
    document.getElementById("toggle-food-btn").addEventListener("click", () => {
      state.foodDone = !state.foodDone;
      saveState();
      render();
      closeModal();
    });
  }

  backdrop.classList.add("is-open");
}

function closeModal() {
  const backdrop = document.getElementById("task-modal");
  if (backdrop) backdrop.classList.remove("is-open");
}

function setEveningStatus(answer) {
  const eveningEl = document.getElementById("evening");
  if (!eveningEl) return;

  eveningEl.classList.remove("is-success", "is-reset");

  if (answer === "yes") {
    if (state.status !== "yes") {
      state.streak += 1;
      state.status = "yes";
    }
    eveningEl.classList.add("is-success");
  } else {
    state.streak = 0;
    state.status = "no";
    eveningEl.classList.add("is-reset");
  }

  saveState();
  render();
}

function requestNotifications() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

function notify(title, body) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, { body });
  }
}

function checkReminders() {
  const hour = new Date().getHours();

  if (hour >= 7 && hour < 12 && !state.morningNotified) {
    notify(
      "Intizom — Bugungi vazifa",
      `${todayPlan.waterText} ${todayPlan.workoutText}`
    );
    state.morningNotified = true;
    saveState();
  }

  if (hour >= 20 && !state.eveningNotified) {
    notify(
      "Kun tugadi",
      "Rostini ayt, vijdonan javob ber — bugun berilgan vazifalarni bajardingmi?"
    );
    state.eveningNotified = true;
    saveState();
  }
}

function render() {
  const waterCard = document.getElementById("task-water");
  const workoutCard = document.getElementById("task-workout");
  const foodCard = document.getElementById("task-food");
  const eveningEl = document.getElementById("evening");
  const chainCountEl = document.getElementById("chain-count");
  const dots = document.querySelectorAll(".chain .dots .dot");

  if (waterCard) {
    const desc = waterCard.querySelector(".desc");
    if (desc) {
      desc.textContent = `${state.waterDrunk} / ${todayPlan.waterTarget} ml — ${todayPlan.waterText}`;
    }
    waterCard.classList.toggle("is-done", state.waterDrunk >= todayPlan.waterTarget);
  }

  if (workoutCard) {
    const desc = workoutCard.querySelector(".desc");
    if (desc) desc.textContent = todayPlan.workoutText;
    workoutCard.classList.toggle("is-done", state.workoutDone);
  }

  if (foodCard) {
    const desc = foodCard.querySelector(".desc");
    if (desc) desc.textContent = todayPlan.foodText;
    foodCard.classList.toggle("is-done", state.foodDone);
  }

  if (eveningEl) {
    eveningEl.classList.remove("is-success", "is-reset");
    if (state.status === "yes") eveningEl.classList.add("is-success");
    if (state.status === "no") eveningEl.classList.add("is-reset");
  }

  if (chainCountEl) {
    chainCountEl.textContent = state.streak;
  }

  if (dots.length === 7) {
    const completedDots = Math.min(state.streak, 6);
    dots.forEach((dot, idx) => {
      dot.classList.remove("on", "today");
      if (idx < completedDots) {
        dot.classList.add("on");
      } else if (idx === completedDots) {
        dot.classList.add(state.status === "yes" ? "on" : "today");
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  injectModalStyles();
  createModal();
  requestNotifications();

  document.querySelectorAll("#task-water, #task-water .arrow").forEach(el => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal("water");
    });
  });

  document.querySelectorAll("#task-workout, #task-workout .arrow").forEach(el => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal("workout");
    });
  });

  document.querySelectorAll("#task-food, #task-food .arrow").forEach(el => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal("food");
    });
  });

  const yesBtn = document.getElementById("btn-yes");
  const noBtn = document.getElementById("btn-no");

  if (yesBtn) yesBtn.addEventListener("click", () => setEveningStatus("yes"));
  if (noBtn) noBtn.addEventListener("click", () => setEveningStatus("no"));

  render();
  checkReminders();
  setInterval(checkReminders, 60000);
});