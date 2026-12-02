const tabs = [...document.querySelectorAll('[role="tab"]')];
const pages = [...document.querySelectorAll('[role="tabpanel"]')];
function selectDay(index, focus = false) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    pages[i].hidden = i !== index;
  });
  document.querySelector('.page-count').textContent = `0${index + 1} / 03`;
  document.title = `${index + 1}日目 | 宮古・多良間島の旅`;
  if (focus) tabs[index].focus();
}
function dayFromHash() {
  const match = location.hash.match(/^#day([123])$/);
  selectDay(match ? Number(match[1]) - 1 : 0);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    selectDay(index);
    history.replaceState(null, '', `#day${index + 1}`);
  });
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % 3;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + 2) % 3;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = 2;
    if (next === undefined) return;
    event.preventDefault();
    selectDay(next, true);
    history.replaceState(null, '', `#day${next + 1}`);
  });
});
window.addEventListener('hashchange', dayFromHash);
dayFromHash();
const dialog = document.querySelector('dialog');
document.querySelector('.info-button').addEventListener('click', () => dialog.showModal());
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });

const detailDialog = document.querySelector('#schedule-detail');
const detailTitle = document.querySelector('#detail-title');
const detailRows = document.querySelector('#detail-rows');
const detailContext = document.querySelector('#detail-context');
const detailContent = document.querySelector('.detail-content');
const routeMaps = [
  ['day1-1', '鶴川 → 新百合ヶ丘 → 羽田空港'],
  ['day1-2', '羽田空港 → 宮古島'],
  ['day1-3', '宮古空港 → ホテル'],
  ['day1-4', 'ホテル → 黄金温泉・ビーチ'],
  ['day2-1', 'ホテル → 宮古島観光 → 宮古空港'],
  ['day2-2', '宮古空港 → 多良間空港'],
  ['day2-3', '多良間空港 → たらまんたINN'],
  ['day2-4', '宿 → 八重山遠見台・海岸線'],
  ['day3-1', '宿 → 八重山遠見台・フクギ並木'],
  ['day3-2', '多良間港 → 平良港（出航港は当日確認）'],
  ['day3-3', '平良港 → 宮古空港 → 羽田空港'],
  ['day3-4', '羽田空港 → 新百合ヶ丘 → 鶴川'],
];
const detailMap = document.querySelector('#detail-map');
const detailMapCaption = document.querySelector('#detail-map-caption');
const detailLabels = ['時間', '移動・滞在', '具体的な動き・移動手段', '備考・費用'];
document.querySelectorAll('.schedule-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const index = Number(trigger.dataset.detail);
    detailTitle.textContent = trigger.querySelector('.summary-title').textContent;
    detailContext.textContent = `${Math.floor(index / 4) + 1}日目 / 06.${12 + Math.floor(index / 4)} / 詳しい予定`;
    const [mapFile, mapCaption] = routeMaps[index];
    detailMap.src = `assets/maps/${mapFile}.svg`;
    detailMap.alt = `${mapCaption}を示すイラスト地図`;
    detailMapCaption.textContent = mapCaption;
    detailRows.replaceChildren();
    tripDetails[index].forEach(row => {
      const tr = document.createElement('tr');
      row.forEach((value, column) => {
        const cell = document.createElement(column === 0 ? 'th' : 'td');
        if (column === 0) cell.scope = 'row';
        cell.dataset.label = detailLabels[column];
        cell.textContent = value || '—';
        tr.append(cell);
      });
      detailRows.append(tr);
    });
    detailDialog.showModal();
    detailContent.scrollTop = 0;
  });
});
for (const selector of ['.detail-close', '.detail-done']) {
  document.querySelector(selector).addEventListener('click', () => detailDialog.close());
}
detailDialog.addEventListener('click', event => {
  if (event.target !== detailDialog) return;
  const r = detailDialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) detailDialog.close();
});
