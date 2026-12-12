// ==================== 页面元素获取 ====================
const clothNoInput = document.getElementById('clothNo');
const cfValueEl = document.getElementById('cfValue');
const copyCfBtn = document.getElementById('copyCfBtn');
const lengthInput = document.getElementById('length');
const weightInput = document.getElementById('weight');
const resultEl = document.getElementById('result');
const clothValidEl = document.getElementById('clothValid');
const suggestBox = document.getElementById('suggestBox');   // 模糊查询下拉容器
const recentWrap = document.getElementById('recentWrap');
const recentChips = document.getElementById('recentChips');

// ==================== 布号配置数据（内置默认值）====================
const DEFAULT_CLOTH_DATA = [
  { clothNo: "OD03186A", cf: 2.631952 }, { clothNo: "OJ06827A", cf: 5.579954 },
  { clothNo: "OJ08247A", cf: 2.973133 }, { clothNo: "OJ08248A", cf: 2.828389 },
  { clothNo: "OJ08349A", cf: 3.626297 }, { clothNo: "OJ08415A", cf: 2.973133 },
  { clothNo: "OR05890A", cf: 2.471601 }, { clothNo: "YH00052A", cf: 3.128636 },
  { clothNo: "YH00064A", cf: 3.128636 }, { clothNo: "ZH00050A", cf: 2.278241 },
  { clothNo: "ZH00063A", cf: 2.278241 }, { clothNo: "ZH00052A", cf: 3.128636 },
  { clothNo: "ZH00064A", cf: 3.128636 }, { clothNo: "ZH00065A", cf: 3.128636 },
  { clothNo: "ZHP0026A", cf: 2.676390 }, { clothNo: "ZHP0041A", cf: 2.585356 },
  { clothNo: "ZHP0045A", cf: 2.585356 }, { clothNo: "ZHP0051A", cf: 2.702433 },
  { clothNo: "ZJ13848A", cf: 4.643133 }, { clothNo: "ZJ13973A", cf: 4.133650 },
  { clothNo: "ZJ13975A", cf: 3.856239 }, { clothNo: "ZJ14148A", cf: 5.889548 },
  { clothNo: "ZJ14150A", cf: 5.846499 }, { clothNo: "ZJ14224A", cf: 5.812916 },
  { clothNo: "ZJ14239A", cf: 5.542249 }, { clothNo: "ZJ14299A", cf: 5.330976 },
  { clothNo: "ZJ15057A", cf: 5.330976 }, { clothNo: "ZJ14500A", cf: 5.812916 },
  { clothNo: "ZJ14501A", cf: 5.889548 }, { clothNo: "ZJ14582A", cf: 5.812916 },
  { clothNo: "ZJ14764A", cf: 5.542249 }, { clothNo: "ZN02320A", cf: 2.749641 },
  { clothNo: "ZN02331A", cf: 2.889161 }, { clothNo: "ZN02340A", cf: 2.749641 },
  { clothNo: "ZN02342A", cf: 2.806048 }, { clothNo: "ZRP0012A", cf: 3.355431 },
  { clothNo: "ZRP0014A", cf: 4.381832 }, { clothNo: "ZRP0026A", cf: 2.997741 },
  { clothNo: "ZRP0030A", cf: 4.351556 }, { clothNo: "ZRP0035A", cf: 4.473237 },
  { clothNo: "ZJ14666A", cf: 4.976888 }, { clothNo: "ZJ14864A", cf: 5.812916 },
  { clothNo: "OD03458A", cf: 2.631952 }, { clothNo: "OJ09107A", cf: 5.579954 },
  { clothNo: "OR06195A", cf: 2.327745 }, { clothNo: "ZA03573A", cf: 4.424922 },
  { clothNo: "ZH00081A", cf: 3.939295 }, { clothNo: "ZHP0075A", cf: 2.643807 },
  { clothNo: "ZHP0078A", cf: 2.650465 }, { clothNo: "ZHP0100A", cf: 2.676390 },
  { clothNo: "ZJ14429A", cf: 4.133650 }, { clothNo: "ZJ15249A", cf: 5.812916 },
  { clothNo: "ZJ15250A", cf: 5.542249 }, { clothNo: "ZJ15283A", cf: 4.976888 },
  { clothNo: "ZJH0033A", cf: 6.111378 }, { clothNo: "ZJH0034A", cf: 6.111378 },
  { clothNo: "ZJH0035A", cf: 6.111378 }, { clothNo: "ZJM0411C", cf: 3.821148 },
  { clothNo: "ZRP0033A", cf: 2.976208 }, { clothNo: "ZRP0034A", cf: 3.432779 },
  { clothNo: "ZRP0037A", cf: 4.351556 }, { clothNo: "ZRP0038A", cf: 4.351556 },
  { clothNo: "ZJH0037A", cf: 6.111378 }, { clothNo: "ZJ15277A", cf: 3.796446 },
  { clothNo: "ZH00089A", cf: 3.128636 }, { clothNo: "ZH00090A", cf: 3.128636 },
  { clothNo: "ZH00091A", cf: 2.278241 }, { clothNo: "ZH00092A", cf: 3.939295 },
  { clothNo: "ZHP0131A", cf: 2.676390 }, { clothNo: "ZHP0132A", cf: 2.702433 },
  { clothNo: "ZJ15503A", cf: 5.330976 }
];

// ==================== 本地持久化 ====================
const STORAGE_KEY = 'topt_cloth_data_v1';
let clothData = loadClothData();

function loadClothData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const arr = JSON.parse(saved);
      if (Array.isArray(arr) && arr.length) return arr;
    }
  } catch (e) { /* 数据异常时回退默认 */ }
  return DEFAULT_CLOTH_DATA.slice();
}
// ==================== Toast 通知（替代阻塞式 alert）====================
function toast(msg, type) {
  type = type || 'info';
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  const icon = type === 'success' ? 'i-check'
             : type === 'error' ? 'i-x' : 'i-info';
  el.innerHTML = '<span class="toast__icon"><svg class="icon" aria-hidden="true">'
               + '<use href="#' + icon + '"></use></svg></span>'
               + '<span class="toast__msg"></span>';
  el.querySelector('.toast__msg').textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity .25s, transform .25s';
    el.style.opacity = '0'; el.style.transform = 'translateY(-8px)';
    setTimeout(() => el.remove(), 250);
  }, 2200);
}

// ==================== 结果横幅（替代纯文本提示）====================
function setResult(type, msg) {
  if (!type) { resultEl.className = 'result hidden'; resultEl.innerHTML = ''; return; }
  const map = {
    success: ['result--success', 'i-check'],
    warn:    ['result--warn',    'i-alert'],
    error:   ['result--error',   'i-x']
  };
  const [cls, icon] = map[type] || map.success;
  resultEl.className = 'result ' + cls;
  resultEl.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + icon + '"></use></svg><span></span>';
  resultEl.querySelector('span').textContent = msg;
}

// ==================== 布号模糊查询 ====================
let suggestMatches = [];   // 当前候选列表
let activeIndex = -1;      // 键盘高亮索引

clothNoInput.addEventListener('input', (e) => {
  // 输入自动转大写，避免大小写带来的匹配困扰
  const pos = clothNoInput.selectionStart;
  clothNoInput.value = clothNoInput.value.toUpperCase();
  try { clothNoInput.setSelectionRange(pos, pos); } catch (err) {}

  // 布号一旦被用户改动，上一布号的米长/重量换算结果即失效，先清空
  clearCalcOutputs(false);

  const keyword = clothNoInput.value.trim();

  if (keyword.length === 0) {
    hideSuggest();
    clothValidEl.className = 'hidden';
    cfValueEl.textContent = '未查询到';
    toggleCopyCf(false);
    setResult('');
    return;
  }

  // 优先「8位精确匹配」——命中即直接确认
  const exact = clothData.find(it => it.clothNo.toUpperCase() === keyword);
  if (keyword.length === 8 && exact) {
    confirmCloth(exact.clothNo);
    return;
  }

  // 否则做「模糊匹配」：输入是布号的子串即命中（不区分大小写）
  const matches = clothData.filter(it => it.clothNo.toUpperCase().includes(keyword));

  // 模糊结果只剩唯一一条时直接自动确认，省去再选一次
  // 删除输入时不触发，避免用户回删修正时被打断
  const isDeleting = !!e.inputType && e.inputType.indexOf('delete') === 0;
  if (matches.length === 1 && !isDeleting) {
    confirmCloth(matches[0].clothNo);
    return;
  }

  renderSuggest(matches, keyword);

  if (matches.length > 0) {
    clothValidEl.textContent = matches.length + ' 条匹配';
    clothValidEl.className = 'field__hint is-info';
    cfValueEl.textContent = '请从下拉中选择';
    toggleCopyCf(false);
  } else {
    clothValidEl.textContent = '未匹配到';
    clothValidEl.className = 'field__hint is-bad';
    cfValueEl.textContent = '未查询到';
    toggleCopyCf(false);
  }
});

// 确认布号：回填完整布号、标记已匹配并带出 C/F。
// 自动确认时焦点留在布号框，避免打断用户正在进行的输入；
// 用户按 Enter / ↓ 或直接点米长即可继续。
function confirmCloth(clothNo) {
  clothNoInput.value = clothNo;
  hideSuggest();
  clothValidEl.textContent = '\u2713 已匹配';
  clothValidEl.className = 'field__hint is-ok';
  queryCFValue(clothNo);
  pulseConfirm(clothNoInput);
}

// 布号确认成功的一次轻微绿色脉冲反馈
function pulseConfirm(el) {
  if (!el) return;
  el.classList.remove('is-confirm');
  void el.offsetWidth;
  el.classList.add('is-confirm');
  setTimeout(() => el.classList.remove('is-confirm'), 600);
}

function renderSuggest(matches, keyword) {
  suggestMatches = matches;
  activeIndex = -1;
  if (matches.length === 0) { suggestBox.classList.add('hidden'); return; }
  suggestBox.innerHTML = '';
  const limit = 50;
  matches.slice(0, limit).forEach((it, i) => {
    const div = document.createElement('div');
    div.className = 'suggest__item';
    div.dataset.index = i;
    div.setAttribute('role', 'option');
    div.innerHTML = '<span>' + highlight(it.clothNo, keyword) + '</span>'
                  + '<span class="suggest__cf">C/F ' + it.cf + '</span>';
    div.addEventListener('mousedown', (e) => { e.preventDefault(); chooseSuggestion(i); });
    suggestBox.appendChild(div);
  });
  if (matches.length > limit) {
    const more = document.createElement('div');
    more.className = 'suggest__more';
    more.textContent = '还有 ' + (matches.length - limit) + ' 条，请继续输入缩小范围';
    suggestBox.appendChild(more);
  }
  suggestBox.classList.remove('hidden');
}

function highlight(text, keyword) {
  const idx = text.toUpperCase().indexOf(keyword.toUpperCase());
  if (idx === -1) return text;
  return text.slice(0, idx) + '<b class="hl">'
       + text.slice(idx, idx + keyword.length) + '</b>' + text.slice(idx + keyword.length);
}

function chooseSuggestion(i) {
  const it = suggestMatches[i];
  if (!it) return;
  clothNoInput.value = it.clothNo;
  clothValidEl.textContent = '\u2713 已匹配';
  clothValidEl.className = 'field__hint is-ok';
  hideSuggest();
  queryCFValue(it.clothNo);
  lengthInput.focus();   // 选完布号自动跳到米长，加速录入流转
}

function hideSuggest() {
  suggestBox.classList.add('hidden');
  suggestBox.innerHTML = '';
  suggestMatches = [];
  activeIndex = -1;
}

// 键盘操作：↑↓ 选择、Enter 确认、Esc 关闭
clothNoInput.addEventListener('keydown', (e) => {
  if (suggestBox.classList.contains('hidden')) {
    // 布号已确认时，Enter / ↓ 直接进入米长，不必依赖自动跳转
    if ((e.key === 'Enter' || e.key === 'ArrowDown') && clothValidEl.classList.contains('is-ok')) {
      e.preventDefault();
      lengthInput.focus();
    }
    return;
  }
  const max = suggestMatches.length - 1;
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = Math.min(activeIndex + 1, max); highlightActive(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = Math.max(activeIndex - 1, 0); highlightActive(); }
  else if (e.key === 'Enter') {
    if (activeIndex >= 0) { e.preventDefault(); chooseSuggestion(activeIndex); }
    else if (suggestMatches.length >= 1) { e.preventDefault(); chooseSuggestion(0); }
  } else if (e.key === 'Escape') { hideSuggest(); }
});
function highlightActive() {
  const items = suggestBox.querySelectorAll('.suggest__item');
  items.forEach((el, i) => el.classList.toggle('is-active', i === activeIndex));
}

// 点击输入框以外区域收起下拉
document.addEventListener('click', (e) => {
  if (e.target !== clothNoInput && !suggestBox.contains(e.target)) hideSuggest();
});

// ==================== C/F 复制按钮 ====================
function toggleCopyCf(show) {
  copyCfBtn.classList.toggle('hidden', !show);
  cfValueEl.classList.toggle('is-empty', !show);
}
function copyCF() {
  const v = cfValueEl.textContent;
  if (!v || v === '未查询到' || isNaN(parseFloat(v))) return;
  const done = () => toast('已复制 C/F 值：' + v, 'success');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(v).then(done).catch(() => fallbackCopy(v, done));
  } else { fallbackCopy(v, done); }
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) {}
  ta.remove();
}

// ==================== 最近查询 ====================
const RECENT_KEY = 'topt_recent_v1';
let recentList = loadRecent();

function loadRecent() {
  try {
    const saved = localStorage.getItem(RECENT_KEY);
    if (saved) { const arr = JSON.parse(saved); if (Array.isArray(arr)) return arr.slice(0, 6); }
  } catch (e) {}
  return [];
}
function saveRecent() { try { localStorage.setItem(RECENT_KEY, JSON.stringify(recentList)); } catch (e) {} }
function addRecent(clothNo) {
  const key = clothNo.toUpperCase();
  recentList = recentList.filter(x => x.toUpperCase() !== key);
  recentList.unshift(key);
  if (recentList.length > 6) recentList = recentList.slice(0, 6);
  saveRecent();
  renderRecent();
}
function renderRecent() {
  recentWrap.classList.toggle('hidden', recentList.length === 0);
  recentChips.innerHTML = '';
  recentList.forEach(no => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-bolt"></use></svg>';
    chip.appendChild(document.createTextNode(no));
    chip.addEventListener('click', () => chooseRecent(no));
    recentChips.appendChild(chip);
  });
}
function chooseRecent(no) {
  clothNoInput.value = no;
  clothValidEl.textContent = '\u2713 已匹配';
  clothValidEl.className = 'field__hint is-ok';
  hideSuggest();
  queryCFValue(no);
  lengthInput.focus();
}
function clearRecent() {
  recentList = []; saveRecent(); renderRecent();
}

// ==================== 切换布号时清空换算输出 ====================
function clearCalcOutputs(notify) {
  const hadValue = lengthInput.value !== '' || weightInput.value !== ''
                || !resultEl.classList.contains('hidden');
  lengthInput.value = '';
  weightInput.value = '';
  setResult('');
  updateFieldClearButtons();
  if (notify && hadValue) {
    flashField(lengthInput);
    flashField(weightInput);
    toast('已切换布号，上次计算结果已清空', 'info');
  }
}
function flashField(el) {
  if (!el) return;
  el.classList.remove('is-flash');
  void el.offsetWidth; // 触发重排以重启动画
  el.classList.add('is-flash');
  setTimeout(() => el.classList.remove('is-flash'), 650);
}

// ==================== 查询C/F值 ====================
function queryCFValue(clothNo) {
  const found = clothData.find(item => item.clothNo.toUpperCase() === clothNo.toUpperCase());
  if (found) {
    // 切换布号后，上一布号的米长/重量结果不再适用，清空并提示
    clearCalcOutputs(true);
    cfValueEl.textContent = found.cf;
    toggleCopyCf(true);
    addRecent(clothNo);
  } else {
    cfValueEl.textContent = '未查询到';
    toggleCopyCf(false);
    setResult('warn', '该布号未在配置中');
  }
}

// ==================== 数值格式化（整数 + 千分位） ====================
// 展示层：四舍五入为整数并加千分位逗号
function formatInt(value) {
  const n = Math.round(Number(value));
  if (isNaN(n)) return '';
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
// 数据层：去掉千分位逗号 / 全角逗号 / 空格后再解析为数字
function parseNum(str) {
  if (str === '' || str == null) return NaN;
  return parseFloat(String(str).replace(/[,，\s]/g, ''));
}

// ==================== 计算逻辑 ====================
lengthInput.addEventListener('input', () => { calculate('length'); updateFieldClearButtons(); });
weightInput.addEventListener('input', () => { calculate('weight'); updateFieldClearButtons(); });
// 聚焦时去掉千分位方便编辑，失焦时重新格式化为千分位
lengthInput.addEventListener('focus', () => stripFormatOnFocus(lengthInput));
weightInput.addEventListener('focus', () => stripFormatOnFocus(weightInput));
lengthInput.addEventListener('blur', () => formatFieldOnBlur(lengthInput));
weightInput.addEventListener('blur', () => formatFieldOnBlur(weightInput));

function stripFormatOnFocus(el) {
  if (!el.value.includes(',') && !el.value.includes('，')) return;
  const n = parseNum(el.value);
  if (!isNaN(n)) el.value = String(n);
}
function formatFieldOnBlur(el) {
  const n = parseNum(el.value);
  if (!isNaN(n) && n > 0) el.value = formatInt(n);
  else updateFieldClearButtons();
}

function calculate(type) {
  const clothNo = clothNoInput.value.trim();
  const cf = parseFloat(cfValueEl.textContent);
  const length = parseNum(lengthInput.value) || 0;
  const weight = parseNum(weightInput.value) || 0;

  if (!clothNo || clothNo.length !== 8) { setResult('warn', '请先输入完整布号'); return; }
  if (isNaN(cf) || cf <= 0) { setResult('error', '该布号C/F值无效'); return; }

  if (type === 'length' && length > 0) {
    const calcWeight = Math.round(length / cf);
    weightInput.value = formatInt(calcWeight);
    setResult('success', '计算完成：' + formatInt(length) + 'M ÷ ' + cf + ' = ' + formatInt(calcWeight) + 'KG');
  } else if (type === 'weight' && weight > 0) {
    const calcLength = Math.round(weight * cf);
    lengthInput.value = formatInt(calcLength);
    setResult('success', '计算完成：' + formatInt(weight) + 'KG × ' + cf + ' = ' + formatInt(calcLength) + 'M');
  } else if (length === 0 && weight === 0) {
    setResult('');
  }
  updateFieldClearButtons();
}

// 字段内联清除按钮
function updateFieldClearButtons() {
  document.getElementById('clearLength').classList.toggle('show', lengthInput.value !== '');
  document.getElementById('clearWeight').classList.toggle('show', weightInput.value !== '');
}
function clearField(id) {
  if (id === 'length') lengthInput.value = '';
  else weightInput.value = '';
  if (!lengthInput.value && !weightInput.value) setResult('');
  updateFieldClearButtons();
  document.getElementById(id).focus();
}

// ==================== 清空输入 ====================
function clearAllData() {
  clothNoInput.value = '';
  lengthInput.value = '';
  weightInput.value = '';
  cfValueEl.textContent = '未查询到';
  toggleCopyCf(false);
  setResult('');
  clothValidEl.className = 'field__hint hidden';
  hideSuggest();
  updateFieldClearButtons();
}

// ==================== 深色 / 浅色模式切换 ====================
const themeToggle = document.getElementById('themeToggle');
const themeColorMeta = document.getElementById('themeColorMeta');
const THEME_KEY = 'topt_theme_v1';
function isDarkTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}
function applyTheme(isDark) {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#070c17' : '#eef2f8');
  }
}
if (themeToggle) {
  // 初始化：同步按钮状态与浏览器主题色（head 内联脚本已恢复持久化主题）
  applyTheme(isDarkTheme());
  themeToggle.addEventListener('click', () => {
    const next = !isDarkTheme();
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next ? 'dark' : 'light'); } catch (e) {}
  });
}

// ==================== 页面初始化 ====================
window.onload = function () {
  renderRecent();
  updateFieldClearButtons();
};
