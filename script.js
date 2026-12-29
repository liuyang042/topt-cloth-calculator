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
  { clothNo: "OJ08247A", cf: 2.983941 }, { clothNo: "OJ08248A", cf: 2.828389 },
  { clothNo: "OJ08349A", cf: 3.626297 }, { clothNo: "OJ08415A", cf: 2.973133 },
  { clothNo: "OR05890A", cf: 2.327745 }, { clothNo: "YH00052A", cf: 3.128636 },
  { clothNo: "YH00064A", cf: 3.128636 }, { clothNo: "ZH00050A", cf: 2.278241 },
  { clothNo: "ZH00063A", cf: 2.278241 }, { clothNo: "ZH00052A", cf: 3.128636 },
  { clothNo: "ZH00064A", cf: 3.128636 }, { clothNo: "ZH00065A", cf: 3.128636 },
  { clothNo: "ZHP0026A", cf: 2.676390 }, { clothNo: "ZHP0041A", cf: 2.643807 },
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
  { clothNo: "ZH00081A", cf: 3.939295 }, { clothNo: "ZHP0075A", cf: 2.585356 },
  { clothNo: "ZHP0078A", cf: 2.650465 }, { clothNo: "ZHP0100A", cf: 2.676390 },
  { clothNo: "ZJ14429A", cf: 4.133650 }, { clothNo: "ZJ15249A", cf: 5.812916 },
  { clothNo: "ZJ15250A", cf: 5.542249 }, { clothNo: "ZJ15283A", cf: 4.976888 },
  { clothNo: "ZJH0033A", cf: 6.111378 }, { clothNo: "ZJH0034A", cf: 6.111378 },
  { clothNo: "ZJH0035A", cf: 6.111378 }, { clothNo: "ZJM0411C", cf: 3.821148 },
  { clothNo: "ZRP0033A", cf: 2.976208 }, { clothNo: "ZRP0034A", cf: 3.329885 },
  { clothNo: "ZRP0037A", cf: 4.351556 }, { clothNo: "ZRP0038A", cf: 4.351556 },
  { clothNo: "ZJH0037A", cf: 6.111378 }, { clothNo: "ZJ15277A", cf: 3.796446 },
  { clothNo: "ZH00089A", cf: 3.128636 }, { clothNo: "ZH00090A", cf: 3.128636 },
  { clothNo: "ZH00091A", cf: 2.278241 }, { clothNo: "ZH00092A", cf: 3.939295 },
  { clothNo: "ZHP0131A", cf: 2.676390 }, { clothNo: "ZHP0132A", cf: 2.702433 },
  { clothNo: "ZJ15503A", cf: 5.330976 }, { clothNo: "DF03755A", cf: 1.813148 },
  { clothNo: "DI01853A", cf: 2.575122 }, { clothNo: "DJ06627A", cf: 2.927975 },
  { clothNo: "DJ07218A", cf: 3.078879 }, { clothNo: "DR05812A", cf: 2.294359 },
  { clothNo: "OI01040A", cf: 6.669076 }, { clothNo: "OI01853A", cf: 2.575122 },
  { clothNo: "OI02930A", cf: 2.847375 }, { clothNo: "OJ00007A", cf: 4.896204 },
  { clothNo: "OJ00015A", cf: 5.304221 }, { clothNo: "OJ00071A", cf: 5.631735 },
  { clothNo: "OJ00126A", cf: 4.392825 }, { clothNo: "OJ07218A", cf: 3.078879 },
  { clothNo: "OJ07382A", cf: 4.986755 }, { clothNo: "OJ13084A", cf: 3.172636 },
  { clothNo: "OQ03380A", cf: 4.696779 }, { clothNo: "OR05750A", cf: 2.424734 },
  { clothNo: "OR06080A", cf: 2.342914 }, { clothNo: "OR06142A", cf: 1.901284 },
  { clothNo: "OR06217A", cf: 2.305305 }, { clothNo: "RC05616A", cf: 4.627008 },
  { clothNo: "RC06318A", cf: 3.961180 }, { clothNo: "RS01490A", cf: 4.774979 },
  { clothNo: "RT00245A", cf: 4.408052 }, { clothNo: "TI01444A", cf: 2.988788 },
  { clothNo: "TJ14658A", cf: 4.633654 }, { clothNo: "YH00065A", cf: 3.128636 },
  { clothNo: "ZA03448A", cf: 2.448942 }, { clothNo: "ZA03493A", cf: 3.017427 },
  { clothNo: "ZA03494A", cf: 3.826186 }, { clothNo: "ZB03291A", cf: 2.873835 },
  { clothNo: "ZB03461A", cf: 2.831514 }, { clothNo: "ZI01444A", cf: 3.017427 },
  { clothNo: "ZJ00709A", cf: 4.521157 }, { clothNo: "ZJ01160A", cf: 4.425480 },
  { clothNo: "ZJ01587A", cf: 3.456060 }, { clothNo: "ZJ05978A", cf: 3.027578 },
  { clothNo: "ZJ08743A", cf: 4.199249 }, { clothNo: "ZJ09398A", cf: 4.010592 },
  { clothNo: "ZJ10986A", cf: 3.399844 }, { clothNo: "ZJ12070A", cf: 2.949948 },
  { clothNo: "ZJ13096A", cf: 3.595249 }, { clothNo: "ZJ13182A", cf: 3.934830 },
  { clothNo: "ZJ13461A", cf: 3.399844 }, { clothNo: "ZJ13532A", cf: 3.025943 },
  { clothNo: "ZJ13554A", cf: 3.823757 }, { clothNo: "ZJ13555A", cf: 3.082291 },
  { clothNo: "ZJ13566A", cf: 3.021914 }, { clothNo: "ZJ13645A", cf: 3.199674 },
  { clothNo: "ZJ13646A", cf: 3.289145 }, { clothNo: "ZJ13992A", cf: 3.589564 },
  { clothNo: "ZJ14053A", cf: 2.623220 }, { clothNo: "ZJ14133A", cf: 2.817609 },
  { clothNo: "ZJ14658A", cf: 4.633654 }, { clothNo: "ZJ14658G", cf: 4.633654 },
  { clothNo: "ZJ14709A", cf: 4.197152 }, { clothNo: "ZJ14710A", cf: 5.298066 },
  { clothNo: "ZJ14754A", cf: 3.934830 }, { clothNo: "ZJ15037A", cf: 3.486302 },
  { clothNo: "ZJ15323A", cf: 3.082291 }, { clothNo: "ZJH0028A", cf: 6.111378 },
  { clothNo: "ZJH0030A", cf: 6.111378 }, { clothNo: "ZJM0411A", cf: 3.821148 },
  { clothNo: "ZJS0032A", cf: 3.494717 }, { clothNo: "ZJS0033A", cf: 3.727698 },
  { clothNo: "ZN02267A", cf: 2.047017 }, { clothNo: "ZR01082A", cf: 2.396833 },
  { clothNo: "ZR03463A", cf: 2.882784 }, { clothNo: "ZR03466A", cf: 2.671849 },
  { clothNo: "VAT0026A", cf: 1.904767 }, { clothNo: "VJ06593A", cf: 3.514371 },
  { clothNo: "VJ09749A", cf: 3.948520 }, { clothNo: "VJ12070A", cf: 2.949948 },
  { clothNo: "VJ13554A", cf: 3.823757 }, { clothNo: "VJ14572A", cf: 2.260578 },
  { clothNo: "VR03463A", cf: 2.882784 }, { clothNo: "VR03466A", cf: 2.671849 },
  { clothNo: "1H00064A", cf: 3.128636 }, { clothNo: "1H00065A", cf: 3.128636 },
  { clothNo: "1H00090A", cf: 3.128636 }, { clothNo: "DF03754A", cf: 2.261918 },
  { clothNo: "DJ03520A", cf: 3.562912 }, { clothNo: "DJ06524A", cf: 3.953907 },
  { clothNo: "DJ08709A", cf: 3.989404 }, { clothNo: "DR05683A", cf: 2.211879 },
  { clothNo: "DR05750A", cf: 2.527720 }, { clothNo: "GHP0041A", cf: 2.585356 },
  { clothNo: "OD02086A", cf: 2.014609 }, { clothNo: "OD03530A", cf: 3.333532 },
  { clothNo: "OH00483A", cf: 2.652649 }, { clothNo: "OI01811A", cf: 6.295727 },
  { clothNo: "OIM0014A", cf: 3.051781 }, { clothNo: "OJ00004A", cf: 5.304221 },
  { clothNo: "OJ00008A", cf: 5.812054 }, { clothNo: "OJ00101A", cf: 3.777084 },
  { clothNo: "OJ00445A", cf: 4.392825 }, { clothNo: "OJ03277A", cf: 4.898795 },
  { clothNo: "OJ05662A", cf: 4.329032 }, { clothNo: "OJ07053A", cf: 5.251510 },
  { clothNo: "OJ07763A", cf: 4.516939 }, { clothNo: "OJ08050A", cf: 2.604035 },
  { clothNo: "OJ08633A", cf: 2.275473 }, { clothNo: "OJ08824A", cf: 5.364095 },
  { clothNo: "OJ09074A", cf: 3.807115 }, { clothNo: "OJ09326A", cf: 2.760147 },
  { clothNo: "OR04498A", cf: 4.062742 }, { clothNo: "OR06186A", cf: 2.397517 },
  { clothNo: "OR06190A", cf: 2.397517 }, { clothNo: "OR06221A", cf: 3.823757 },
  { clothNo: "OR06293A", cf: 2.996896 }, { clothNo: "OS02842A", cf: 3.346334 },
  { clothNo: "QH00090A", cf: 3.128636 }, { clothNo: "QJ15249A", cf: 5.812916 },
  { clothNo: "QJ15283A", cf: 4.976888 }, { clothNo: "QJH0034A", cf: 6.111378 },
  { clothNo: "QJH0037A", cf: 6.111378 }, { clothNo: "RC02593A", cf: 6.681678 },
  { clothNo: "RC06018A", cf: 3.619019 }, { clothNo: "RT00311A", cf: 4.493623 },
  { clothNo: "VJ09749G", cf: 3.948520 }, { clothNo: "VJ13555A", cf: 3.082291 },
  { clothNo: "VJ13595A", cf: 2.899895 }, { clothNo: "VN02335A", cf: 2.034521 },
  { clothNo: "ZA02786A", cf: 3.536147 }, { clothNo: "ZA03348A", cf: 2.754618 },
  { clothNo: "ZA03426A", cf: 3.911370 }, { clothNo: "ZA03478A", cf: 2.334991 },
  { clothNo: "ZA03619A", cf: 3.087183 }, { clothNo: "ZB03496A", cf: 4.493724 },
  { clothNo: "ZD00486A", cf: 3.859134 }, { clothNo: "ZD02284A", cf: 4.919694 },
  { clothNo: "ZDM0392A", cf: 4.225336 }, { clothNo: "ZI00531A", cf: 3.243714 },
  { clothNo: "ZI01046A", cf: 2.364976 }, { clothNo: "ZI01343A", cf: 2.675309 },
  { clothNo: "ZI01518A", cf: 3.262485 }, { clothNo: "ZI02045A", cf: 4.108856 },
  { clothNo: "ZIM0406A", cf: 2.500149 }, { clothNo: "ZJ00628A", cf: 2.575122 },
  { clothNo: "ZJ01021A", cf: 2.908593 }, { clothNo: "ZJ01093A", cf: 3.564970 },
  { clothNo: "ZJ01420A", cf: 3.195777 }, { clothNo: "ZJ02753A", cf: 4.010592 },
  { clothNo: "ZJ03195A", cf: 5.033020 }, { clothNo: "ZJ03977A", cf: 4.099548 },
  { clothNo: "ZJ04786A", cf: 2.734600 }, { clothNo: "ZJ04978A", cf: 2.291767 },
  { clothNo: "ZJ06667A", cf: 4.235207 }, { clothNo: "ZJ07381A", cf: 3.814726 },
  { clothNo: "ZJ10762A", cf: 3.568546 }, { clothNo: "ZJ11858A", cf: 5.259646 },
  { clothNo: "ZJ11938A", cf: 3.177400 }, { clothNo: "ZJ12047G", cf: 5.383649 },
  { clothNo: "ZJ12231A", cf: 3.861877 }, { clothNo: "ZJ13142A", cf: 3.538776 },
  { clothNo: "ZJ13764A", cf: 3.293013 }, { clothNo: "ZJ13982A", cf: 3.534247 },
  { clothNo: "ZJ14487A", cf: 3.390868 }, { clothNo: "ZJ14572A", cf: 2.302751 },
  { clothNo: "ZJ14685A", cf: 3.899821 }, { clothNo: "ZJ14688A", cf: 4.013353 },
  { clothNo: "ZJ14761A", cf: 4.917214 }, { clothNo: "ZJ14795A", cf: 3.388816 },
  { clothNo: "ZJ14875A", cf: 4.479199 }, { clothNo: "ZJ14879A", cf: 2.623220 },
  { clothNo: "ZJ14908A", cf: 3.399653 }, { clothNo: "ZJ14984A", cf: 5.258525 },
  { clothNo: "ZJ15449A", cf: 8.042993 }, { clothNo: "ZN01527A", cf: 2.548999 },
  { clothNo: "ZR00859A", cf: 2.780960 }, { clothNo: "ZR02958A", cf: 3.582573 },
  { clothNo: "ZRT0050A", cf: 3.004872 }, { clothNo: "ZRT0336A", cf: 1.571223 },
  { clothNo: "ZS00399A", cf: 2.789977 }, { clothNo: "ZS02534A", cf: 3.606675 },
  { clothNo: "ZS02536A", cf: 3.991530 }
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

clothNoInput.addEventListener('input', () => {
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

  // 优先「8位精确匹配」——命中即直接显示，无需再从下拉选择
  const exact = clothData.find(it => it.clothNo.toUpperCase() === keyword);
  if (keyword.length === 8 && exact) {
    hideSuggest();
    clothValidEl.textContent = '\u2713 已匹配';
    clothValidEl.className = 'field__hint is-ok';
    queryCFValue(exact.clothNo);
    return;
  }

  // 否则做「模糊匹配」：输入是布号的子串即命中（不区分大小写）
  // 结果统一交给用户在下拉中确认，不自动选定
  const matches = clothData.filter(it => it.clothNo.toUpperCase().includes(keyword));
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
  if (suggestBox.classList.contains('hidden')) return;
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
// 循环顺序：浅色 → 深色 → 极致灰·亮黄 → 浅色
const THEMES = ['light', 'dark', 'gray'];
const THEME_NAMES = { light: '浅色模式', dark: '深色模式', gray: '极致灰·亮黄' };
const THEME_COLORS = { light: '#edf6f8', dark: '#060e15', gray: '#939597' };
function currentTheme() {
  const t = document.documentElement.getAttribute('data-theme');
  return THEMES.includes(t) ? t : 'light';
}
function nextTheme() {
  return THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length];
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) {
    const tip = '切换到' + THEME_NAMES[nextTheme()];
    themeToggle.title = tip;
    themeToggle.setAttribute('aria-label', tip);
    themeToggle.removeAttribute('aria-pressed');
  }
  if (themeColorMeta) themeColorMeta.setAttribute('content', THEME_COLORS[theme]);
}
if (themeToggle) {
  // 初始化：同步按钮提示与浏览器主题色（head 内联脚本已恢复持久化主题）
  applyTheme(currentTheme());
  themeToggle.addEventListener('click', () => {
    const next = nextTheme();
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });
}

// ==================== 页面初始化 ====================
window.onload = function () {
  renderRecent();
  updateFieldClearButtons();
};
