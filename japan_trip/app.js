// ========== 全域狀態 ==========
const STORAGE_KEY = 'japan_trip_2026';
const DEFAULT_RATE = 0.22; // 1 JPY ≈ 0.22 TWD

const CATEGORIES = [
  { id: 'food',     emoji: '🍱', name: '食' },
  { id: 'lodging',  emoji: '🛏', name: '住' },
  { id: 'transit',  emoji: '🚇', name: '行' },
  { id: 'fun',      emoji: '🎢', name: '樂' },
  { id: 'shopping', emoji: '🛍', name: '購' },
  { id: 'snack',    emoji: '🍡', name: '零食' },
  { id: 'gift',     emoji: '🎁', name: '伴手禮' },
  { id: 'other',    emoji: '💴', name: '其他' },
];

let state = {
  currentView: 'itinerary',
  currentDay: 0,
  edits: {},          // { dayIdx: { itemIdx: {time, title, location, note, price, transit} } }
  notes: {},          // { dayIdx: "today's notes" }
  expenses: [],       // [{id, day, category, name, amount}]
  rate: DEFAULT_RATE,
};

// 編輯/記帳 modal 暫存
let editTarget = null; // { dayIdx, itemIdx }
let expenseDraft = { id: null, category: 'food' };

// ========== 儲存 ==========
function saveState() {
  const data = {
    edits: state.edits,
    notes: state.notes,
    expenses: state.expenses,
    rate: state.rate,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    state.edits = data.edits || {};
    state.notes = data.notes || {};
    state.expenses = data.expenses || [];
    state.rate = data.rate || DEFAULT_RATE;
  } catch (e) {
    console.warn('Failed to load saved state', e);
  }
}

// ========== 資料合併 ==========
function getDayData(idx) {
  const day = TRIP_DATA[idx];
  const dayEdits = state.edits[idx] || {};
  const items = day.items.map((item, i) => {
    const edit = dayEdits[i];
    return edit ? { ...item, ...edit, _edited: true } : item;
  });
  return { ...day, items };
}

// ========== 初始化 ==========
function init() {
  loadState();
  renderDayPicker();
  renderCategoryPicker();
  setView('itinerary');
  selectDay(0);

  // 監聽匯率輸入即時更新 NT$
  document.getElementById('expAmount').addEventListener('input', updateTwdPreview);
}

// ========== Day Picker ==========
function renderDayPicker() {
  const picker = document.getElementById('dayPicker');
  picker.innerHTML = TRIP_DATA.map((d, i) => `
    <div class="day-card ${i === state.currentDay ? 'active' : ''}" data-day="${i}" onclick="selectDay(${i})">
      <div class="day-label">D${d.num}</div>
      <div class="weekday">${d.weekday}</div>
      <div class="day-num">${d.day}</div>
      <div class="month">${d.month}月</div>
    </div>
  `).join('');
}

function selectDay(idx) {
  if (idx < 0 || idx >= TRIP_DATA.length) return;
  state.currentDay = idx;

  document.querySelectorAll('.day-card').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });

  const activeCard = document.querySelectorAll('.day-card')[idx];
  if (activeCard) {
    activeCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  updateSlider();
  renderCurrentView();
}

function changeDay(delta) {
  selectDay(state.currentDay + delta);
}

function updateSlider() {
  const pct = (state.currentDay / (TRIP_DATA.length - 1)) * 100;
  document.getElementById('sliderFill').style.width = pct + '%';
  document.getElementById('sliderThumb').style.left = pct + '%';
  document.getElementById('sliderLabel').textContent = `Day ${state.currentDay + 1} / ${TRIP_DATA.length}`;
}

// ========== View 切換 ==========
function setView(viewName) {
  state.currentView = viewName;

  ['itinerary', 'map', 'budget', 'saved'].forEach(v => {
    document.getElementById('view-' + v).classList.toggle('hidden', v !== viewName);
  });

  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.view === viewName);
  });

  renderCurrentView();
}

function renderCurrentView() {
  if (state.currentView === 'itinerary') renderItinerary();
  if (state.currentView === 'map') renderMap();
  if (state.currentView === 'budget') renderBudget();
}

// ========== Itinerary View ==========
function renderItinerary() {
  const day = getDayData(state.currentDay);

  // Theme
  document.getElementById('themeCard').innerHTML = `
    <div>
      <div class="theme-title">📍 ${day.title}</div>
      <div class="theme-subtitle">${day.subtitle}</div>
    </div>
  `;

  // Timeline items
  const html = day.items.map((item, i) => {
    const tagsHtml = (item.tags || []).map(t => {
      const isAccent = ['住宿', '抵達', '起飛'].includes(t);
      return `<span class="tag ${isAccent ? 'accent' : ''}">${escapeHtml(t)}</span>`;
    }).join('');

    const locationHtml = item.location
      ? `<div class="location">📍 ${escapeHtml(item.location)}${item.price ? ` <span class="price">${escapeHtml(item.price)}</span>` : ''}</div>`
      : (item.price ? `<div class="price">${escapeHtml(item.price)}</div>` : '');
    const noteHtml = item.note ? `<div class="note">${escapeHtml(item.note)}</div>` : '';
    const backupHtml = item.backup ? `<div class="backup"><b>🆘</b> ${escapeHtml(item.backup)}</div>` : '';
    const editedMark = item._edited ? '<span title="已編輯">●</span> ' : '';

    return `
      <div class="timeline-item ${item.transit ? 'transit' : ''}">
        <div class="item-actions">
          ${item.location ? `<button class="mini-btn" title="在 Google Maps 打開" onclick="openMaps('${escapeAttr(item.location)}')">🗺</button>` : ''}
          <button class="mini-btn ${item._edited ? 'edited' : ''}" title="編輯" onclick="openEditModal(${state.currentDay}, ${i})">✎</button>
        </div>
        <div class="timeline-time">${escapeHtml(item.time)}</div>
        <div class="timeline-content">
          <div class="title">${editedMark}${escapeHtml(item.title)}</div>
          <div class="tags">${tagsHtml}</div>
          ${locationHtml}
          ${noteHtml}
          ${backupHtml}
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('dayContent').innerHTML = html;

  // Summary
  const summary = day.summary || [];
  document.getElementById('daySummary').innerHTML = `
    <h3>Today's Budget</h3>
    ${summary.map(s => `
      <div class="summary-row">
        <span>${escapeHtml(s.label)}</span>
        <span class="price">${escapeHtml(s.price)}</span>
      </div>
    `).join('')}
  `;

  // Notes
  const notesEl = document.getElementById('notesBody');
  notesEl.value = state.notes[state.currentDay] || '';
  notesEl.oninput = () => {
    state.notes[state.currentDay] = notesEl.value;
    saveState();
  };
}

// ========== Map View ==========
function renderMap() {
  const day = getDayData(state.currentDay);
  const placesWithLoc = day.items
    .map((item, i) => ({ ...item, _idx: i }))
    .filter(item => item.location);

  if (placesWithLoc.length === 0) {
    document.getElementById('mapFrame').src = 'about:blank';
    document.getElementById('mapList').innerHTML = `
      <div class="empty-state">這天沒有設定地點</div>
    `;
    return;
  }

  // 預設選第一個有地點的
  let selectedIdx = 0;
  showMapLocation(placesWithLoc[selectedIdx].location);

  document.getElementById('mapList').innerHTML = placesWithLoc.map((item, i) => `
    <div class="map-place ${i === selectedIdx ? 'active' : ''}" data-i="${i}" onclick="selectMapPlace(${i})">
      <div class="map-place-info">
        <div>
          <span class="place-time">${escapeHtml(item.time)}</span>
          <span class="place-name">${escapeHtml(item.title)}</span>
        </div>
        <div class="place-addr">${escapeHtml(item.location)}</div>
      </div>
      <div class="place-go" onclick="event.stopPropagation(); openMaps('${escapeAttr(item.location)}')">↗</div>
    </div>
  `).join('');

  // 暫存當天有地點的列表給 selectMapPlace 用
  window._currentMapPlaces = placesWithLoc;
}

function selectMapPlace(i) {
  const place = window._currentMapPlaces[i];
  if (!place) return;
  showMapLocation(place.location);
  document.querySelectorAll('.map-place').forEach((el, idx) => {
    el.classList.toggle('active', idx === i);
  });
}

function showMapLocation(query) {
  // 用 Google Maps 的 iframe embed（無 API key 版本）
  const encoded = encodeURIComponent(query);
  document.getElementById('mapFrame').src = `https://maps.google.com/maps?q=${encoded}&output=embed&z=15`;
}

function openMaps(query) {
  const encoded = encodeURIComponent(query);
  window.open(`https://www.google.com/maps/search/?api=1&query=${encoded}`, '_blank');
}

// ========== Budget View ==========
function renderBudget() {
  const dayExpenses = state.expenses.filter(e => e.day === state.currentDay);
  const dayTotal = dayExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const totalAll = state.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);

  document.getElementById('budgetAmount').textContent = `¥${dayTotal.toLocaleString()}`;
  document.getElementById('budgetTwd').textContent = `≈ NT$${Math.round(dayTotal * state.rate).toLocaleString()}`;
  document.getElementById('budgetCount').textContent = dayExpenses.length;
  document.getElementById('budgetTotal').textContent = `¥${totalAll.toLocaleString()}`;
  document.getElementById('budgetTotalTwd').textContent = `≈ NT$${Math.round(totalAll * state.rate).toLocaleString()}`;

  const listEl = document.getElementById('expenseList');
  if (dayExpenses.length === 0) {
    listEl.innerHTML = `<div class="empty-state">今天還沒有記錄消費<br>點下方「新增記帳」開始</div>`;
    return;
  }

  listEl.innerHTML = dayExpenses.map(exp => {
    const cat = CATEGORIES.find(c => c.id === exp.category) || CATEGORIES[CATEGORIES.length - 1];
    const twd = Math.round(exp.amount * state.rate);
    return `
      <div class="expense-item">
        <div class="expense-cat">${cat.emoji}</div>
        <div class="expense-info">
          <div class="expense-name">${escapeHtml(exp.name || cat.name)}</div>
          <div class="expense-meta">${cat.name}</div>
        </div>
        <div class="expense-amount">
          <div class="jpy">¥${Number(exp.amount).toLocaleString()}</div>
          <div class="twd">NT$${twd.toLocaleString()}</div>
        </div>
        <div class="expense-del" onclick="deleteExpense('${exp.id}')" title="刪除">×</div>
      </div>
    `;
  }).join('');
}

function openExpenseModal(existingId = null) {
  if (existingId) {
    const exp = state.expenses.find(e => e.id === existingId);
    if (!exp) return;
    expenseDraft = { id: existingId, category: exp.category };
    document.getElementById('expenseModalTitle').textContent = '編輯記帳';
    document.getElementById('expName').value = exp.name || '';
    document.getElementById('expAmount').value = exp.amount;
  } else {
    expenseDraft = { id: null, category: 'food' };
    document.getElementById('expenseModalTitle').textContent = '新增記帳';
    document.getElementById('expName').value = '';
    document.getElementById('expAmount').value = '';
  }
  updateCategorySelection();
  updateTwdPreview();
  document.getElementById('expenseModal').classList.add('show');
}

function renderCategoryPicker() {
  const picker = document.getElementById('catPicker');
  picker.innerHTML = CATEGORIES.map(c => `
    <div class="cat-option" data-cat="${c.id}" onclick="selectCategory('${c.id}')">
      <span class="cat-emoji">${c.emoji}</span>
      ${c.name}
    </div>
  `).join('');
}

function selectCategory(catId) {
  expenseDraft.category = catId;
  updateCategorySelection();
}

function updateCategorySelection() {
  document.querySelectorAll('.cat-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.cat === expenseDraft.category);
  });
}

function updateTwdPreview() {
  const amount = Number(document.getElementById('expAmount').value) || 0;
  document.getElementById('expTwd').value = Math.round(amount * state.rate);
}

function saveExpense() {
  const name = document.getElementById('expName').value.trim();
  const amount = Number(document.getElementById('expAmount').value);
  if (!amount || amount <= 0) {
    alert('請輸入有效金額');
    return;
  }

  if (expenseDraft.id) {
    const exp = state.expenses.find(e => e.id === expenseDraft.id);
    if (exp) {
      exp.name = name;
      exp.amount = amount;
      exp.category = expenseDraft.category;
    }
  } else {
    state.expenses.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      day: state.currentDay,
      category: expenseDraft.category,
      name,
      amount,
    });
  }

  saveState();
  closeModal('expenseModal');
  renderBudget();
}

function deleteExpense(id) {
  if (!confirm('確定要刪除這筆記帳？')) return;
  state.expenses = state.expenses.filter(e => e.id !== id);
  saveState();
  renderBudget();
}

// ========== Edit Modal ==========
function openEditModal(dayIdx, itemIdx) {
  editTarget = { dayIdx, itemIdx };
  const day = getDayData(dayIdx);
  const item = day.items[itemIdx];

  document.getElementById('editTime').value = parseTimeForInput(item.time);
  document.getElementById('editType').value = item.transit ? 'transit' : 'normal';
  document.getElementById('editTitle').value = item.title || '';
  document.getElementById('editLocation').value = item.location || '';
  document.getElementById('editNote').value = item.note || '';
  document.getElementById('editPrice').value = item.price || '';

  document.getElementById('editModal').classList.add('show');
}

function saveEdit() {
  if (!editTarget) return;
  const { dayIdx, itemIdx } = editTarget;

  const timeInput = document.getElementById('editTime').value;
  const fields = {
    time: timeInput || TRIP_DATA[dayIdx].items[itemIdx].time,
    title: document.getElementById('editTitle').value.trim() || TRIP_DATA[dayIdx].items[itemIdx].title,
    location: document.getElementById('editLocation').value.trim(),
    note: document.getElementById('editNote').value.trim(),
    price: document.getElementById('editPrice').value.trim(),
    transit: document.getElementById('editType').value === 'transit',
  };

  if (!state.edits[dayIdx]) state.edits[dayIdx] = {};
  state.edits[dayIdx][itemIdx] = fields;

  saveState();
  closeModal('editModal');
  renderItinerary();
}

function resetItemEdit() {
  if (!editTarget) return;
  if (!confirm('重置這項行程為原始內容？')) return;

  const { dayIdx, itemIdx } = editTarget;
  if (state.edits[dayIdx]) {
    delete state.edits[dayIdx][itemIdx];
    if (Object.keys(state.edits[dayIdx]).length === 0) {
      delete state.edits[dayIdx];
    }
  }
  saveState();
  closeModal('editModal');
  renderItinerary();
}

function parseTimeForInput(timeStr) {
  // 把 "10:00" 直接給 <input type=time>
  const m = (timeStr || '').match(/(\d{1,2}):(\d{2})/);
  if (!m) return '';
  return `${m[1].padStart(2, '0')}:${m[2]}`;
}

// ========== Settings ==========
function openSettings() {
  document.getElementById('rateInput').value = state.rate;
  document.getElementById('settingsModal').classList.add('show');
}

function saveSettings() {
  const rate = Number(document.getElementById('rateInput').value);
  if (rate > 0) {
    state.rate = rate;
    saveState();
  }
  closeModal('settingsModal');
  if (state.currentView === 'budget') renderBudget();
}

function confirmResetAll() {
  if (!confirm('⚠ 確定要重置所有編輯、筆記、記帳？此操作無法復原')) return;
  localStorage.removeItem(STORAGE_KEY);
  state.edits = {};
  state.notes = {};
  state.expenses = [];
  state.rate = DEFAULT_RATE;
  closeModal('settingsModal');
  renderCurrentView();
}

// ========== Modal 共用 ==========
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

// 點 modal 外面關閉
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) el.classList.remove('show');
  });
});

// ========== 鍵盤 ==========
document.addEventListener('keydown', (e) => {
  // 編輯中不要切換
  if (document.activeElement.tagName === 'INPUT' ||
      document.activeElement.tagName === 'TEXTAREA' ||
      document.activeElement.tagName === 'SELECT') return;
  if (document.querySelector('.modal-overlay.show')) return;

  if (e.key === 'ArrowLeft') changeDay(-1);
  if (e.key === 'ArrowRight') changeDay(1);
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
  }
});

// ========== HTML escape ==========
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/`/g, '&#96;');
}

// ========== PWA: Service Worker 註冊 ==========
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('[PWA] Service Worker 已註冊', reg.scope))
      .catch(err => console.warn('[PWA] Service Worker 註冊失敗', err));
  });
}

// ========== PWA: 安裝橫幅 ==========
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  // 如果使用者沒關過就顯示
  if (!localStorage.getItem('install_dismissed')) {
    setTimeout(() => {
      document.getElementById('installBanner').classList.add('show');
    }, 2000);
  }
});

function triggerInstall() {
  if (!deferredInstallPrompt) {
    // iOS 沒有 beforeinstallprompt → 教學
    alert('📱 在 iPhone 安裝方法：\n\n1. 點 Safari 下方分享按鈕 ⬆\n2. 選擇「加入主畫面」\n3. 點右上「新增」\n\n之後從主畫面打開就跟 App 一樣！');
    dismissInstall();
    return;
  }
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(() => {
    deferredInstallPrompt = null;
    dismissInstall();
  });
}

function dismissInstall() {
  document.getElementById('installBanner').classList.remove('show');
  localStorage.setItem('install_dismissed', '1');
}

// iOS Safari 偵測（沒有 beforeinstallprompt）→ 顯示橫幅教學模式
function isIosSafari() {
  const ua = window.navigator.userAgent;
  const isIos = /iPhone|iPad|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  return isIos && isSafari && !isStandalone;
}

if (isIosSafari() && !localStorage.getItem('install_dismissed')) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('installBanner').classList.add('show');
    }, 2500);
  });
}

// 啟動
init();
