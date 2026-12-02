const devices = new Array(
  { id: 1, name: "iPhone 16 Pro Max 256GB", cat: "smartfon", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbyEwk1h2JF2u6bU4o6eUatl52jx6g6mE30UOwhFaeZg&s=10", color1: "#1e3a8a", color2: "#0284c7", screen: "6.9\" LTPO Super Retina 120Hz", cpu: "Apple A18 Pro", ram: "8/256 GB", camera: "48MP ProRAW 5x", battery: "4685 mAs", history: new Array(18500000, 18100000, 17800000, 17500000, 17200000, 16950000), prices: { "Uzum Market": 16950000, "Olcha.uz": 17100000, "Texnomart": 17650000, "Mediapark": 17500000 } },
  { id: 2, name: "Samsung Galaxy S24 Ultra", cat: "smartfon", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHkmhpJfeNaMm9VGfOzbDzOskG4TOe51vBdCug9FZdRQ&s=10", color1: "#312e81", color2: "#4f46e5", screen: "6.8\" Dynamic AMOLED 2X", cpu: "Snapdragon 8 Gen 3", ram: "12/512 GB", camera: "200MP Quad AI", battery: "5000 mAs", history: new Array(16200000, 15800000, 15400000, 15100000, 14800000, 14550000), prices: { "Uzum Market": 14800000, "Olcha.uz": 14550000, "Texnomart": 15200000, "Mediapark": 15100000 } },
  { id: 3, name: "MacBook Air 13.6\" M3", cat: "noutbuk", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ352KM73hdd_SNYEOEmgVg6Nji32Xxmr18yWz5CD0MLg&s=10", color1: "#064e3b", color2: "#059669", screen: "13.6\" Liquid Retina", cpu: "Apple M3 8-Core", ram: "16/512 GB", camera: "1080p FaceTime", battery: "18 soat", history: new Array(16800000, 16400000, 16100000, 15800000, 15500000, 15300000), prices: { "Uzum Market": 15300000, "Olcha.uz": 15600000, "Texnomart": 16100000, "Mediapark": 15950000 } },
  { id: 4, name: "ASUS ROG Zephyrus G16", cat: "noutbuk", img: "https://rog.asus.com/media/170728681833.jpg", color1: "#7f1d1d", color2: "#dc2626", screen: "16\" OLED 240Hz", cpu: "Core Ultra 9 + RTX 4070", ram: "32GB / 1TB", camera: "1080p IR", battery: "90 Vt·soat", history: new Array(23200000, 22800000, 22500000, 22100000, 21700000, 21400000), prices: { "Uzum Market": 21900000, "Olcha.uz": 21400000, "Texnomart": 22500000, "Mediapark": 22300000 } },
  { id: 5, name: "iPad Pro 13\" M4 OLED", cat: "planshet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdBCl31VpwY6bZNwGeITRxBQUZWPraQnu80gnY3Dqajw&s=10", color1: "#1e293b", color2: "#0ea5e9", screen: "13\" Tandem OLED", cpu: "Apple M4", ram: "8/256 GB", camera: "12MP + LiDAR", battery: "10 soat", history: new Array(17500000, 17200000, 16900000, 16700000, 16400000, 16200000), prices: { "Uzum Market": 16200000, "Olcha.uz": 16450000, "Texnomart": 16900000, "Mediapark": 16750000 } },
  { id: 6, name: "Apple Watch Ultra 2", cat: "soat", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSnrHO05co0npjRZNt1Ylb68zyVWKBIsm2n87R3rz3qw&s=10", color1: "#78350f", color2: "#d97706", screen: "1.92\" LTPO 3000 nit", cpu: "Apple S9 SiP", ram: "64 GB", camera: "Yo'q", battery: "36 soat", history: new Array(10400000, 10100000, 9900000, 9700000, 9500000, 9300000), prices: { "Uzum Market": 9450000, "Olcha.uz": 9300000, "Texnomart": 9850000, "Mediapark": 9790000 } },
  { id: 7, name: "Xiaomi 14 Ultra Leica", cat: "smartfon", img: "https://olcha.uz/image/675x900/products/supplier/stores/1/2023-08-19/53sj9er4i2c5qeWBonIFFr8CYlUkFLX0NVeIdbVPur2QqbeKtvbpSI3cBO5P.jpg", color1: "#134e4a", color2: "#0d9488", screen: "6.73\" AMOLED 120Hz", cpu: "Snapdragon 8 Gen 3", ram: "16/512 GB", camera: "Leica 50MP Quad", battery: "5000 mAs", history: new Array(13900000, 13600000, 13300000, 13100000, 12850000, 12650000), prices: { "Uzum Market": 12650000, "Olcha.uz": 12900000, "Texnomart": 13400000, "Mediapark": 13250000 } },
  { id: 8, name: "Lenovo Legion Slim 5", cat: "noutbuk", img: "https://p3-ofp.static.pub//fes/cms/2024/09/12/0htn589or1vvi4zfkiwlxw8zorx5tm707792.png?width=328&height=328", color1: "#1e1b4b", color2: "#4338ca", screen: "16\" WQXGA 165Hz", cpu: "Ryzen 7 + RTX 4060", ram: "16GB / 1TB", camera: "1080p HD", battery: "80 Vt·soat", history: new Array(15200000, 14900000, 14600000, 14300000, 14050000, 13850000), prices: { "Uzum Market": 14100000, "Olcha.uz": 13850000, "Texnomart": 14600000, "Mediapark": 14450000 } },
  { id: 9, name: "Galaxy Tab S9 Ultra", cat: "planshet", img: "https://m.media-amazon.com/images/I/71O5U+2PKWL._AC_UF1000,1000_QL80_.jpg", color1: "#3b0764", color2: "#7e22ce", screen: "14.6\" AMOLED 120Hz", cpu: "Snapdragon 8 Gen 2", ram: "12/256 GB", camera: "13MP + 8MP", battery: "11200 mAs", history: new Array(13400000, 13100000, 12800000, 12600000, 12350000, 12150000), prices: { "Uzum Market": 12400000, "Olcha.uz": 12150000, "Texnomart": 12800000, "Mediapark": 12700000 } },
  { id: 10, name: "Galaxy Watch 6 Classic", cat: "soat", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ6YzruXZcRmsiMaCrY1spFu-nlOoSEcW2e6cuxAsYbQ&s=10", color1: "#0f172a", color2: "#334155", screen: "1.5\" Super AMOLED", cpu: "Exynos W930", ram: "2/16 GB", camera: "Yo'q", battery: "40 soat", history: new Array(4200000, 4050000, 3900000, 3800000, 3690000, 3590000), prices: { "Uzum Market": 3650000, "Olcha.uz": 3590000, "Texnomart": 3950000, "Mediapark": 3890000 } },
  { id: 11, name: "Google Pixel 9 Pro XL", cat: "smartfon", img: "https://i.ebayimg.com/images/g/nG0AAeSwhgxpuFT0/s-l1200.jpg", color1: "#065f46", color2: "#10b981", screen: "6.8\" LTPO OLED", cpu: "Google Tensor G4", ram: "16/256 GB", camera: "50MP + 48MP + 48MP", battery: "5060 mAs", history: new Array(14900000, 14600000, 14400000, 14100000, 13900000, 13700000), prices: { "Uzum Market": 13700000, "Olcha.uz": 13950000, "Texnomart": 14400000, "Mediapark": 14250000 } },
  { id: 12, name: "Huawei MatePad Pro 13.2", cat: "planshet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDH9tpK49BXRdMdO-vRAcDhedt0rheycDPGH4Jy3ppow&s=10", color1: "#701a75", color2: "#c026d3", screen: "13.2\" Flexible OLED", cpu: "Kirin 9000S", ram: "12/512 GB", camera: "13MP + 8MP", battery: "10100 mAs", history: new Array(10800000, 10500000, 10200000, 10000000, 9800000, 9650000), prices: { "Uzum Market": 9800000, "Olcha.uz": 9650000, "Texnomart": 10200000, "Mediapark": 10100000 } }
);



let compareList = JSON.parse(localStorage.getItem("tpCompare")) || [];
let priceAlerts = JSON.parse(localStorage.getItem("tpAlerts")) || [];
let activeCat = "all";
let sortBy = "default";
let searchQuery = "";
let maxBudget = 25000000;
let payMode = "cash";

function formatUZS(val) {
  const num = payMode === "installment" ? Math.round(val / 12) : Math.round(val);
  const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return payMode === "installment" ? `${formatted} so'm/oy` : `${formatted} so'm`;
}

// Haqiqiy rasm havolasini qaytaradi
function buildDeviceSVG(d) {
  return d.img;
}

// Agar biror haqiqiy rasm internet sababli ochilmay qolsa, zaxira karta chiqaradi
document.addEventListener("error", function (e) {
  const t = e.target;
  if (t && t.tagName && t.tagName.toLowerCase() === "img" && !t.dataset.fb) {
    t.dataset.fb = "1";
    const d = devices.find(item => item.name === t.alt) || { id: 0, name: t.alt || "TechPulse", color1: "#1e3a8a", color2: "#0284c7", cpu: "Original", ram: "2026" };
    const svg = `<svg xmlns="http://w3.org" width="600" height="340" viewBox="0 0 600 340"><defs><linearGradient id="g${d.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${d.color1}"/><stop offset="100%" stop-color="${d.color2}"/></linearGradient></defs><rect width="600" height="340" fill="url(#g${d.id})"/><text x="300" y="175" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle" fill="white">${d.name}</text><text x="300" y="210" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="#e2e8f0">${d.cpu} • ${d.ram}</text></svg>`;
    t.src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
}, true);


function buildSparkline(history) {
  const min = Math.min(...history);
  const max = Math.max(...history);
  const points = history.map((val, idx) => {
    const x = idx * 22 + 5;
    const y = 26 - ((val - min) / (max - min || 1)) * 20;
    return `${x},${y}`;
  }).join(" ");

  return `
    <svg width="120" height="30" viewBox="0 0 120 30">
      <polyline fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" points="${points}" />
    </svg>`;
}

function getStats(prices) {
  const arr = Object.entries(prices).sort((a, b) => a[1] - b[1]);
  return {
    minStore: arr[0][0],
    minPrice: arr[0][1],
    maxPrice: arr[arr.length - 1][1],
    diff: arr[arr.length - 1][1] - arr[0][1]
  };
}

function renderGrid() {
  const grid = document.getElementById("devicesGrid");
  let list = devices.filter(d => {
    const st = getStats(d.prices);
    const matchCat = activeCat === "all" || d.cat === activeCat;
    const matchBudget = st.minPrice <= maxBudget;
    const matchSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.cpu.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchBudget && matchSearch;
  });

  if (sortBy === "min-price") list.sort((a, b) => getStats(a.prices).minPrice - getStats(b.prices).minPrice);
  if (sortBy === "max-diff") list.sort((a, b) => getStats(b.prices).diff - getStats(a.prices).diff);

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;color:#94a3b8;">Belgilangan byudjet yoki qidiruv bo'yicha qurilma topilmadi.</p>`;
    return;
  }

  list.forEach(d => {
    const st = getStats(d.prices);
    const inComp = compareList.includes(d.id);
    const dropPct = Math.round(((d.history[0] - d.history[5]) / d.history[0]) * 100);

    const card = document.createElement("div");
    card.className = "device-card";
    card.innerHTML = `
      <div class="card-top">
        <span class="cat-pill">${d.cat}</span>
        <span class="diff-pill">Foyda: ${Math.round(st.diff / 1000)} ming so'm</span>
      </div>
      <div class="svg-stage">
        <img src="${buildDeviceSVG(d)}" alt="${d.name}">
      </div>
      <h3 class="dev-title">${d.name}</h3>
      <p class="dev-spec">${d.screen} • ${d.camera}</p>
      
      <div class="sparkline-box">
        <div>
          <span class="spark-label">6 oylik narx dinamikasi</span>
          <div class="spark-trend">▼ -${dropPct}% arzonlashgan</div>
        </div>
        ${buildSparkline(d.history)}
      </div>

      <div class="price-panel">
        <div class="p-top">
          <span>${payMode === "installment" ? "12 oylik eng arzon:" : "Eng arzon do'kon:"}</span>
          <span class="p-store">🏆 ${st.minStore}</span>
        </div>
        <div class="p-main">${formatUZS(st.minPrice)}</div>
      </div>

      <div class="btn-pair">
        <button class="btn-stores" onclick="openDetailModal(${d.id})">🏪 Do'konlar & 🔔</button>
        <button class="btn-comp ${inComp ? "active" : ""}" onclick="toggleCompare(${d.id})">
          ${inComp ? "✓ Tanlangan" : "+ Solishtirish"}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}
function setPayMode(mode) {
  payMode = mode;
  document.getElementById("cashModeBtn").classList.toggle("active", mode === "cash");
  document.getElementById("installmentModeBtn").classList.toggle("active", mode === "installment");
  renderGrid();
}

function openDetailModal(id) {
  const d = devices.find(item => item.id === id);
  const sorted = Object.entries(d.prices).sort((a, b) => a[1] - b[1]);

  const rows = sorted.map(([store, price], idx) => `
    <div class="store-row ${idx === 0 ? "best" : ""}">
      <div>
        <strong>${store}</strong>
        ${idx === 0 ? `<span style="display:block;font-size:11px;color:#10b981;">✅ Eng arzon narx</span>` : ""}
      </div>
      <strong>${formatUZS(price)}</strong>
    </div>
  `).join("");

  document.getElementById("detailModalBody").innerHTML = `
    <div class="modal-top">
      <h3>${d.name}</h3>
      <button class="x-close" onclick="closeModals()">✕</button>
    </div>
    <p style="font-size:13px;color:#94a3b8;margin-bottom:12px;">Barcha 4 do'kondagi joriy narxlar:</p>
    ${rows}
    <div class="alert-form">
      <input type="number" id="targetPriceInput" placeholder="Kutilayotgan narx (so'mda)...">
      <button onclick="savePriceAlert(${d.id})">🔔 Kuzatish</button>
    </div>
  `;
  document.getElementById("detailModal").classList.add("active");
}

function savePriceAlert(id) {
  const val = parseInt(document.getElementById("targetPriceInput").value);
  if (!val || val < 100000) {
    showToast("⚠️ To'g'ri narx kiriting!");
    return;
  }
  const d = devices.find(item => item.id === id);
  priceAlerts = [{ id, name: d.name, target: val }, ...priceAlerts.filter(a => a.id !== id)];
  localStorage.setItem("tpAlerts", JSON.stringify(priceAlerts));
  updateAlertBadge();
  closeModals();
  showToast(`🔔 "${d.name}" narxi kuzatuvga qo'yildi!`);
}

function updateAlertBadge() {
  document.getElementById("alertCount").textContent = priceAlerts.length;
}

document.getElementById("openAlertsBtn").onclick = () => {
  const body = document.getElementById("alertsListBody");
  if (priceAlerts.length === 0) {
    body.innerHTML = `<p style="text-align:center;color:#94a3b8;padding:30px;">Hozircha kuzatuvdagi qurilmalar yo'q.</p>`;
  } else {
    body.innerHTML = priceAlerts.map(a => `
      <div class="store-row">
        <div>
          <strong>${a.name}</strong>
          <span style="display:block;font-size:12px;color:#38bdf8;">Maqsadli narx: ${a.target.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm</span>
        </div>
        <button onclick="removeAlert(${a.id})" style="background:none;border:none;color:#ef4444;cursor:pointer;">O'chirish</button>
      </div>
    `).join("");
  }
  document.getElementById("alertsModal").classList.add("active");
};

function removeAlert(id) {
  priceAlerts = priceAlerts.filter(a => a.id !== id);
  localStorage.setItem("tpAlerts", JSON.stringify(priceAlerts));
  updateAlertBadge();
  document.getElementById("openAlertsBtn").click();
}

function toggleCompare(id) {
  if (compareList.includes(id)) {
    compareList = compareList.filter(i => i !== id);
    showToast("Ro'yxatdan olib tashlandi");
  } else {
    if (compareList.length >= 3) {
      showToast("⚠️ Maksimum 3 ta qurilmani solishtirish mumkin!");
      return;
    }
    compareList.push(id);
    showToast("⚖️ Solishtirishga qo'shildi!");
  }
  localStorage.setItem("tpCompare", JSON.stringify(compareList));
  renderGrid();
  updateDock();
}

function clearCompare() {
  compareList = [];
  localStorage.removeItem("tpCompare");
  renderGrid();
  updateDock();
}

function updateDock() {
  document.getElementById("compCount").textContent = compareList.length;
  const dock = document.getElementById("compareDock");
  const wrap = document.getElementById("dockItems");
  if (compareList.length === 0) {
    dock.classList.remove("active");
    return;
  }
  dock.classList.add("active");
  wrap.innerHTML = compareList.map(id => {
    const d = devices.find(item => item.id === id);
    return `<div class="dock-chip"><span>${d.name}</span><button onclick="toggleCompare(${d.id})">✕</button></div>`;
  }).join("");
}

function openCompareModal() {
  const wrap = document.getElementById("compareTableWrap");
  if (compareList.length === 0) {
    wrap.innerHTML = `<p style="text-align:center;padding:30px;color:#94a3b8;">Solishtirish uchun qurilmalarni tanlang.</p>`;
    document.getElementById("compareModal").classList.add("active");
    return;
  }

  const sel = compareList.map(id => devices.find(d => d.id === id));
  const stores = ["Uzum Market", "Olcha.uz", "Texnomart", "Mediapark"];

  const storeRows = stores.map(st => {
    const minVal = Math.min(...sel.map(d => d.prices[st]));
    return `
      <tr>
        <th>🏪 ${st}</th>
        ${sel.map(d => {
          const val = d.prices[st];
          const win = val === minVal && sel.length > 1;
          return `<td class="${win ? "win-cell" : ""}">${formatUZS(val)} ${win ? "✅" : ""}</td>`;
        }).join("")}
      </tr>`;
  }).join("");

  wrap.innerHTML = `
    <table class="comp-table">
      <tr><th>Model</th>${sel.map(d => `<td><strong>${d.name}</strong></td>`).join("")}</tr>
      ${storeRows}
      <tr><th>Ekran</th>${sel.map(d => `<td>${d.screen}</td>`).join("")}</tr>
      <tr><th>Protsessor</th>${sel.map(d => `<td>${d.cpu}</td>`).join("")}</tr>
      <tr><th>Xotira</th>${sel.map(d => `<td>${d.ram}</td>`).join("")}</tr>
      <tr><th>Kamera</th>${sel.map(d => `<td>${d.camera}</td>`).join("")}</tr>
      <tr><th>Batareya</th>${sel.map(d => `<td>${d.battery}</td>`).join("")}</tr>
    </table>`;
  document.getElementById("compareModal").classList.add("active");
}

document.getElementById("openTableBtn").onclick = openCompareModal;

function closeModals() {
  document.getElementById("compareModal").classList.remove("active");
  document.getElementById("detailModal").classList.remove("active");
  document.getElementById("alertsModal").classList.remove("active");
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderGrid();
  };
});

document.getElementById("budgetSlider").oninput = e => {
  maxBudget = parseInt(e.target.value);
  document.getElementById("budgetValue").textContent = maxBudget.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  renderGrid();
};

document.getElementById("sortSelect").onchange = e => { sortBy = e.target.value; renderGrid(); };
document.getElementById("searchModel").oninput = e => { searchQuery = e.target.value; renderGrid(); };

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

renderGrid();
updateDock();
updateAlertBadge();

