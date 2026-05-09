const toolsData = [
  { img: 'https://files.catbox.moe/k6sdzv.jpg', name: 'RikiTools', cat: 'Utility', age: 'v2.0', rating: 5, desc: 'Paket lengkap utility tools dalam satu platform. Ringan, cepat, dan desain monokrom modern.', download: 'https://toolsriki.vercel.app', dev: 'https://wa.me/6282320532450' },
  { img: 'https://files.catbox.moe/k6sdzv.jpg', name: 'Text To Speech', cat: 'AI', age: 'HD Voice', rating: 5, desc: 'Konversi teks ke suara natural dengan berbagai pilihan karakter. Premium & jernih.', download: 'https://rikixtts.vercel.app/', dev: 'https://wa.me/6282320532450' },
  { img: 'https://files.catbox.moe/k6sdzv.jpg', name: 'download tt', cat: 'Utility', age: 'Smart', rating: 5, desc: 'Automasi cerdas untuk kebutuhan digital. Efisien, monokrom, powerful.', download: 'https://rikixdownloadtt.vercel.app/', dev: 'https://wa.me/6282320532450' }
];

let currentFilter = 'all', searchQuery = '';
let isColorMode = false;

const grid = document.getElementById('toolsGrid');
const filterContainer = document.getElementById('filterChips');
const searchInput = document.getElementById('searchInput');
const toolsCountSpan = document.getElementById('toolsCount');
const modalEl = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const exploreBtn = document.getElementById('exploreToolsBtn');
const themeToggle = document.getElementById('themeToggleBtn');
const logoDot = document.getElementById('logoDot');
const logoTextSpan = document.getElementById('logoText');

function updateLogoColor() {
  if (isColorMode) {
    logoDot.style.background = '#000000';
    logoTextSpan.style.color = '#000000';
  } else {
    logoDot.style.background = '#ffffff';
    logoTextSpan.style.color = '#ffffff';
  }
}

themeToggle.addEventListener('click', () => {
  isColorMode = !isColorMode;
  if (isColorMode) {
    document.body.classList.add('color-mode');
  } else {
    document.body.classList.remove('color-mode');
  }
  updateLogoColor();
  themeToggle.style.transform = 'scale(0.95)';
  setTimeout(() => { themeToggle.style.transform = ''; }, 200);
});

function smoothScrollToTools() {
  const toolsSection = document.getElementById('tools');
  if (toolsSection) {
    const offset = 80;
    const elementPosition = toolsSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    const header = document.querySelector('.section-header');
    if (header) {
      header.style.transition = 'all 0.3s';
      header.style.textShadow = '0 0 8px var(--pure-white)';
      setTimeout(() => { header.style.textShadow = ''; }, 600);
    }
  }
}

exploreBtn.addEventListener('click', (e) => {
  e.preventDefault();
  smoothScrollToTools();
});

const navToolsLink = document.getElementById('navTools');
if (navToolsLink) {
  navToolsLink.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollToTools();
  });
}

const navHome = document.getElementById('navHome');
if (navHome) {
  navHome.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderStars(r) {
  let s = '';
  for (let i = 0; i < 5; i++) s += i < r ? '★' : '☆';
  return `<div class="rating">${s}</div>`;
}

function buildFilters() {
  const cats = [...new Set(toolsData.map(t => t.cat))];
  let html = `<button class="filter-chip active" data-filter="all">Semua</button>`;
  cats.forEach(c => { html += `<button class="filter-chip" data-filter="${c}">${c}</button>`; });
  filterContainer.innerHTML = html;
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      renderTools();
    });
  });
}

function getFiltered() {
  return toolsData.filter(tool => {
    if (currentFilter !== 'all' && tool.cat !== currentFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return tool.name.toLowerCase().includes(q) || tool.cat.toLowerCase().includes(q) || tool.desc.toLowerCase().includes(q);
    }
    return true;
  });
}

function renderTools() {
  const filtered = getFiltered();
  toolsCountSpan.innerText = `${filtered.length} tools`;
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fas fa-moon"></i><p>Tidak ada tools yang cocok dalam mode monokrom.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map((t, idx) => `
    <div class="tool-card" data-tool='${JSON.stringify(t)}' style="animation-delay:${idx * 0.05}s">
      <div class="card-media"><img src="${t.img}" alt="${t.name}" loading="lazy" onerror="this.src='https://placehold.co/400x170?text=B%26W'"><span class="card-badge">${t.age}</span></div>
      <div class="card-content">
        <div class="tool-name">${t.name}</div>
        <span class="tool-cat">${t.cat}</span>
        <div class="tool-desc">${t.desc.substring(0, 90)}${t.desc.length > 90 ? '...' : ''}</div>
        ${renderStars(t.rating)}
        <div class="card-actions">
          <button class="btn-detail" data-tool='${JSON.stringify(t)}'><i class="fas fa-eye"></i> Detail</button>
          <button class="btn-dev" data-dev="${t.dev}"><i class="fas fa-code"></i> Dev</button>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.btn-detail').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); showDetail(JSON.parse(btn.dataset.tool)); });
  });
  document.querySelectorAll('.btn-dev').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); window.open(btn.dataset.dev, '_blank'); });
  });
  document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('click', (e) => { if (e.target.closest('.btn-detail') || e.target.closest('.btn-dev')) return; showDetail(JSON.parse(card.dataset.tool)); });
  });
}

function showDetail(tool) {
  modalBody.innerHTML = `
    <div class="modal-img"><img src="${tool.img}" alt="${tool.name}"></div>
    <div class="modal-name">${tool.name}</div>
    <div class="modal-meta"><span><i class="fas fa-tag"></i> ${tool.cat}</span><span><i class="fas fa-code-branch"></i> ${tool.age}</span></div>
    ${renderStars(tool.rating)}
    <div class="modal-desc">${tool.desc}</div>
    <div class="modal-buttons">
      <button class="modal-btn modal-btn-primary" id="openToolModal"><i class="fas fa-external-link-alt"></i> Akses Tool</button>
      <button class="modal-btn modal-btn-secondary" id="openDevModal"><i class="fas fa-user"></i> Developer</button>
    </div>
  `;
  document.getElementById('openToolModal')?.addEventListener('click', () => { if (tool.download) window.open(tool.download, '_blank'); });
  document.getElementById('openDevModal')?.addEventListener('click', () => { if (tool.dev) window.open(tool.dev, '_blank'); });
  modalEl.classList.add('open');
}

window.addEventListener('scroll', () => {
  const winScroll = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('progress').style.width = scrolled + '%';
});

searchInput.addEventListener('input', (e) => { searchQuery = e.target.value; renderTools(); });
modalClose.addEventListener('click', () => modalEl.classList.remove('open'));
modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.classList.remove('open'); });

const waNum = '6282320532450';
const contactBtns = [document.getElementById('contactHero'), document.getElementById('contactNav')];
contactBtns.forEach(btn => { if (btn) btn.addEventListener('click', () => window.open(`https://wa.me/${waNum}`, '_blank')); });

updateLogoColor();
buildFilters();
renderTools();
